import type { ApiClient } from '../../shared/api/client'
import type { UserSummary } from '../users/types'
import type { Project, ProjectDraft } from './types'

const json = { 'Content-Type': 'application/json' }

export async function getProjects(api: ApiClient, signal?: AbortSignal) {
  const projects = await api<Project[]>('projects/my-projects', { signal })
  if (!Array.isArray(projects)) throw new Error('Некорректный ответ API')
  return projects
}

export async function getAllProjects(api: ApiClient, signal?: AbortSignal) {
  const projects = await api<Project[]>('projects/get', { signal })
  if (!Array.isArray(projects)) throw new Error('Некорректный ответ API')
  return projects
}

export function getProjectById(api: ApiClient, id: number, signal?: AbortSignal) {
  return api<Project>(`projects/get/${id}`, { signal })
}

export function createProject(api: ApiClient, draft: ProjectDraft) {
  return api<Project>('projects/create', {
    method: 'POST',
    headers: json,
    body: JSON.stringify({ title: draft.title, description: draft.description || null }),
  })
}

export function editProject(api: ApiClient, id: number, draft: ProjectDraft) {
  return api<void>(`projects/edit/${id}`, {
    method: 'PUT',
    headers: json,
    body: JSON.stringify({ title: draft.title, description: draft.description || null }),
  })
}

export function deleteProject(api: ApiClient, id: number) {
  return api<void>(`projects/delete/${id}`, { method: 'DELETE' })
}

export async function getProjectUsers(api: ApiClient, projectId: number, signal?: AbortSignal) {
  const users = await api<UserSummary[]>(`projects/${projectId}/users`, { signal })
  if (!Array.isArray(users)) throw new Error('Некорректный ответ API')
  return users
}

export function addUserToProject(api: ApiClient, projectId: number, userId: number) {
  return api<void>(`projects/${projectId}/users/${userId}`, { method: 'POST' })
}

export function removeUserFromProject(api: ApiClient, projectId: number, userId: number) {
  return api<void>(`projects/${projectId}/users/${userId}`, { method: 'DELETE' })
}
