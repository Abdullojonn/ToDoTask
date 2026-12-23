import { createClient } from '../../shared/api/client'

const request = createClient()

export async function login(name: string, password: string) {
  const { token } = await request<{ token: string }>('users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  })
  if (typeof token !== 'string' || !token.trim()) throw new Error('Не получен токен')
  return token
}
