export class ApiError extends Error {
  constructor(status: number, serverMessage?: string) {
    super(serverMessage || `HTTP ${status}`)
    this.status = status
    this.serverMessage = serverMessage
  }

  readonly status: number
  readonly serverMessage?: string
}

type Session = { token: string, onExpired: () => void }

function readError(body: string) {
  try {
    const parsed = JSON.parse(body)
    const message = parsed?.error
    return typeof message === 'string' && message.trim() ? message : undefined
  } catch {
    return undefined
  }
}

export function createClient(session?: Session) {
  return async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers)
    if (session) headers.set('Authorization', `Bearer ${session.token}`)

    const response = await fetch(`/api/${path}`, { ...options, headers })
    const body = await response.text()

    if (!response.ok) {
      if (response.status === 401 && !options.signal?.aborted) session?.onExpired()
      throw new ApiError(response.status, readError(body))
    }

    return (body ? JSON.parse(body) : undefined) as T
  }
}

export type ApiClient = ReturnType<typeof createClient>
