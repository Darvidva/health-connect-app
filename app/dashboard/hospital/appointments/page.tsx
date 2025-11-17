"use client"

  import { useEffect, useState } from "react"

  import { Button } from "@/components/ui/button"
  import { Card } from "@/components/ui/card"
  import { Badge } from "@/components/ui/badge"
  import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

  interface Appointment {
    id: string
    appointmentDate?: string
    appointmentTime?: string
    patient?: { name?: string; dateOfBirth?: string }
    reason?: string
    status?: string
    location?: string
  }

  export default function HospitalAppointmentsPage() {
    const [viewMode, setViewMode] = useState<"list" | "calendar">("list")
    const [appointments, setAppointments] = useState<Appointment[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
      fetchAppointments()
    }, [])

    const fetchAppointments = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch("/api/appointments", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch appointments")
        const data = await res.json()
        setAppointments(data.appointments || data || [])
      } catch (err: any) {
        console.error("Failed to fetch appointments:", err)
        setError(err?.message || "Unknown error")
      } finally {
        setLoading(false)
      }
    }

    const calculateAge = (dateOfBirth?: string) => {
      if (!dateOfBirth) return "-"
      try {
        const dob = new Date(dateOfBirth)
        const today = new Date()
        let age = today.getFullYear() - dob.getFullYear()
        const m = today.getMonth() - dob.getMonth()
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
        return age
      } catch {
        return "-"
      }
    }

    const statusColors: Record<string, string> = {
      SCHEDULED: "bg-blue-100 text-blue-800",
      COMPLETED: "bg-gray-100 text-gray-800",
      CANCELLED: "bg-red-100 text-red-800",
      RESCHEDULED: "bg-yellow-100 text-yellow-800",
      "in-progress": "bg-green-100 text-green-800",
      scheduled: "bg-blue-100 text-blue-800",
      completed: "bg-gray-100 text-gray-800",
    }

    if (loading) {
      return (
        <div className="flex h-screen bg-background">
          <HospitalSidebar />
          <main className="flex-1 flex items-center justify-center">Loading appointments...</main>
        </div>
      )
    }

    return (
      <div className="flex h-screen bg-background">
        <HospitalSidebar />
        <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-foreground">Appointments Management</h1>
              <div className="flex gap-2">
                <Button variant={viewMode === "list" ? "default" : "outline"} onClick={() => setViewMode("list")} className="text-base">
                  List View
                </Button>
                <Button variant={viewMode === "calendar" ? "default" : "outline"} onClick={() => setViewMode("calendar")} className="text-base">
                  Calendar
                </Button>
              </div>
            </div>

            {error && <div className="text-red-600">{error}</div>}

            {viewMode === "list" ? (
              <Card className="p-6">
                <div className="space-y-3">
                  {appointments.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">No appointments found</div>
                  ) : (
                    appointments.map((apt) => (
                      <div key={apt.id} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground text-lg">{apt.patient?.name ?? "Unknown Patient"}</p>
                          <p className="text-sm text-muted-foreground">Age: {calculateAge(apt.patient?.dateOfBirth)}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm text-muted-foreground">{apt.appointmentDate ? new Date(apt.appointmentDate).toLocaleDateString() : ""} {apt.appointmentTime ? `at ${apt.appointmentTime}` : ""}</span>
                            {apt.location && <span className="text-sm text-muted-foreground">Location: {apt.location}</span>}
                            {apt.reason && <span className="text-sm text-muted-foreground">Reason: {apt.reason}</span>}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Badge className={`text-xs ${statusColors[apt.status || "scheduled"] || "bg-gray-100 text-gray-800"}`}>{apt.status ? (apt.status === "in-progress" ? "In Progress" : apt.status) : "Scheduled"}</Badge>
                          <Button variant="outline" size="sm" className="text-xs bg-transparent">
                            Details
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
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
