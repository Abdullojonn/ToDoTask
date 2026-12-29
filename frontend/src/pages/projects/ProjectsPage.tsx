import { useState } from 'react'
import { Link } from 'react-router'
import { ProjectForm } from '../../features/projects/ProjectForm'
import { useProjects } from '../../features/projects/useProjects'
import type { Project } from '../../features/projects/types'
import { useCurrentUser } from '../../shared/api/context'
import { Confirm } from '../../shared/ui/Modal'
import { IconEdit, IconFolder, IconPlus, IconTrash } from '../../shared/ui/icons'
import { formatDate } from '../../shared/dates'
import { plural } from '../../shared/plural'
import './projects.css'

export function ProjectsPage() {
  const user = useCurrentUser()
  const { projects, failed, busy, reload, create, edit, remove } = useProjects()
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Project>()
  const [removing, setRemoving] = useState<Project>()
  const [removeError, setRemoveError] = useState('')

  async function confirmRemove() {
    if (!removing) return
    setRemoveError('')
    try {
      await remove(removing.id)
      setRemoving(undefined)
    } catch {
      setRemoveError('Не удалось удалить. Если в проекте есть задачи, сначала удалите их.')
    }
  }

  return <section className="projects">
    <div className="page-head">
      <div>
        <h1>Проекты</h1>
        <p className="sub">
          {projects
            ? `${projects.length} ${plural(projects.length, 'проект', 'проекта', 'проектов')}`
            : 'Загрузка'}
        </p>
      </div>
      <button className="primary" onClick={() => setCreating(true)}><IconPlus size={14} strokeWidth={2} />Новый проект</button>
    </div>

    {failed ? <div className="empty">
      <strong>Не удалось загрузить проекты</strong>
      <p>Проверьте, запущен ли сервер.</p>
      <button className="ghost" onClick={reload}>Повторить</button>
    </div> : !projects ? <div className="rows">
      {[0, 1, 2].map(n => <div className="skeleton row-ph" key={n} />)}
    </div> : projects.length === 0 ? <div className="empty">
      <strong>Проектов пока нет</strong>
      <p>Создайте первый — вы станете его владельцем и сможете пригласить людей.</p>
      <button className="ghost" onClick={() => setCreating(true)}>Создать проект</button>
    </div> : <ul className="rows">
      {projects.map(project => {
        const mine = project.ownerId === user.userId
        return <li key={project.id}>
          <span className="ic"><IconFolder size={17} /></span>
          <Link className="main" to={`/projects/${project.id}`}>
            <span className="name">
              {project.title}
              {mine && <span className="tag">владелец</span>}
            </span>
            {project.description && <span className="desc">{project.description}</span>}
          </Link>
          <time dateTime={project.createdAt}>{formatDate(project.createdAt)}</time>
          {(mine || user.role === 'Admin') && <div className="tools">
            <button className="icon" title="Изменить" onClick={() => setEditing(project)}><IconEdit /></button>
            <button className="icon danger" title="Удалить"
              onClick={() => { setRemoveError(''); setRemoving(project) }}><IconTrash /></button>
          </div>}
        </li>
      })}
    </ul>}

    {creating && <ProjectForm busy={busy} onSubmit={create} onClose={() => setCreating(false)} />}

    {editing && <ProjectForm
      project={editing}
      busy={busy}
      onSubmit={draft => edit(editing.id, draft)}
      onClose={() => setEditing(undefined)}
    />}

    {removing && <Confirm
      title="Удалить проект?"
      text={removeError || `Проект «${removing.title}» будет удалён без возможности восстановления.`}
      action="Удалить"
      busy={busy}
      onConfirm={confirmRemove}
      onClose={() => setRemoving(undefined)}
    />}
  </section>
}
