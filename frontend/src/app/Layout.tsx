import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { NavLink, useLocation, useNavigate, useSearchParams } from 'react-router'
import type { SessionUser } from '../features/auth/types'
import { getProjects } from '../features/projects/api'
import type { Project } from '../features/projects/types'
import { createTask } from '../features/tasks/api'
import { TaskForm } from '../features/tasks/TaskForm'
import type { TaskDraft } from '../features/tasks/types'
import { useApi } from '../shared/api/context'
import { useDataVersion } from '../shared/dataVersion'
import { useAsyncList } from '../shared/hooks/useAsyncList'
import { Modal } from '../shared/ui/Modal'
import {
  IconCalendar, IconCheck, IconChevron, IconCheckCircle, IconFolder, IconGrid,
  IconLogout, IconPlus, IconSearch, IconSun, IconUsers,
} from '../shared/ui/icons'

const titles: Record<string, string> = {
  '/': 'Обзор',
  '/today': 'Сегодня',
  '/upcoming': 'Предстоящие',
  '/done': 'Выполненные',
  '/projects': 'Проекты',
  '/admin/projects': 'Проекты системы',
  '/admin/users': 'Пользователи',
}

function pageTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname]
  if (pathname.startsWith('/projects/')) return 'Проект'
  return 'ToDoTask'
}

export function Layout({ user, onLogout, children }: {
  user: SessionUser
  onLogout: () => void
  children: ReactNode
}) {
  const api = useApi()
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const { version, bump } = useDataVersion()
  const isAdmin = user.role === 'Admin'

  const load = useCallback((signal: AbortSignal) => getProjects(api, signal), [api])
  const { items: projects } = useAsyncList<Project>(load, version)

  const [creating, setCreating] = useState(false)
  const [busy, setBusy] = useState(false)

  async function create(draft: TaskDraft, projectId: number) {
    setBusy(true)
    try {
      await createTask(api, projectId, draft)
      bump()
    } finally {
      setBusy(false)
    }
  }

  // Поиск в шапке всегда ведёт на «Обзор»: там лежат задачи всех проектов.
  function search(value: string) {
    const next = new URLSearchParams()
    if (value) next.set('q', value)
    if (location.pathname === '/') setParams(next, { replace: true })
    else navigate({ pathname: '/', search: next.toString() })
  }

  return <div className="layout">
    <aside className="sidebar">
      <div className="brand">
        <span className="mark"><IconCheck size={16} strokeWidth={2.2} /></span>
        <span className="word">ToDoTask<i>.</i></span>
      </div>

      <button className="new-task" onClick={() => setCreating(true)}>
        <IconPlus size={15} strokeWidth={2} />Новая задача
      </button>

      <div className="groups">
        <nav>
          <NavLink to="/" end><IconGrid /><span>Обзор</span></NavLink>
          <NavLink to="/today"><IconSun /><span>Сегодня</span></NavLink>
          <NavLink to="/upcoming"><IconCalendar /><span>Предстоящие</span></NavLink>
          <NavLink to="/done"><IconCheckCircle /><span>Выполненные</span></NavLink>
        </nav>

        <div>
          {/* Заголовок раздела заодно ведёт на страницу управления проектами. */}
          <NavLink className="section" to="/projects" end>Проекты</NavLink>
          <nav className="projects-nav">
            {projects?.slice(0, 8).map(project => <NavLink key={project.id} to={`/projects/${project.id}`}>
              <IconFolder /><span>{project.title}</span>
            </NavLink>)}
            {projects?.length === 0 && <p className="nav-note">Пока ни одного</p>}
          </nav>
        </div>

        {isAdmin && <div>
          <span className="section plain">Администрирование</span>
          <nav>
            <NavLink to="/admin/projects"><IconGrid /><span>Проекты системы</span></NavLink>
            <NavLink to="/admin/users"><IconUsers /><span>Пользователи</span></NavLink>
          </nav>
        </div>}
      </div>

      <UserMenu user={user} onLogout={onLogout} />
    </aside>

    <div className="main">
      <header className="topbar">
        <span className="where">{pageTitle(location.pathname)}</span>
        <div className="field">
          <IconSearch size={14} />
          <input
            placeholder="Поиск задач"
            aria-label="Поиск задач"
            value={location.pathname === '/' ? params.get('q') ?? '' : ''}
            onChange={event => search(event.target.value)}
          />
        </div>
      </header>
      <main className="content">{children}</main>
    </div>

    {creating && projects && projects.length > 0 && <TaskForm
      projects={projects}
      busy={busy}
      onSubmit={create}
      onClose={() => setCreating(false)}
    />}

    {creating && projects?.length === 0 && <NoProjectNotice onClose={() => setCreating(false)} />}
  </div>
}

/** Блок «кто вошёл» внизу меню: шеврон раскрывает выход. */
function UserMenu({ user, onLogout }: { user: SessionUser, onLogout: () => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function away(event: MouseEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false)
    }
    function esc(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return <div className="foot" ref={box}>
    {open && <div className="menu" role="menu">
      <button role="menuitem" onClick={onLogout}><IconLogout size={14} />Выйти</button>
    </div>}
    <button className="who" aria-expanded={open} onClick={() => setOpen(value => !value)}>
      <span className="avatar">{user.name.charAt(0)}</span>
      <span className="name">
        <b>{user.lastName ? `${user.name} ${user.lastName}` : user.name}</b>
        <em>{user.role === 'Admin' ? 'Администратор' : 'Личный аккаунт'}</em>
      </span>
      <IconChevron size={14} />
    </button>
  </div>
}

/** Задачу некуда положить, пока нет ни одного проекта. */
function NoProjectNotice({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  return <Modal title="Сначала создайте проект" onClose={onClose}>
    <p className="confirm-text">
      Задачи живут внутри проектов. Создайте первый — и сможете добавлять в него задачи.
    </p>
    <div className="modal-actions">
      <button className="ghost" onClick={onClose}>Закрыть</button>
      <button className="primary" onClick={() => { onClose(); navigate('/projects') }}>К проектам</button>
    </div>
  </Modal>
}
