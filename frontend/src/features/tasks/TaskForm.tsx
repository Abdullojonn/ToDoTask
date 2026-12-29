import { useState, type FormEvent } from 'react'
import type { Project } from '../projects/types'
import { ApiError } from '../../shared/api/client'
import { IconAlert } from '../../shared/ui/icons'
import { Modal } from '../../shared/ui/Modal'
import type { Task, TaskDraft } from './types'

/** <input type="datetime-local"> понимает только YYYY-MM-DDTHH:mm в местном времени. */
function toInputValue(iso: string) {
  const date = new Date(iso)
  const shifted = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return shifted.toISOString().slice(0, 16)
}

function defaultDeadline() {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
  return toInputValue(tomorrow.toISOString())
}

export function TaskForm({ task, projects, busy, onSubmit, onClose }: {
  task?: Task
  /** Передаётся, когда проект ещё не выбран — тогда в форме появляется список. */
  projects?: Project[]
  busy: boolean
  onSubmit: (draft: TaskDraft, projectId: number) => Promise<unknown>
  onClose: () => void
}) {
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const draft: TaskDraft = {
      title: String(data.get('title')).trim(),
      description: String(data.get('description')).trim(),
      deadLine: String(data.get('deadLine')),
    }

    if (!draft.deadLine) {
      setError('Укажите срок.')
      return
    }

    const projectId = projects ? Number(data.get('projectId')) : (task?.projectId ?? 0)
    if (projects && !projectId) {
      setError('Выберите проект.')
      return
    }

    setError('')
    try {
      await onSubmit(draft, projectId)
      onClose()
    } catch (e) {
      setError(e instanceof ApiError && e.serverMessage
        ? e.serverMessage
        : 'Не удалось сохранить задачу.')
    }
  }

  return <Modal title={task ? 'Изменить задачу' : 'Новая задача'} onClose={onClose}>
    <form onSubmit={submit}>
      <div className="fields">
        {projects && <label>Проект
          <select name="projectId" required defaultValue={projects[0]?.id ?? ''}>
            {projects.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
          </select>
        </label>}
        <label>Название
          <input name="title" required maxLength={200} defaultValue={task?.title ?? ''} autoFocus
            placeholder="Что нужно сделать" />
        </label>
        <label>Описание <span className="optional">— необязательно</span>
          <input name="description" maxLength={200} defaultValue={task?.description ?? ''} />
        </label>
        <label>Срок
          <input name="deadLine" type="datetime-local" required
            defaultValue={task ? toInputValue(task.deadLine) : defaultDeadline()} />
        </label>
        {error && <p role="alert"><IconAlert size={13} />{error}</p>}
      </div>
      <div className="modal-actions">
        <button type="button" className="ghost" onClick={onClose} disabled={busy}>Отмена</button>
        <button className="primary" disabled={busy}>{busy ? 'Сохраняем…' : task ? 'Сохранить' : 'Создать задачу'}</button>
      </div>
    </form>
  </Modal>
}
