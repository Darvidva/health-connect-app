"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function AppointmentsPage() {
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all")

  const appointments = [
    {
      id: "1",
      doctorName: "Dr. Sarah Smith",
      specialization: "General Practitioner",
      date: "2024-04-15",
      time: "10:00 AM",
      location: "Clinic Room 101",
      reason: "Regular Checkup",
      status: "upcoming",
      notes: "Bring insurance card and ID",
    },
    {
      id: "2",
      doctorName: "Dr. Michael Johnson",
      specialization: "Cardiologist",
      date: "2024-04-22",
      time: "2:00 PM",
      location: "Clinic Room 205",
      reason: "Heart Health Follow-up",
      status: "upcoming",
      notes: "Fasting required. No food after midnight.",
    },
    {
      id: "3",
      doctorName: "Dr. Sarah Smith",
      specialization: "General Practitioner",
      date: "2024-03-10",
      time: "3:00 PM",
      location: "Clinic Room 101",
      reason: "Blood Pressure Check",
      status: "completed",
      notes: "Completed successfully",
    },
    {
      id: "4",
      doctorName: "Dr. Lisa Chen",
      specialization: "Endocrinologist",
      date: "2024-02-28",
      time: "11:00 AM",
      location: "Clinic Room 301",
      reason: "Diabetes Management",
      status: "completed",
      notes: "Completed successfully",
    },
  ]

  const filtered = appointments.filter((apt) => {
    if (filterStatus === "upcoming") return apt.status === "upcoming"
    if (filterStatus === "past") return apt.status === "completed"
    return true
  })

  return (
    <div className="flex h-screen bg-background">
      <PatientSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <Link href="/dashboard/patient">
                <Button variant="ghost" className="mb-4">
                  ← Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
              <p className="text-muted-foreground">View and manage your upcoming appointments</p>
            </div>
            <Link href="/dashboard/patient/book-appointment">
              <Button size="lg" className="text-base">
                Book New Appointment
              </Button>
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 border-b border-border pb-4">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "all"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Appointments ({appointments.length})
            </button>
            <button
              onClick={() => setFilterStatus("upcoming")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "upcoming"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Upcoming ({appointments.filter((a) => a.status === "upcoming").length})
            </button>
            <button
              onClick={() => setFilterStatus("past")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "past"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Past ({appointments.filter((a) => a.status === "completed").length})
            </button>
          </div>

          {/* Appointments List */}
          <div className="space-y-4">
            {filtered.map((apt) => (
              <Card key={apt.id} className="p-6 hover:border-primary/50 transition-colors space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">{apt.doctorName}</h3>
                    <p className="text-sm text-muted-foreground">{apt.specialization}</p>
                  </div>
                  <Badge
                    className={`text-xs ${
                      apt.status === "upcoming" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {apt.status === "upcoming" ? "Upcoming" : "Completed"}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="font-medium text-foreground text-lg">
                      {new Date(apt.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      at {apt.time}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">{apt.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Reason for Visit</p>
                    <p className="font-medium text-foreground">{apt.reason}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Important Notes</p>
                    <p className="font-medium text-foreground">{apt.notes}</p>
                  </div>
                </div>

                {apt.status === "upcoming" && (
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" className="text-base bg-transparent">
                      Reschedule
                    </Button>
                    <Button variant="outline" className="text-base bg-transparent">
                      Get Directions
                    </Button>
                    <Button variant="outline" className="text-base bg-transparent">
                      Cancel
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
