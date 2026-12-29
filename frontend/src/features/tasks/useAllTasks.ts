import { useCallback, useEffect, useState } from 'react'
import { getProjects } from '../projects/api'
import type { Project } from '../projects/types'
import { useApi } from '../../shared/api/context'
import { useDataVersion } from '../../shared/dataVersion'
import { createTask, deleteTask, doneTask, editTask, getTasks } from './api'
import type { Task, TaskDraft } from './types'

/** Задача вместе с проектом, в котором она лежит. */
export interface TaskWithProject extends Task {
  projectTitle: string
}

/**
 * Собирает задачи по всем проектам пользователя.
 *
 * У бэкенда нет эндпоинта «все мои задачи», есть только tasks/get/{projectId}.
 * Поэтому сначала грузим список проектов, затем задачи каждого параллельно.
 * Для учебного объёма данных это нормально; на сотнях проектов понадобится
 * отдельный эндпоинт на сервере.
 */
export function useAllTasks() {
  const api = useApi()
  const { version } = useDataVersion()
  const [projects, setProjects] = useState<Project[]>()
  const [tasks, setTasks] = useState<TaskWithProject[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [busy, setBusy] = useState(false)
  const [busyId, setBusyId] = useState<number>()

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function loadAll() {
      const loaded = await getProjects(api, signal)
      if (signal.aborted) return
      setProjects(loaded)

      const perProject = await Promise.all(
        loaded.map(project => getTasks(api, project.id, signal)
          .then(items => items.map(task => ({ ...task, projectTitle: project.title })))
          // Один недоступный проект не должен обнулять всю страницу.
          .catch(() => [] as TaskWithProject[])),
      )
      if (!signal.aborted) setTasks(perProject.flat())
    }

    loadAll().catch(() => {
      if (!signal.aborted) setFailed(true)
    })

    return () => controller.abort()
  }, [api, attempt, version])

  const reload = useCallback(() => {
    setFailed(false)
    setTasks(undefined)
    setProjects(undefined)
    setAttempt(n => n + 1)
  }, [])

  function titleOf(projectId: number) {
    return projects?.find(project => project.id === projectId)?.title ?? 'Проект'
  }

  // Порядок аргументов совпадает с TaskForm.onSubmit.
  async function create(draft: TaskDraft, projectId: number) {
    setBusy(true)
    try {
      const created = await createTask(api, projectId, draft)
      const withProject = { ...created, projectTitle: titleOf(projectId) }
      setTasks(current => current ? [...current, withProject] : [withProject])
    } finally {
      setBusy(false)
    }
  }

  async function edit(task: Task, draft: TaskDraft) {
    setBusy(true)
    try {
      await editTask(api, task, draft)
      setTasks(current => current?.map(item => item.id === task.id ? {
        ...item,
        title: draft.title,
        description: draft.description || null,
        deadLine: new Date(draft.deadLine).toISOString(),
      } : item))
    } finally {
      setBusy(false)
    }
  }

  async function markDone(id: number) {
    setBusyId(id)
    try {
      await doneTask(api, id)
      setTasks(current => current?.map(task => task.id === id ? { ...task, done: true } : task))
    } catch {
      reload()
    } finally {
      setBusyId(undefined)
    }
  }

  async function remove(id: number) {
    setBusyId(id)
    try {
      await deleteTask(api, id)
      setTasks(current => current?.filter(task => task.id !== id))
    } catch {
      reload()
    } finally {
      setBusyId(undefined)
    }
  }

  return { projects, tasks, failed, busy, busyId, reload, create, edit, markDone, remove }
}
