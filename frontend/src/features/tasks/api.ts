import type { ApiClient } from '../../shared/api/client'
import type { Task, TaskDraft } from './types'

const json = { 'Content-Type': 'application/json' }

function list(value: unknown) {
  if (!Array.isArray(value)) throw new Error('Некорректный ответ API')
  return value as Task[]
}

export async function getTasks(api: ApiClient, projectId: number, signal?: AbortSignal) {
  return list(await api<Task[]>(`tasks/get/${projectId}`, { signal }))
}

export async function searchTasks(api: ApiClient, projectId: number, title: string, signal?: AbortSignal) {
  const query = new URLSearchParams({ title, projectId: String(projectId) })
  return list(await api<Task[]>(`tasks/search?${query}`, { signal }))
}

export async function getOverdueTasks(api: ApiClient, projectId: number, signal?: AbortSignal) {
  const query = new URLSearchParams({ projectId: String(projectId) })
  return list(await api<Task[]>(`tasks/overdue?${query}`, { signal }))
}

export function createTask(api: ApiClient, projectId: number, draft: TaskDraft) {
  return api<Task>('tasks/create', {
    method: 'POST',
    headers: json,
    body: JSON.stringify({
      projectId,
      title: draft.title,
      description: draft.description || null,
      deadLine: draft.deadLine,
    }),
  })
}

export function editTask(api: ApiClient, task: Task, draft: TaskDraft) {
  return api<void>(`tasks/edit/${task.id}`, {
    method: 'PUT',
    headers: json,
    body: JSON.stringify({
      title: draft.title,
      description: draft.description || null,
      deadLine: draft.deadLine,
      done: task.done,
    }),
  })
}

export function doneTask(api: ApiClient, id: number) {
  return api<void>(`tasks/done/${id}`, { method: 'PATCH' })
}

export function deleteTask(api: ApiClient, id: number) {
  return api<void>(`tasks/delete/${id}`, { method: 'DELETE' })
}
