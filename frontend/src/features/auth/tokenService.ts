const key = 'todo.token'

export const tokenService = {
  get: () => localStorage.getItem(key),
  save: (token: string) => localStorage.setItem(key, token),
  clear: () => localStorage.removeItem(key),
}
