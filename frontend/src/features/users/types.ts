import type { Role } from '../auth/types'

export interface UserSummary {
  id: number
  name: string
  lastName: string | null
  role: Role
}
