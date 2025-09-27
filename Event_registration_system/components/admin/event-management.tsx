"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { CalendarDays, Clock, MapPin, Users, Edit, Trash2 } from "lucide-react"
import type { Event } from "@/lib/types"
import { updateEvent } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"
import { CreateEventModal } from "./create-event-modal"

interface EventManagementProps {
  events: Event[]
  onEventsChange: () => void
}

export function EventManagement({ events, onEventsChange }: EventManagementProps) {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const { toast } = useToast()

  const handleToggleActive = async (eventId: string, isActive: boolean) => {
    const updatedEvent = updateEvent(eventId, { isActive })
    if (updatedEvent) {
      toast({
        title: isActive ? "Event Activated" : "Event Deactivated",
        description: `Registration is now ${isActive ? "open" : "closed"} for this event.`,
      })
      onEventsChange()
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Event Management</h2>
          <p className="text-muted-foreground">Create and manage events</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>Create New Event</Button>
      </div>

      <div className="grid gap-4">
        {events.length === 0 ? (
          <Card>
            <CardContent className="flex items-center justify-center py-12">
              <div className="text-center">
                <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No Events Created</h3>
                <p className="text-muted-foreground mb-4">Get started by creating your first event.</p>
                <Button onClick={() => setShowCreateModal(true)}>Create Event</Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>All Events</CardTitle>
              <CardDescription>Manage your events and their registration status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{event.title}</div>
                          <div className="text-sm text-muted-foreground line-clamp-1">{event.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <CalendarDays className="h-3 w-3" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {formatTime(event.time)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Users className="h-3 w-3" />
                          {event.registeredCount} / {event.capacity}
                        </div>
                        {event.registeredCount >= event.capacity && (
                          <Badge variant="destructive" className="mt-1">
                            Full
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={event.isActive ? "default" : "secondary"}>
                          {event.isActive ? "Open" : "Closed"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={event.isActive}
                          onCheckedChange={(checked) => handleToggleActive(event.id, checked)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>

      <CreateEventModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={() => {
          setShowCreateModal(false)
          onEventsChange()
        }}
      />
    </div>
  )
}
