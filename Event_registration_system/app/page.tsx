"use client"

import { useEffect, useState } from "react"
import { EventCard } from "@/components/event-card"
import { WaitlistStatus } from "@/components/waitlist-status"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/toaster"
import type { Event } from "@/lib/types"
import { getEvents, initializeSampleData } from "@/lib/storage"
import { Calendar, Users, Settings, Sparkles, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize sample data and load events
    initializeSampleData()
    loadEvents()
  }, [])

  const loadEvents = () => {
    const allEvents = getEvents()
    const activeEvents = allEvents.filter((event) => event.isActive)
    setEvents(activeEvents)
    setLoading(false)
  }

  const handleRegistrationSuccess = () => {
    // Reload events to update registration counts
    loadEvents()
  }

  const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0)
  const totalRegistered = events.reduce((sum, event) => sum + event.registeredCount, 0)
  const fullEvents = events.filter((event) => event.registeredCount >= event.capacity).length

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary mx-auto mb-4"></div>
            <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-5 w-5 text-primary animate-pulse" />
          </div>
          <p className="text-muted-foreground font-medium">Loading amazing events...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="flex items-center justify-center w-12 h-12 gradient-primary text-primary-foreground rounded-xl shadow-lg glow-primary">
                  <Calendar className="h-6 w-6" />
                </div>
                <Zap className="absolute -top-1 -right-1 h-4 w-4 text-accent animate-pulse" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">HackEvents</h1>
                <p className="text-sm text-muted-foreground font-medium">Register for epic hackathon events</p>
              </div>
            </div>
            <Link href="/admin">
              <Button
                variant="outline"
                size="sm"
                className="border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 bg-transparent"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin Panel
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold gradient-text mb-4 text-balance">Available Events</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Join the most exciting hackathon events! Limited seats available - register now! 🚀
          </p>

          {events.length > 0 && (
            <div className="flex items-center justify-center gap-8 mt-8 text-sm">
              <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-medium">
                  <span className="text-primary font-bold">{totalRegistered}</span> / {totalCapacity} registered
                </span>
              </div>
              {fullEvents > 0 && (
                <div className="flex items-center gap-3 bg-destructive/10 backdrop-blur-sm px-4 py-2 rounded-full border border-destructive/20">
                  <span className="w-2 h-2 bg-destructive rounded-full animate-pulse"></span>
                  <span className="font-medium text-destructive">
                    {fullEvents} event{fullEvents !== 1 ? "s" : ""} at capacity
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mb-12">
          <WaitlistStatus />
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20">
            <div className="relative inline-block mb-6">
              <Users className="h-16 w-16 text-muted-foreground mx-auto" />
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-accent animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">No Events Available</h3>
            <p className="text-muted-foreground text-lg">
              Amazing events are coming soon! Check back later for new hackathon opportunities! 🎯
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} onRegistrationSuccess={handleRegistrationSuccess} />
            ))}
          </div>
        )}
      </main>

      <Toaster />
    </div>
  )
}
