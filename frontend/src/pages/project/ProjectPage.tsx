import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getProjectById } from '../../features/projects/api'
import type { Project } from '../../features/projects/types'
import { TaskForm } from '../../features/tasks/TaskForm'
import type { Task } from '../../features/tasks/types'
import { useTasks, type TaskFilter } from '../../features/tasks/useTasks'
import { useApi } from '../../shared/api/context'
import { useAsync } from '../../shared/hooks/useAsync'
import { Confirm } from '../../shared/ui/Modal'
import { IconBack, IconPlus, IconSearch } from '../../shared/ui/icons'
import { plural } from '../../shared/plural'
import { TaskList } from '../dashboard/TaskList'
import { MembersPanel } from './MembersPanel'
import './project.css'

export function ProjectPage() {
  const { projectId } = useParams()
  const id = Number(projectId)

  if (!Number.isInteger(id) || id <= 0) {
    return <section className="project">
      <Link className="back" to="/projects"><IconBack size={13} />Проекты</Link>
      <div className="empty">
        <strong>Неверный адрес</strong>
        <p>В ссылке должен быть номер проекта, например /projects/1.</p>
      </div>
    </section>
  }

  // key сбрасывает состояние при переходе между проектами, иначе на экране
  // на миг остались бы задачи предыдущего.
  return <ProjectBody key={id} id={id} />
}

function ProjectBody({ id }: { id: number }) {
  const api = useApi()
  const loadProject = useCallback((signal: AbortSignal) => getProjectById(api, id, signal), [api, id])
  const { data: project, failed: projectFailed } = useAsync<Project>(loadProject)

  const [filter, setFilter] = useState<TaskFilter>({ kind: 'all' })
  const [query, setQuery] = useState('')
  const { tasks, failed, busy, busyId, reload, create, edit, markDone, remove } = useTasks(id, filter)

  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Task>()
  const [removing, setRemoving] = useState<Task>()

  function applySearch(value: string) {
    setQuery(value)
    const title = value.trim()
    setFilter(title ? { kind: 'search', title } : { kind: 'all' })
  }

  function toggleOverdue() {
    if (filter.kind === 'overdue') return setFilter({ kind: 'all' })
    setQuery('')
    setFilter({ kind: 'overdue' })
  }

  const left = tasks?.filter(task => !task.done).length ?? 0

  if (projectFailed) {
    return <section className="project">
      <Link className="back" to="/projects"><IconBack size={13} />Проекты</Link>
      <div className="empty">
        <strong>Проект недоступен</strong>
        <p>Его не существует, или у вас нет к нему доступа.</p>
      </div>
    </section>
  }

  return <section className="project">
    <Link className="back" to="/projects"><IconBack size={13} />Проекты</Link>

    <div className="page-head">
      <div>
        <h1>{project?.title ?? ' '}</h1>
        <p className="sub">
          {tasks
            ? `${left} ${plural(left, 'задача', 'задачи', 'задач')} в работе из ${tasks.length}`
            : project?.description || ' '}
        </p>
      </div>
      <button className="primary" onClick={() => setCreating(true)}>
        <IconPlus size={14} strokeWidth={2} />Новая задача
      </button>
    </div>

    <div className="split">
      <div className="col">
        <div className="toolbar">
          <div className="field">
            <IconSearch size={14} />
            <input placeholder="Поиск задач" aria-label="Поиск задач в проекте"
              value={query} onChange={e => applySearch(e.target.value)} />
          </div>
          <button
            className={filter.kind === 'overdue' ? 'ghost on' : 'ghost'}
            aria-pressed={filter.kind === 'overdue'}
            onClick={toggleOverdue}
          >Просроченные</button>
        </div>

        {failed ? <div className="empty">
          <strong>Не удалось загрузить задачи</strong>
          <button className="ghost" onClick={reload}>Повторить</button>
        </div> : !tasks ? <div className="card pad-list">
          {[0, 1, 2].map(n => <div className="skeleton task-ph" key={n} />)}
        </div> : tasks.length === 0 ? <div className="empty">
          <strong>{filter.kind === 'all' ? 'Задач нет' : 'Ничего не найдено'}</strong>
          <p>{filter.kind === 'all'
            ? 'Добавьте первую задачу, чтобы начать.'
            : 'Измените запрос или снимите фильтр.'}</p>
          {filter.kind === 'all'
            ? <button className="ghost" onClick={() => setCreating(true)}>Создать задачу</button>
            : <button className="ghost" onClick={() => { setQuery(''); setFilter({ kind: 'all' }) }}>Сбросить</button>}
        </div> : <div className="card">
          <TaskList
            tasks={tasks}
            busyId={busyId}
            onDone={markDone}
            onEdit={setEditing}
            onRemove={setRemoving}
          />
        </div>}
      </div>

      {project && <MembersPanel projectId={id} ownerId={project.ownerId} />}
    </div>

    {creating && <TaskForm busy={busy} onSubmit={create} onClose={() => setCreating(false)} />}

    {editing && <TaskForm
      task={editing}
      busy={busy}
      onSubmit={draft => edit(editing, draft)}
      onClose={() => setEditing(undefined)}
    />}

    {removing && <Confirm
      title="Удалить задачу?"
      text={`«${removing.title ?? 'Без названия'}» будет удалена безвозвратно.`}
      action="Удалить"
      busy={busyId === removing.id}
      onConfirm={async () => { await remove(removing.id); setRemoving(undefined) }}
      onClose={() => setRemoving(undefined)}
    />}
  </section>
}
