"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { PatientHealthTrackerChart } from "@/components/dashboard/patient-health-tracker-chart"
import { AppointmentsAndReminders } from "@/components/dashboard/appointments-and-reminders"

export default function PatientDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "PATIENT") {
      router.push("/auth/login")
      return
    }

    setUser(parsedUser)
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <PatientSidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-auto md:pl-0 pt-16 md:pt-0">
        <div className="p-4 sm:p-6 space-y-6">
          {/* Welcome Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome back, {user?.name}</h1>
            <p className="text-muted-foreground text-sm sm:text-base">Here's your health overview</p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Left Side - Health Tracker Chart */}
            <div className="overflow-x-auto">
              <PatientHealthTrackerChart />
            </div>

            {/* Right Side - Appointments & Reminders */}
            <div>
              <AppointmentsAndReminders />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
