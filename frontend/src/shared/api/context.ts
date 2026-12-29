import { createContext, useContext } from 'react'
import type { SessionUser } from '../../features/auth/types'
import type { ApiClient } from './client'

export const ApiContext = createContext<ApiClient | null>(null)
export const UserContext = createContext<SessionUser | null>(null)

export function useApi() {
  const api = useContext(ApiContext)
  if (!api) throw new Error('Для запроса требуется авторизация')
  return api
}

export function useCurrentUser() {
  const user = useContext(UserContext)
  if (!user) throw new Error('Нет данных о текущем пользователе')
  return user
}
