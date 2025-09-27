"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Clock, Mail } from "lucide-react"
import type { Event, Registration, WaitlistEntry } from "@/lib/types"
import { getEventRegistrations, getEventWaitlist } from "@/lib/storage"

interface ParticipantsViewProps {
  events: Event[]
}

export function ParticipantsView({ events }: ParticipantsViewProps) {
  const [selectedEventId, setSelectedEventId] = useState<string>("")
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([])

  useEffect(() => {
    if (selectedEventId) {
      const eventRegistrations = getEventRegistrations(selectedEventId)
      const eventWaitlist = getEventWaitlist(selectedEventId)
      setRegistrations(eventRegistrations)
      setWaitlist(eventWaitlist)
    } else {
      setRegistrations([])
      setWaitlist([])
    }
  }, [selectedEventId])

  const selectedEvent = events.find((e) => e.id === selectedEventId)

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Participants & Waitlist</h2>
        <p className="text-muted-foreground">View registered participants and waitlist for events</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Event</CardTitle>
          <CardDescription>Choose an event to view its participants and waitlist</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedEventId} onValueChange={setSelectedEventId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select an event to view participants" />
            </SelectTrigger>
            <SelectContent>
              {events.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  {event.title} - {new Date(event.date).toLocaleDateString()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedEvent && (
        <>
          {/* Event Summary */}
          <Card>
            <CardHeader>
              <CardTitle>{selectedEvent.title}</CardTitle>
              <CardDescription>{selectedEvent.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <strong>{registrations.length}</strong> / {selectedEvent.capacity} registered
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <strong>{waitlist.length}</strong> on waitlist
                  </span>
                </div>
                <div>
                  <Badge variant={selectedEvent.isActive ? "default" : "secondary"}>
                    {selectedEvent.isActive ? "Registration Open" : "Registration Closed"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Registered Participants */}
          <Card>
            <CardHeader>
              <CardTitle>Registered Participants ({registrations.length})</CardTitle>
              <CardDescription>Students who have successfully registered for this event</CardDescription>
            </CardHeader>
            <CardContent>
              {registrations.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No participants registered yet</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Registered At</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((registration) => (
                      <TableRow key={registration.id}>
                        <TableCell className="font-medium">{registration.studentName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3 w-3" />
                            {registration.studentEmail}
                          </div>
                        </TableCell>
                        <TableCell>{registration.studentId}</TableCell>
                        <TableCell>{formatDateTime(registration.registeredAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Waitlist */}
          <Card>
            <CardHeader>
              <CardTitle>Waitlist ({waitlist.length})</CardTitle>
              <CardDescription>Students waiting for available spots</CardDescription>
            </CardHeader>
            <CardContent>
              {waitlist.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No students on waitlist</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Position</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Added At</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {waitlist.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>
                          <Badge variant="outline">#{entry.position}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{entry.studentName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3 w-3" />
                            {entry.studentEmail}
                          </div>
                        </TableCell>
                        <TableCell>{entry.studentId}</TableCell>
                        <TableCell>{formatDateTime(entry.addedAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
