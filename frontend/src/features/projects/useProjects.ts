import { useEffect, useState } from 'react'
import { useApi } from '../../shared/api/context'
import { getProjects } from './api'
import type { Project } from './types'

export function useProjects() {
  const api = useApi()
  const [projects, setProjects] = useState<Project[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    getProjects(api, signal).then(result => {
      if (signal.aborted) return
      setProjects(result)
    }).catch(() => {
      if (!signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [api, attempt])

  function retry() {
    setFailed(false)
    setAttempt(n => n + 1)
  }

  return { projects, failed, retry }
}
