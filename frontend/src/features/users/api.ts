import type { ApiClient } from '../../shared/api/client'
import type { UserSummary } from './types'

export async function getUsers(api: ApiClient, signal?: AbortSignal) {
  const users = await api<UserSummary[]>('users/get', { signal })
  if (!Array.isArray(users)) throw new Error('Некорректный ответ API')
  return users
}
