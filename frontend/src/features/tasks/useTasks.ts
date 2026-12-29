import { useCallback, useState } from 'react'
import { useApi } from '../../shared/api/context'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import {
  createTask, deleteTask, doneTask, editTask,
  getOverdueTasks, getTasks, searchTasks,
} from './api'
import type { Task, TaskDraft } from './types'

export type TaskFilter = { kind: 'all' } | { kind: 'overdue' } | { kind: 'search', title: string }

export function useTasks(projectId: number, filter: TaskFilter) {
  const api = useApi()

  // Разворачиваем фильтр в простые значения, иначе зависимости useCallback
  // нельзя проверить статически.
  const kind = filter.kind
  const searchTitle = filter.kind === 'search' ? filter.title : ''

  const load = useCallback((signal: AbortSignal) => {
    if (kind === 'overdue') return getOverdueTasks(api, projectId, signal)
    if (kind === 'search') return searchTasks(api, projectId, searchTitle, signal)
    return getTasks(api, projectId, signal)
  }, [api, projectId, kind, searchTitle])

  const { items: tasks, setItems, failed, reload } = useAsyncList<Task>(load)
  const [busyId, setBusyId] = useState<number>()
  const [busy, setBusy] = useState(false)

  async function create(draft: TaskDraft) {
    setBusy(true)
    try {
      const created = await createTask(api, projectId, draft)
      setItems(current => current ? [...current, created] : [created])
    } finally {
      setBusy(false)
    }
  }

  async function edit(task: Task, draft: TaskDraft) {
    setBusy(true)
    try {
      await editTask(api, task, draft)
      setItems(current => current?.map(item => item.id === task.id ? {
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
      setItems(current => current?.map(task => task.id === id ? { ...task, done: true } : task))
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
      setItems(current => current?.filter(task => task.id !== id))
    } catch {
      reload()
    } finally {
      setBusyId(undefined)
    }
  }

  return { tasks, failed, busy, busyId, reload, create, edit, markDone, remove }
}
