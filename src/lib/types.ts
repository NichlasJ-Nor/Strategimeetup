export type SessionStatus = "open" | "closed" | "completed"

export interface Speaker {
  initials: string
  name: string
  role: string
  contribution: string
  avatarClass: string
}

export interface ProgramItem {
  time: string
  type: string
  isBreak?: boolean
  title: string
  description?: string
}

export interface SessionData {
  id: string
  number: number
  total: number
  status: SessionStatus
  title: string
  ingress: string
  date: string
  time: string
  location: string
  capacity: number
  registeredCount: number
  speakers: Speaker[]
  preparation: string
  program: ProgramItem[]
}

export interface Participant {
  name: string
  title: string
  company: string
  initials: string
  avatarClass: string
  bio?: string
}

export interface Company {
  name: string
  sector: string
  initials: string
}
