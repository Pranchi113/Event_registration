"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Clock, Search, Users } from "lucide-react"
import type { Event, WaitlistEntry } from "@/lib/types"
import { getEvents, getWaitlist } from "@/lib/storage"

export function WaitlistStatus() {
  const [email, setEmail] = useState("")
  const [waitlistEntries, setWaitlistEntries] = useState<(WaitlistEntry & { eventTitle: string })[]>([])
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    setEvents(getEvents())
  }, [])

  const handleSearch = () => {
    if (!email.trim()) return

    const allWaitlist = getWaitlist()
    const userEntries = allWaitlist
      .filter((entry) => entry.studentEmail.toLowerCase() === email.toLowerCase())
      .map((entry) => {
        const event = events.find((e) => e.id === entry.eventId)
        return {
          ...entry,
          eventTitle: event?.title || "Unknown Event",
        }
      })
      .sort((a, b) => a.position - b.position)

    setWaitlistEntries(userEntries)
  }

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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Check Waitlist Status
        </CardTitle>
        <CardDescription>Enter your email to check your position on event waitlists</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Label htmlFor="email" className="sr-only">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch} disabled={!email.trim()}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>

        {waitlistEntries.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Your Waitlist Positions:</h4>
            {waitlistEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{entry.eventTitle}</div>
                  <div className="text-sm text-muted-foreground">Added {formatDateTime(entry.addedAt)}</div>
                </div>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  Position #{entry.position}
                </Badge>
              </div>
            ))}
          </div>
        )}

        {email && waitlistEntries.length === 0 && (
          <div className="text-center py-4 text-muted-foreground">
            <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No waitlist entries found for this email address.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
