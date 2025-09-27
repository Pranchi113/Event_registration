"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Clock, MapPin, Users, Sparkles, Zap } from "lucide-react"
import type { Event } from "@/lib/types"
import { RegistrationModal } from "./registration-modal"

interface EventCardProps {
  event: Event
  onRegistrationSuccess: () => void
}

export function EventCard({ event, onRegistrationSuccess }: EventCardProps) {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)

  const availableSpots = event.capacity - event.registeredCount
  const isFullyBooked = availableSpots <= 0
  const isAlmostFull = availableSpots <= 5 && availableSpots > 0

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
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
    <>
      <Card className="h-full flex flex-col bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <CardHeader className="relative">
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl font-bold text-balance group-hover:gradient-text transition-all duration-300">
              {event.title}
            </CardTitle>
            <div className="flex gap-2 flex-wrap">
              {!event.isActive && (
                <Badge variant="secondary" className="bg-muted text-muted-foreground">
                  Closed
                </Badge>
              )}
              {isFullyBooked && event.isActive && (
                <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                  <Zap className="h-3 w-3 mr-1" />
                  Full
                </Badge>
              )}
              {isAlmostFull && (
                <Badge variant="outline" className="border-accent text-accent animate-pulse">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Almost Full
                </Badge>
              )}
            </div>
          </div>
          <CardDescription className="text-pretty text-base">{event.description}</CardDescription>
        </CardHeader>

        <CardContent className="flex-1 relative">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                <CalendarDays className="h-4 w-4 text-primary" />
              </div>
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg">
                <Clock className="h-4 w-4 text-accent" />
              </div>
              <span>{formatTime(event.time)}</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="flex items-center justify-center w-8 h-8 bg-secondary/10 rounded-lg">
                <MapPin className="h-4 w-4 text-secondary" />
              </div>
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="flex items-center justify-center w-8 h-8 bg-chart-4/10 rounded-lg">
                <Users className="h-4 w-4 text-chart-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span>
                    {event.registeredCount} / {event.capacity} registered
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {Math.round((event.registeredCount / event.capacity) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="gradient-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((event.registeredCount / event.capacity) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="relative">
          <Button
            className={`w-full font-semibold transition-all duration-300 ${
              isFullyBooked
                ? "bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 glow-accent"
                : "gradient-primary hover:shadow-lg glow-primary"
            }`}
            onClick={() => setShowRegistrationModal(true)}
            disabled={!event.isActive}
            size="lg"
          >
            {!event.isActive ? (
              "Registration Closed"
            ) : isFullyBooked ? (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Join Waitlist
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Register Now
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      <RegistrationModal
        event={event}
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        onSuccess={onRegistrationSuccess}
      />
    </>
  )
}
