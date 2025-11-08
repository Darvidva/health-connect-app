"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

export default function HospitalAppointmentsPage() {
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list")

  const appointments = [
    {
      id: "1",
      patientName: "Sarah Johnson",
      patientAge: 72,
      date: "2024-04-15",
      time: "10:00 AM",
      reason: "Regular Checkup",
      status: "scheduled",
      location: "Room 101",
    },
    {
      id: "2",
      patientName: "Michael Chen",
      patientAge: 68,
      date: "2024-04-15",
      time: "10:30 AM",
      reason: "Follow-up",
      status: "scheduled",
      location: "Room 101",
    },
    {
      id: "3",
      patientName: "Eleanor Davis",
      patientAge: 75,
      date: "2024-04-15",
      time: "11:00 AM",
      reason: "Consultation",
      status: "in-progress",
      location: "Room 101",
    },
    {
      id: "4",
      patientName: "Robert Martinez",
      patientAge: 70,
      date: "2024-04-15",
      time: "2:00 PM",
      reason: "Treatment Review",
      status: "scheduled",
      location: "Room 205",
    },
  ]

  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800",
    "in-progress": "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-foreground">Appointments Management</h1>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                onClick={() => setViewMode("list")}
                className="text-base"
              >
                List View
              </Button>
              <Button
                variant={viewMode === "calendar" ? "default" : "outline"}
                onClick={() => setViewMode("calendar")}
                className="text-base"
              >
                Calendar
              </Button>
            </div>
          </div>

          {viewMode === "list" ? (
            <Card className="p-6">
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors flex justify-between items-start"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-lg">{apt.patientName}</p>
                      <p className="text-sm text-muted-foreground">Age: {apt.patientAge}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-muted-foreground">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </span>
                        <span className="text-sm text-muted-foreground">Location: {apt.location}</span>
                        <span className="text-sm text-muted-foreground">Reason: {apt.reason}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`text-xs ${statusColors[apt.status as keyof typeof statusColors]}`}>
                        {apt.status === "in-progress" ? "In Progress" : "Scheduled"}
                      </Badge>
                      <Button variant="outline" size="sm" className="text-xs bg-transparent">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <Card className="p-6">
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Calendar view coming soon</p>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
