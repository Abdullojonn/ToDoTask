import { useCallback } from 'react'
import { Link } from 'react-router'
import { getAllProjects } from '../../features/projects/api'
import type { Project } from '../../features/projects/types'
import { getUsers } from '../../features/users/api'
import type { UserSummary } from '../../features/users/types'
import { useApi, useCurrentUser } from '../../shared/api/context'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import { formatDate } from '../../shared/dates'
import { plural } from '../../shared/plural'
import './admin.css'

export function AdminProjectsPage() {
  const api = useApi()
  const user = useCurrentUser()

  const loadProjects = useCallback((signal: AbortSignal) => getAllProjects(api, signal), [api])
  const loadUsers = useCallback((signal: AbortSignal) => getUsers(api, signal), [api])
  const { items: projects, failed, reload } = useAsyncList<Project>(loadProjects)
  const { items: users } = useAsyncList<UserSummary>(loadUsers)

  if (user.role !== 'Admin') {
    return <section className="admin">
      <div className="empty">
        <strong>Доступ закрыт</strong>
        <p>Раздел доступен только администраторам.</p>
        <Link className="btn-link" to="/">К моим проектам</Link>
      </div>
    </section>
  }

  const byId = new Map(users?.map(item => [item.id, item]) ?? [])

  return <section className="admin">
    <div className="page-head">
      <div>
        <h1>Проекты системы</h1>
        <p className="sub">
          {projects
            ? `${projects.length} ${plural(projects.length, 'проект', 'проекта', 'проектов')} в системе`
            : 'Загрузка'}
        </p>
      </div>
    </div>

    {failed ? <div className="empty">
      <strong>Не удалось загрузить проекты</strong>
      <button className="ghost" onClick={reload}>Повторить</button>
    </div> : !projects ? <div>
      {[0, 1, 2].map(n => <div className="skeleton row-ph" key={n} />)}
    </div> : projects.length === 0 ? <div className="empty">
      <strong>Проектов нет</strong>
      <p>Как только кто-нибудь создаст проект, он появится здесь.</p>
    </div> : <div className="table-wrap">
      <table>
        <thead>
          <tr><th>#</th><th>Название</th><th>Создатель</th><th>Создан</th></tr>
        </thead>
        <tbody>
          {projects.map(project => {
            const owner = byId.get(project.ownerId)
            return <tr key={project.id}>
              <td className="dim num">{project.id}</td>
              <td>
                <Link to={`/projects/${project.id}`}>{project.title}</Link>
                {project.description && <span className="note">{project.description}</span>}
              </td>
              <td>{owner ? (owner.lastName ? `${owner.name} ${owner.lastName}` : owner.name) : `id ${project.ownerId}`}</td>
              <td className="dim num">{formatDate(project.createdAt)}</td>
            </tr>
          })}
        </tbody>
      </table>
    </div>}
  </section>
}
