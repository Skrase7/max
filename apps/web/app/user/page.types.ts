export interface UserProfile {
  id: string
  email: string
  displayName: string
  title: string
  avatarUrl: string | null
  timezone: string
}

export interface UserSettings {
  theme: string
  language: string
  timeFormat: string
  notifyTaskAssigned: boolean
  notifyTaskDueSoon: boolean
  notifyTaskBlocked: boolean
  dndUntil: string | null
  workHoursEnabled: boolean
  workDays: number[]
  workHoursStart: string
  workHoursEnd: string
}
