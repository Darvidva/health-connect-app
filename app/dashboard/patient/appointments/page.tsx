"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

interface Appointment {
  id: string
  appointmentDate: string
  appointmentTime: string
  reason?: string
  status: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "RESCHEDULED"
  hospital?: { hospitalName: string }
}

export default function AppointmentsPage() {
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all")
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/appointments", { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch appointments")
      const data = await response.json()
      setAppointments(data.appointments || [])
    } catch (error) {
      console.error("Failed to fetch appointments:", error)
    } finally {
      setLoading(false)
    }
  }

  const isUpcoming = (status: string) => status === "SCHEDULED"

  const filtered = appointments.filter((apt) => {
    if (filterStatus === "upcoming") return isUpcoming(apt.status)
    if (filterStatus === "past") return !isUpcoming(apt.status)
    return true
  })

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <PatientSidebar />
        <main className="flex-1 flex items-center justify-center">Loading appointments...</main>
      </div>
    )
  }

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

          <div className="flex gap-2 border-b border-border pb-4">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "all"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({appointments.length})
            </button>
            <button
              onClick={() => setFilterStatus("upcoming")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "upcoming"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Upcoming ({appointments.filter((a) => isUpcoming(a.status)).length})
            </button>
            <button
              onClick={() => setFilterStatus("past")}
              className={`px-4 py-2 font-medium text-base transition-colors ${
                filterStatus === "past"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Past ({appointments.filter((a) => !isUpcoming(a.status)).length})
            </button>
          </div>

          <div className="space-y-4">
            {filtered.length === 0 ? (
              <Card className="p-6 text-center text-muted-foreground">
                No {filterStatus === "all" ? "" : filterStatus} appointments found
              </Card>
            ) : (
              filtered.map((apt) => (
                <Card key={apt.id} className="p-6 hover:border-primary/50 transition-colors space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground">
                        {apt.hospital?.hospitalName || "Unknown Hospital"}
                      </h3>
                      <p className="text-sm text-muted-foreground">{apt.reason || "General Appointment"}</p>
                    </div>
                    <Badge
                      className={`text-xs ${
                        isUpcoming(apt.status) ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {isUpcoming(apt.status) ? "Upcoming" : "Completed"}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Date & Time</p>
                      <p className="font-medium text-foreground text-lg">
                        {new Date(apt.appointmentDate).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })} at {apt.appointmentTime}
                      </p>
                    </div>
                  </div>

                  {isUpcoming(apt.status) && (
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" className="text-base bg-transparent">
                        Reschedule
                      </Button>
                      <Button variant="outline" className="text-base bg-transparent">
                        Cancel
                      </Button>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
