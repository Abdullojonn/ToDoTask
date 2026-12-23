import type { ApiClient } from '../../shared/api/client'
import type { Project } from './types'

export async function getProjects(api: ApiClient, signal: AbortSignal) {
  const projects = await api<Project[]>('projects/my-projects', { signal })
  if (!Array.isArray(projects)) throw new Error('Некорректный ответ API')
  return projects
}
