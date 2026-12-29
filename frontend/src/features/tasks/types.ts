export interface Task {
  id: number
  title: string | null
  done: boolean
  createdAt: string
  deadLine: string
  description: string | null
  projectId: number | null
}

export interface TaskDraft {
  title: string
  description: string
  deadLine: string
}
