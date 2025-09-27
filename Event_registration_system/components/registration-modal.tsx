"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import type { Event, RegistrationFormData } from "@/lib/types"
import { addRegistration, addToWaitlist, canRegisterForEvent, isEventFull } from "@/lib/storage"

interface RegistrationModalProps {
  event: Event
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function RegistrationModal({ event, isOpen, onClose, onSuccess }: RegistrationModalProps) {
  const [formData, setFormData] = useState<RegistrationFormData>({
    studentName: "",
    studentEmail: "",
    studentId: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate form
      if (!formData.studentName.trim() || !formData.studentEmail.trim() || !formData.studentId.trim()) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields.",
          variant: "destructive",
        })
        return
      }

      // Check if can register
      const { canRegister, reason } = canRegisterForEvent(event.id, formData.studentEmail)

      if (!canRegister) {
        toast({
          title: "Registration Failed",
          description: reason,
          variant: "destructive",
        })
        return
      }

      // Check if event is full
      const eventFull = isEventFull(event.id)

      if (eventFull) {
        // Add to waitlist
        addToWaitlist({
          eventId: event.id,
          studentName: formData.studentName,
          studentEmail: formData.studentEmail,
          studentId: formData.studentId,
        })

        toast({
          title: "Added to Waitlist",
          description: `You've been added to the waitlist for "${event.title}". We'll notify you if a spot opens up.`,
        })
      } else {
        // Register for event
        addRegistration({
          eventId: event.id,
          studentName: formData.studentName,
          studentEmail: formData.studentEmail,
          studentId: formData.studentId,
          status: "registered",
        })

        toast({
          title: "Registration Successful",
          description: `You've been registered for "${event.title}". Check your email for confirmation details.`,
        })
      }

      // Reset form and close modal
      setFormData({ studentName: "", studentEmail: "", studentId: "" })
      onClose()
      onSuccess()
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "An error occurred during registration. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({ studentName: "", studentEmail: "", studentId: "" })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Register for Event</DialogTitle>
          <DialogDescription className="text-pretty">
            {isEventFull(event.id)
              ? `This event is full. You'll be added to the waitlist for "${event.title}".`
              : `Please fill in your details to register for "${event.title}".`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="studentName">Full Name *</Label>
            <Input
              id="studentName"
              type="text"
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="studentEmail">Email Address *</Label>
            <Input
              id="studentEmail"
              type="email"
              value={formData.studentEmail}
              onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="studentId">Student ID *</Label>
            <Input
              id="studentId"
              type="text"
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              placeholder="Enter your student ID"
              required
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : isEventFull(event.id) ? "Join Waitlist" : "Register"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
