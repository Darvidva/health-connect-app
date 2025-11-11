"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, AlertCircle, CheckCircle2, Clock } from "lucide-react"

export function AppointmentsAndReminders() {
  const appointments = [
    {
      id: "1",
      type: "Check-Up",
      doctor: "Dr. Sarah Miller",
      date: "Nov 18, 2025",
      time: "2:00 PM",
      location: "Main Clinic, Room 302",
      status: "upcoming",
    },
    {
      id: "2",
      type: "Blood Work",
      doctor: "Lab Technician",
      date: "Nov 20, 2025",
      time: "9:30 AM",
      location: "Lab Building, Floor 1",
      status: "upcoming",
    },
  ]

  const reminders = [
    {
      id: "1",
      message: "Take morning blood pressure medication",
      time: "8:00 AM Daily",
      priority: "high",
    },
    {
      id: "2",
      message: "Schedule follow-up appointment",
      time: "This week",
      priority: "medium",
    },
    {
      id: "3",
      message: "Refill prescription for Metformin",
      time: "Expires Nov 25",
      priority: "medium",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Upcoming Appointments */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-foreground">Upcoming Appointments</h3>
        </div>

        <div className="space-y-4">
          {appointments.map((apt) => (
            <div key={apt.id} className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-foreground">{apt.type}</p>
                  <p className="text-sm text-muted-foreground">with {apt.doctor}</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
              </div>
              <div className="text-sm space-y-1 mt-3 border-t border-blue-100 pt-3">
                <p className="text-foreground">
                  <span className="font-medium">Date:</span> {apt.date}
                </p>
                <p className="text-foreground">
                  <span className="font-medium">Time:</span> {apt.time}
                </p>
                <p className="text-muted-foreground">
                  <span className="font-medium">Location:</span> {apt.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Health Reminders */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold text-foreground">Health Reminders</h3>
        </div>

        <div className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`p-3 rounded-lg border-l-4 ${
                reminder.priority === "high"
                  ? "border-l-red-500 bg-red-50"
                  : "border-l-orange-500 bg-orange-50"
              }`}
            >
              <div className="flex items-start gap-3">
                {reminder.priority === "high" ? (
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{reminder.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{reminder.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
