export interface Project {
  id: number
  title: string
  description: string | null
  createdAt: string
  ownerId: number
}

export interface ProjectDraft {
  title: string
  description: string
}
