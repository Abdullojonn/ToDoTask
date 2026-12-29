import { Link } from 'react-router'
import { statusLabel, statusOf, type TaskStatus } from '../../features/tasks/status'
import type { Task } from '../../features/tasks/types'
import { formatDate } from '../../shared/dates'
import { IconCalendar, IconCheck, IconEdit, IconFolder, IconTrash } from '../../shared/ui/icons'
import './tasks.css'

/** Строка списка. projectTitle есть только там, где задачи собраны из разных проектов. */
export interface TaskRow extends Task {
  projectTitle?: string
}

const badgeClass: Record<TaskStatus, string> = {
  done: 'tag accent',
  late: 'tag late',
  today: 'tag soon',
  soon: 'tag',
}

export function TaskList<T extends TaskRow>({ tasks, busyId, onDone, onEdit, onRemove }: {
  tasks: T[]
  busyId?: number
  onDone: (id: number) => void
  onEdit: (task: T) => void
  onRemove: (task: T) => void
}) {
  return <ul className="tasks">
    {tasks.map(task => {
      const status = statusOf(task)
      return <li className={task.done ? 'done' : undefined} key={task.id}>
        <button
          className="check"
          role="checkbox"
          aria-checked={task.done}
          aria-label={task.done ? 'Выполнена' : 'Отметить выполненной'}
          disabled={task.done || busyId === task.id}
          onClick={() => onDone(task.id)}
        >{task.done && <IconCheck size={11} strokeWidth={2.4} />}</button>

        <div className="body">
          <span className="title">{task.title ?? 'Без названия'}</span>
          <span className="meta">
            {task.projectTitle && task.projectId !== null && <>
              <Link to={`/projects/${task.projectId}`}>
                <IconFolder size={12} />{task.projectTitle}
              </Link>
              <span className="dot">·</span>
            </>}
            <time dateTime={task.deadLine}>
              <IconCalendar size={12} /><span className="num">{formatDate(task.deadLine, true)}</span>
            </time>
            {task.description && <>
              <span className="dot">·</span>
              <span className="desc">{task.description}</span>
            </>}
          </span>
        </div>

        <span className={badgeClass[status]}>{statusLabel[status]}</span>

        <div className="tools">
          <button className="icon" title="Изменить" disabled={busyId === task.id}
            onClick={() => onEdit(task)}><IconEdit /></button>
          <button className="icon danger" title="Удалить" disabled={busyId === task.id}
            onClick={() => onRemove(task)}><IconTrash /></button>
        </div>
      </li>
    })}
  </ul>
}
