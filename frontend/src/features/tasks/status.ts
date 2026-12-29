import type { Task } from './types'

export type TaskStatus = 'done' | 'late' | 'today' | 'soon'

function endOfToday() {
  const date = new Date()
  date.setHours(23, 59, 59, 999)
  return date.getTime()
}

/** Статус считаем на клиенте: в модели задачи есть только done и deadLine. */
export function statusOf(task: Task): TaskStatus {
  if (task.done) return 'done'
  const deadline = new Date(task.deadLine).getTime()
  if (deadline < Date.now()) return 'late'
  if (deadline <= endOfToday()) return 'today'
  return 'soon'
}

export const statusLabel: Record<TaskStatus, string> = {
  done: 'Готово',
  late: 'Просрочена',
  today: 'Сегодня',
  soon: 'В работе',
}

export function greeting(date = new Date()) {
  const hour = date.getHours()
  if (hour < 5) return 'Доброй ночи'
  if (hour < 12) return 'Доброе утро'
  if (hour < 18) return 'Добрый день'
  return 'Добрый вечер'
}
