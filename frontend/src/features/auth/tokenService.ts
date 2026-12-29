import type { Session } from './types'

const key = 'todo.session'

function isSession(value: unknown): value is Session {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Partial<Session>
  return typeof candidate.token === 'string'
    && !!candidate.token.trim()
    && typeof candidate.user === 'object'
    && candidate.user !== null
    && typeof candidate.user.userId === 'number'
    && typeof candidate.user.name === 'string'
}

function read(store: Storage): Session | null {
  const raw = store.getItem(key)
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return isSession(parsed) ? parsed : null
  } catch {
    return null
  }
}

export const sessionStorageService = {
  /** Сессия лежит либо в localStorage («Запомнить меня»), либо в sessionStorage. */
  get(): Session | null {
    return read(localStorage) ?? read(sessionStorage)
  },
  /**
   * remember = true  — сессия переживает закрытие браузера (localStorage).
   * remember = false — живёт только до закрытия вкладки (sessionStorage).
   * Это целиком клиентское поведение: срок жизни самого токена задаёт сервер.
   */
  save(session: Session, remember = true) {
    const raw = JSON.stringify(session)
    if (remember) {
      localStorage.setItem(key, raw)
      sessionStorage.removeItem(key)
    } else {
      sessionStorage.setItem(key, raw)
      localStorage.removeItem(key)
    }
  },
  clear() {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  },
}
