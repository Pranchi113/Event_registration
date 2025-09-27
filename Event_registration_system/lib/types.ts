export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  capacity: number
  registeredCount: number
  isActive: boolean
  createdAt: string
  updated_at?: string
}

export interface Registration {
  id: string
  eventId: string
  studentName: string
  studentEmail: string
  studentId: string
  registeredAt: string
  status: "registered" | "waitlisted"
}

export interface WaitlistEntry {
  id: string
  eventId: string
  studentName: string
  studentEmail: string
  studentId: string
  addedAt: string
  position: number
}

export interface RegistrationFormData {
  studentName: string
  studentEmail: string
  studentId: string
}

export interface Profile {
  id: string
  email: string
  full_name?: string
  role: "student" | "admin"
  created_at: string
  updated_at: string
}

export interface DatabaseEvent {
  id: string
  title: string
  description: string
  date: string
  location: string
  capacity: number
  created_at: string
  updated_at: string
  created_by: string
}

export interface DatabaseRegistration {
  id: string
  event_id: string
  user_id: string
  student_name: string
  student_email: string
  student_id: string
  status: "registered" | "waitlisted"
  position?: number
  created_at: string
}
