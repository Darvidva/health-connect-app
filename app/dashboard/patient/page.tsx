"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments"
import { HealthSummary } from "@/components/dashboard/health-summary"
import { PrescriptionsList } from "@/components/dashboard/prescriptions-list"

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
    <div className="flex h-screen bg-background">
      <PatientSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Welcome Header */}
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, {user?.name}</h1>
            <p className="text-muted-foreground">Here's your health overview</p>
          </div>

          {/* Health Summary Cards */}
          <HealthSummary />

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Appointments */}
              <UpcomingAppointments />

              {/* Recent Prescriptions */}
              <PrescriptionsList />
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Your Health Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Blood Type</span>
                    <span className="font-semibold text-foreground">O+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Last Visit</span>
                    <span className="font-semibold text-foreground">5 days ago</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Active Prescriptions</span>
                    <span className="font-semibold text-foreground">3</span>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6 space-y-3">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <Link href="/dashboard/patient/book-appointment">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Book Appointment
                  </Button>
                </Link>
                <Link href="/dashboard/patient/medical-history">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    View Medical History
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Message Doctor
                  </Button>
                </Link>
                <Link href="/dashboard/patient/medication-tracker">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Medication Tracker
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
