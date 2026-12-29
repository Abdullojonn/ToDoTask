import { useState } from 'react'
import { TaskForm } from '../../features/tasks/TaskForm'
import { statusOf } from '../../features/tasks/status'
import { useAllTasks, type TaskWithProject } from '../../features/tasks/useAllTasks'
import { plural } from '../../shared/plural'
import { Confirm } from '../../shared/ui/Modal'
import { TaskList } from './TaskList'
import './dashboard.css'

export type TasksView = 'today' | 'upcoming' | 'done'

const copy: Record<TasksView, { title: string, lede: string, empty: string }> = {
  today: {
    title: 'Сегодня',
    lede: 'Задачи со сроком до конца дня и всё, что уже просрочено.',
    empty: 'На сегодня ничего не горит.',
  },
  upcoming: {
    title: 'Предстоящие',
    lede: 'Задачи, срок которых наступит позже.',
    empty: 'Запланированных задач нет.',
  },
  done: {
    title: 'Выполненные',
    lede: 'Всё, что уже отмечено сделанным.',
    empty: 'Пока ни одной выполненной задачи.',
  },
}

function matches(view: TasksView, task: TaskWithProject) {
  const status = statusOf(task)
  if (view === 'done') return status === 'done'
  if (view === 'today') return status === 'today' || status === 'late'
  return status === 'soon'
}

export function TasksPage({ view }: { view: TasksView }) {
  const { projects, tasks, failed, busy, busyId, reload, edit, markDone, remove } = useAllTasks()
  const [editing, setEditing] = useState<TaskWithProject>()
  const [removing, setRemoving] = useState<TaskWithProject>()

  const visible = tasks
    ?.filter(task => matches(view, task))
    .sort((a, b) => new Date(a.deadLine).getTime() - new Date(b.deadLine).getTime())

  const text = copy[view]

  return <section className="dash narrow">
    <div className="page-head">
      <div>
        <h1>{text.title}</h1>
        <p className="sub">{visible
          ? `${visible.length} ${plural(visible.length, 'задача', 'задачи', 'задач')} · ${text.lede}`
          : text.lede}</p>
      </div>
    </div>

    {failed ? <div className="empty">
      <strong>Не удалось загрузить задачи</strong>
      <button className="ghost" onClick={reload}>Повторить</button>
    </div> : !visible ? <div className="card pad-list">
      {[0, 1, 2].map(n => <div className="skeleton task-ph" key={n} />)}
    </div> : visible.length === 0 ? <div className="empty">
      <strong>{text.empty}</strong>
      <p>Задачи попадают сюда автоматически, когда подходит их срок.</p>
    </div> : <div className="card">
      <TaskList
        tasks={visible}
        busyId={busyId}
        onDone={markDone}
        onEdit={setEditing}
        onRemove={setRemoving}
      />
    </div>}

    {editing && projects && <TaskForm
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
