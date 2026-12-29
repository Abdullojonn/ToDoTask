import { useCallback, useState } from 'react'
import { useApi } from '../../shared/api/context'
import { useDataVersion } from '../../shared/dataVersion'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import { createProject, deleteProject, editProject, getProjects } from './api'
import type { Project, ProjectDraft } from './types'

export function useProjects() {
  const api = useApi()
  const { version } = useDataVersion()
  const load = useCallback((signal: AbortSignal) => getProjects(api, signal), [api])
  const { items: projects, setItems, failed, reload } = useAsyncList<Project>(load, version)
  const [busy, setBusy] = useState(false)

  async function create(draft: ProjectDraft) {
    setBusy(true)
    try {
      const created = await createProject(api, draft)
      setItems(current => current ? [...current, created] : [created])
      return created
    } finally {
      setBusy(false)
    }
  }

  async function edit(id: number, draft: ProjectDraft) {
    setBusy(true)
    try {
      await editProject(api, id, draft)
      setItems(current => current?.map(project => project.id === id
        ? { ...project, title: draft.title, description: draft.description || null }
        : project))
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: number) {
    setBusy(true)
    try {
      await deleteProject(api, id)
      setItems(current => current?.filter(project => project.id !== id))
    } finally {
      setBusy(false)
    }
  }

  return { projects, failed, busy, reload, create, edit, remove }
}
