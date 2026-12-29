import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { TaskForm } from '../../features/tasks/TaskForm'
import { greeting, statusOf } from '../../features/tasks/status'
import { useAllTasks, type TaskWithProject } from '../../features/tasks/useAllTasks'
import { formatDate } from '../../shared/dates'
import { Confirm } from '../../shared/ui/Modal'
import { IconCalendar, IconCheckCircle, IconClipboard, IconClock, IconPlus } from '../../shared/ui/icons'
import { TaskList } from './TaskList'
import './dashboard.css'

type Tab = 'all' | 'active' | 'done'

const tabs: { key: Tab, label: string }[] = [
  { key: 'all', label: 'Все задачи' },
  { key: 'active', label: 'Активные' },
  { key: 'done', label: 'Готовые' },
]

export function DashboardPage() {
  const [params] = useSearchParams()
  const query = params.get('q')?.trim().toLowerCase() ?? ''

  const { projects, tasks, failed, busy, busyId, reload, create, edit, markDone, remove } = useAllTasks()
  const [tab, setTab] = useState<Tab>('all')
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<TaskWithProject>()
  const [removing, setRemoving] = useState<TaskWithProject>()

  const total = tasks?.length ?? 0
  const doneCount = tasks?.filter(task => task.done).length ?? 0
  const activeCount = total - doneCount
  const percent = total ? Math.round(doneCount / total * 100) : 0

  const found = tasks?.filter(task => !query
    || (task.title ?? '').toLowerCase().includes(query)
    || task.projectTitle.toLowerCase().includes(query))

  const visible = found?.filter(task => tab === 'all' || (tab === 'done' ? task.done : !task.done))

  const soonest = tasks
    ?.filter(task => !task.done)
    .slice()
    .sort((a, b) => new Date(a.deadLine).getTime() - new Date(b.deadLine).getTime())
    .slice(0, 3)

  if (failed) {
    return <section className="dash">
      <div className="empty">
        <strong>Не удалось загрузить задачи</strong>
        <p>Проверьте, запущен ли сервер.</p>
        <button className="ghost" onClick={reload}>Повторить</button>
      </div>
    </section>
  }

  return <section className="dash">
    <div className="dash-grid">
      <div className="col">
        <div className="hello">
          <h1>{greeting()}!</h1>
          <p>Вот что запланировано на сегодня.</p>
        </div>

        <div className="stats">
          <Stat icon={<IconClipboard size={18} />} label="Всего задач" value={total} ready={!!tasks} />
          <Stat icon={<IconClock size={18} />} label="В работе" value={activeCount} ready={!!tasks} />
          <Stat icon={<IconCheckCircle size={18} />} label="Готово" value={doneCount} ready={!!tasks} />
        </div>

        <div className="list-head">
          <h2>{query ? 'Результаты поиска' : 'Мои задачи'}</h2>
          <button className="primary" onClick={() => setCreating(true)}>
            <IconPlus size={14} strokeWidth={2} />Добавить
          </button>
        </div>

        <div className="tabs" role="tablist">
          {tabs.map(item => <button
            key={item.key}
            role="tab"
            aria-selected={tab === item.key}
            className={tab === item.key ? 'on' : undefined}
            onClick={() => setTab(item.key)}
          >{item.label}</button>)}
        </div>

        {!visible ? <div className="card pad-list">
          {[0, 1, 2, 3].map(n => <div className="skeleton task-ph" key={n} />)}
        </div> : visible.length === 0 ? <div className="empty">
          <strong>{query ? 'Ничего не нашлось' : tab === 'done' ? 'Готовых задач нет' : 'Задач нет'}</strong>
          <p>{query
            ? 'Попробуйте другой запрос.'
            : projects?.length === 0
              ? 'Сначала создайте проект, потом добавляйте в него задачи.'
              : 'Добавьте первую задачу, чтобы она появилась здесь.'}</p>
          {!query && projects?.length === 0
            ? <Link className="btn-link" to="/projects">К проектам</Link>
            : !query && <button className="ghost" onClick={() => setCreating(true)}>Создать задачу</button>}
        </div> : <div className="card">
          <TaskList
            tasks={visible}
            busyId={busyId}
            onDone={markDone}
            onEdit={setEditing}
            onRemove={setRemoving}
          />
        </div>}
      </div>

      <aside className="side">
        <div className="card panel">
          <h3>Прогресс</h3>
          <div className="progress">
            <Donut percent={percent} />
            <p>Выполнено: {doneCount} из {total}</p>
          </div>
        </div>

        <div className="card panel">
          <h3>Ближайшие сроки</h3>
          {!soonest ? <div className="skeleton task-ph" />
            : soonest.length === 0 ? <p className="panel-note">Активных задач нет.</p>
            : <ul className="soon-list">
              {soonest.map(task => <li key={task.id}>
                <button
                  className="check"
                  role="checkbox"
                  aria-checked="false"
                  aria-label="Отметить выполненной"
                  disabled={busyId === task.id}
                  onClick={() => markDone(task.id)}
                />
                <span className="t">
                  <b>{task.title ?? 'Без названия'}</b>
                  <time className={statusOf(task) === 'late' ? 'late' : undefined} dateTime={task.deadLine}>
                    <IconCalendar size={11} />
                    <span className="num">{formatDate(task.deadLine, true)}</span>
                  </time>
                </span>
              </li>)}
            </ul>}
        </div>
      </aside>
    </div>

    {creating && projects && <TaskForm
      projects={projects}
      busy={busy}
      onSubmit={create}
      onClose={() => setCreating(false)}
    />}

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

function Stat({ icon, label, value, ready }: {
  icon: React.ReactNode
  label: string
  value: number
  ready: boolean
}) {
  return <div className="stat">
    <span className="ic">{icon}</span>
    <div>
      <span className="label">{label}</span>
      <strong className="num">{ready ? value : '—'}</strong>
    </div>
  </div>
}

/** Кольцо прогресса: обычный SVG, длина штриха = доля выполненного. */
function Donut({ percent }: { percent: number }) {
  const radius = 40
  const length = 2 * Math.PI * radius
  return <svg width="96" height="96" viewBox="0 0 96 96" role="img"
    aria-label={`Выполнено ${percent} процентов`}>
    <circle cx="48" cy="48" r={radius} fill="none" stroke="#d8efd2" strokeWidth="10" />
    <circle
      cx="48" cy="48" r={radius} fill="none"
      stroke="var(--green)" strokeWidth="10" strokeLinecap="round"
      strokeDasharray={`${length * percent / 100} ${length}`}
      transform="rotate(-90 48 48)"
    />
    <text x="48" y="49" textAnchor="middle" dominantBaseline="central"
      fontSize="21" fontWeight="800" fill="var(--text)">{percent}%</text>
  </svg>
}
