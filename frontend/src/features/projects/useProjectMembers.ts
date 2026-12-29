import { useCallback, useState } from 'react'
import { useApi } from '../../shared/api/context'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import type { UserSummary } from '../users/types'
import { addUserToProject, getProjectUsers, removeUserFromProject } from './api'

export function useProjectMembers(projectId: number) {
  const api = useApi()
  const load = useCallback((signal: AbortSignal) => getProjectUsers(api, projectId, signal), [api, projectId])
  const { items: members, setItems, failed, reload } = useAsyncList<UserSummary>(load)
  const [busyId, setBusyId] = useState<number>()

  async function add(user: UserSummary) {
    setBusyId(user.id)
    try {
      await addUserToProject(api, projectId, user.id)
      setItems(current => current
        ? [...current, user].sort((a, b) => a.name.localeCompare(b.name))
        : [user])
    } finally {
      setBusyId(undefined)
    }
  }

  async function remove(userId: number) {
    setBusyId(userId)
    try {
      await removeUserFromProject(api, projectId, userId)
      setItems(current => current?.filter(user => user.id !== userId))
    } finally {
      setBusyId(undefined)
    }
  }

  return { members, failed, busyId, reload, add, remove }
}
