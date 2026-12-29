import { createClient } from '../../shared/api/client'
import type { Role, Session } from './types'

const request = createClient()

interface LoginResponse {
  token: string
  userId: number
  name: string
  lastName: string | null
  role: Role
}

function toSession(response: LoginResponse): Session {
  if (typeof response?.token !== 'string' || !response.token.trim()) {
    throw new Error('Не получен токен')
  }
  return {
    token: response.token,
    user: {
      userId: response.userId,
      name: response.name,
      lastName: response.lastName,
      role: response.role === 'Admin' ? 'Admin' : 'SimpleUser',
    },
  }
}

export async function login(name: string, password: string) {
  const response = await request<LoginResponse>('users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  })
  return toSession(response)
}

export async function register(name: string, password: string, lastName: string) {
  await request<unknown>('users/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password, lastName }),
  })
  return login(name, password)
}
