import { useMemo, useState } from 'react'
import { createClient } from '../../shared/api/client'
import { tokenService } from './tokenService'

export function useSession() {
  const [token, setToken] = useState(tokenService.get)
  const [expired, setExpired] = useState(false)

  function startSession(value: string) {
    tokenService.save(value)
    setExpired(false)
    setToken(value)
  }

  function logout() {
    tokenService.clear()
    setToken(null)
  }

  const api = useMemo(() => token ? createClient({
    token,
    onExpired() {
      if (tokenService.get() !== token) return
      tokenService.clear()
      setExpired(true)
      setToken(null)
    },
  }) : null, [token])

  return { api, expired, startSession, logout }
}
