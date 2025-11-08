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
import { MessageCircle, FileText, Clock, Calendar, Activity } from "lucide-react"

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

          {/* Health Summary Cards */}
          <HealthSummary />

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6 overflow-x-auto">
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
                <Link href="/dashboard/patient/book-appointment" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-base py-2 bg-transparent text-sm sm:text-base"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <Link href="/dashboard/patient/medical-history" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-base py-2 bg-transparent text-sm sm:text-base"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Medical History
                  </Button>
                </Link>
                <Link href="/chat" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-base py-2 bg-transparent text-sm sm:text-base"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message Doctor
                  </Button>
                </Link>
                <Link href="/dashboard/patient/medication-tracker" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-base py-2 bg-transparent text-sm sm:text-base"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Medication Tracker
                  </Button>
                </Link>
                <Link href="/dashboard/patient/health-tracker" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-base py-2 bg-transparent text-sm sm:text-base"
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Health Tracker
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
