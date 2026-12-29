import { useState, type FormEvent } from 'react'
import { ApiError } from '../../shared/api/client'
import { IconAlert } from '../../shared/ui/icons'
import { Modal } from '../../shared/ui/Modal'
import type { Project, ProjectDraft } from './types'

export function ProjectForm({ project, busy, onSubmit, onClose }: {
  project?: Project
  busy: boolean
  onSubmit: (draft: ProjectDraft) => Promise<unknown>
  onClose: () => void
}) {
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const draft: ProjectDraft = {
      title: String(data.get('title')).trim(),
      description: String(data.get('description')).trim(),
    }

    setError('')
    try {
      await onSubmit(draft)
      onClose()
    } catch (e) {
      setError(e instanceof ApiError && e.serverMessage
        ? e.serverMessage
        : 'Не удалось сохранить проект.')
    }
  }

  return <Modal
    title={project ? 'Изменить проект' : 'Новый проект'}
    subtitle={project ? undefined : 'Вы станете его создателем и сможете добавлять участников.'}
    onClose={onClose}
  >
    <form onSubmit={submit}>
      <div className="fields">
      <label>Название
        <input name="title" required maxLength={200} defaultValue={project?.title} autoFocus
          placeholder="Например, Учебный проект" />
      </label>
      <label>Описание <span className="optional">— необязательно</span>
        <input name="description" maxLength={200} defaultValue={project?.description ?? ''}
          placeholder="Коротко, о чём проект" />
      </label>
      {error && <p role="alert"><IconAlert size={13} />{error}</p>}
      </div>
      <div className="modal-actions">
        <button type="button" className="ghost" onClick={onClose} disabled={busy}>Отмена</button>
        <button className="primary" disabled={busy}>{busy ? 'Сохраняем…' : project ? 'Сохранить' : 'Создать проект'}</button>
      </div>
    </form>
  </Modal>
}
