import type { Event, Registration, WaitlistEntry } from "./types"

// Storage keys
const EVENTS_KEY = "events"
const REGISTRATIONS_KEY = "registrations"
const WAITLIST_KEY = "waitlist"

// Event storage functions
export const getEvents = (): Event[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(EVENTS_KEY)
  return stored ? JSON.parse(stored) : []
}

export const saveEvents = (events: Event[]): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
}

export const addEvent = (event: Omit<Event, "id" | "registeredCount" | "createdAt">): Event => {
  const newEvent: Event = {
    ...event,
    id: crypto.randomUUID(),
    registeredCount: 0,
    createdAt: new Date().toISOString(),
  }

  const events = getEvents()
  events.push(newEvent)
  saveEvents(events)
  return newEvent
}

export const updateEvent = (id: string, updates: Partial<Event>): Event | null => {
  const events = getEvents()
  const index = events.findIndex((e) => e.id === id)

  if (index === -1) return null

  events[index] = { ...events[index], ...updates }
  saveEvents(events)
  return events[index]
}

// Registration storage functions
export const getRegistrations = (): Registration[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(REGISTRATIONS_KEY)
  return stored ? JSON.parse(stored) : []
}

export const saveRegistrations = (registrations: Registration[]): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations))
}

export const getEventRegistrations = (eventId: string): Registration[] => {
  return getRegistrations().filter((r) => r.eventId === eventId && r.status === "registered")
}

export const addRegistration = (registration: Omit<Registration, "id" | "registeredAt">): Registration => {
  const newRegistration: Registration = {
    ...registration,
    id: crypto.randomUUID(),
    registeredAt: new Date().toISOString(),
  }

  const registrations = getRegistrations()
  registrations.push(newRegistration)
  saveRegistrations(registrations)

  // Update event registered count
  const events = getEvents()
  const eventIndex = events.findIndex((e) => e.id === registration.eventId)
  if (eventIndex !== -1 && registration.status === "registered") {
    events[eventIndex].registeredCount += 1
    saveEvents(events)
  }

  return newRegistration
}

// Waitlist storage functions
export const getWaitlist = (): WaitlistEntry[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(WAITLIST_KEY)
  return stored ? JSON.parse(stored) : []
}

export const saveWaitlist = (waitlist: WaitlistEntry[]): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(WAITLIST_KEY, JSON.stringify(waitlist))
}

export const getEventWaitlist = (eventId: string): WaitlistEntry[] => {
  return getWaitlist()
    .filter((w) => w.eventId === eventId)
    .sort((a, b) => a.position - b.position)
}

export const addToWaitlist = (entry: Omit<WaitlistEntry, "id" | "addedAt" | "position">): WaitlistEntry => {
  const waitlist = getWaitlist()
  const eventWaitlist = waitlist.filter((w) => w.eventId === entry.eventId)
  const position = eventWaitlist.length + 1

  const newEntry: WaitlistEntry = {
    ...entry,
    id: crypto.randomUUID(),
    addedAt: new Date().toISOString(),
    position,
  }

  waitlist.push(newEntry)
  saveWaitlist(waitlist)
  return newEntry
}

export const promoteFromWaitlist = (eventId: string): WaitlistEntry | null => {
  const waitlist = getWaitlist()
  const eventWaitlist = waitlist.filter((w) => w.eventId === eventId).sort((a, b) => a.position - b.position)

  if (eventWaitlist.length === 0) return null

  const nextInLine = eventWaitlist[0]

  // Remove from waitlist
  const updatedWaitlist = waitlist.filter((w) => w.id !== nextInLine.id)
  saveWaitlist(updatedWaitlist)

  // Update positions for remaining waitlist entries
  const remainingEventWaitlist = updatedWaitlist.filter((w) => w.eventId === eventId)
  remainingEventWaitlist.forEach((entry, index) => {
    entry.position = index + 1
  })
  saveWaitlist(updatedWaitlist)

  // Add to registrations
  addRegistration({
    eventId: nextInLine.eventId,
    studentName: nextInLine.studentName,
    studentEmail: nextInLine.studentEmail,
    studentId: nextInLine.studentId,
    status: "registered",
  })

  return nextInLine
}

export const removeFromWaitlist = (waitlistId: string): boolean => {
  const waitlist = getWaitlist()
  const entryIndex = waitlist.findIndex((w) => w.id === waitlistId)

  if (entryIndex === -1) return false

  const entry = waitlist[entryIndex]
  const eventId = entry.eventId

  // Remove the entry
  waitlist.splice(entryIndex, 1)

  // Update positions for remaining entries in the same event
  const eventWaitlist = waitlist.filter((w) => w.eventId === eventId)
  eventWaitlist.forEach((w, index) => {
    w.position = index + 1
  })

  saveWaitlist(waitlist)
  return true
}

export const getWaitlistPosition = (eventId: string, studentEmail: string): number | null => {
  const waitlist = getEventWaitlist(eventId)
  const entry = waitlist.find((w) => w.studentEmail === studentEmail)
  return entry ? entry.position : null
}

// Utility functions
export const isEventFull = (eventId: string): boolean => {
  const events = getEvents()
  const event = events.find((e) => e.id === eventId)
  if (!event) return false

  const registrations = getEventRegistrations(eventId)
  return registrations.length >= event.capacity
}

export const canRegisterForEvent = (
  eventId: string,
  studentEmail: string,
): { canRegister: boolean; reason?: string } => {
  const events = getEvents()
  const event = events.find((e) => e.id === eventId)

  if (!event) {
    return { canRegister: false, reason: "Event not found" }
  }

  if (!event.isActive) {
    return { canRegister: false, reason: "Event registration is closed" }
  }

  // Check if already registered
  const registrations = getRegistrations()
  const existingRegistration = registrations.find((r) => r.eventId === eventId && r.studentEmail === studentEmail)

  if (existingRegistration) {
    return { canRegister: false, reason: "Already registered for this event" }
  }

  // Check if already on waitlist
  const waitlist = getWaitlist()
  const existingWaitlist = waitlist.find((w) => w.eventId === eventId && w.studentEmail === studentEmail)

  if (existingWaitlist) {
    return { canRegister: false, reason: "Already on waitlist for this event" }
  }

  return { canRegister: true }
}

// Initialize with sample data
export const initializeSampleData = (): void => {
  const events = getEvents()

  if (events.length === 0) {
    const sampleEvents: Omit<Event, "id" | "registeredCount" | "createdAt">[] = [
      {
        title: "Web Development Workshop",
        description:
          "Learn modern web development with React and Next.js. Perfect for beginners and intermediate developers.",
        date: "2024-02-15",
        time: "14:00",
        location: "Computer Lab A",
        capacity: 30,
        isActive: true,
      },
      {
        title: "Data Science Seminar",
        description: "Explore the world of data science and machine learning with industry experts.",
        date: "2024-02-20",
        time: "10:00",
        location: "Auditorium B",
        capacity: 50,
        isActive: true,
      },
      {
        title: "Mobile App Development",
        description: "Build your first mobile app using React Native. Hands-on workshop with practical examples.",
        date: "2024-02-25",
        time: "13:00",
        location: "Tech Hub",
        capacity: 20,
        isActive: true,
      },
    ]

    sampleEvents.forEach((event) => addEvent(event))
  }
}
