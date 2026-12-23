export class ApiError extends Error {
  constructor(status: number) {
    super(`HTTP ${status}`)
    this.status = status
  }

  readonly status: number
}

type Session = { token: string, onExpired: () => void }

export function createClient(session?: Session) {
  return async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers)
    if (session) headers.set('Authorization', `Bearer ${session.token}`)

    const response = await fetch(`/api/${path}`, { ...options, headers })
    if (!response.ok) {
      if (response.status === 401 && !options.signal?.aborted) session?.onExpired()
      throw new ApiError(response.status)
    }

    const body = await response.text()
    return (body ? JSON.parse(body) : undefined) as T
  }
}

export type ApiClient = ReturnType<typeof createClient>
