export type Role = 'Admin' | 'SimpleUser'

export interface SessionUser {
  userId: number
  name: string
  lastName: string | null
  role: Role
}

export interface Session {
  token: string
  user: SessionUser
}
