import { useMemo, useState } from 'react'
import { createClient } from '../../shared/api/client'
import { sessionStorageService } from './tokenService'
import type { Session } from './types'

export function useSession() {
  const [session, setSession] = useState(sessionStorageService.get)
  const [expired, setExpired] = useState(false)

  function startSession(value: Session, remember = true) {
    sessionStorageService.save(value, remember)
    setExpired(false)
    setSession(value)
  }

  function logout() {
    sessionStorageService.clear()
    setSession(null)
  }

  const api = useMemo(() => session ? createClient({
    token: session.token,
    onExpired() {
      if (sessionStorageService.get()?.token !== session.token) return
      sessionStorageService.clear()
      setExpired(true)
      setSession(null)
    },
  }) : null, [session])

  return { api, user: session?.user ?? null, expired, startSession, logout }
}
