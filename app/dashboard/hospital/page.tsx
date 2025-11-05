"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { RecentAppointments } from "@/components/dashboard/recent-appointments"
import { PatientsTable } from "@/components/dashboard/patients-table"

export default function HospitalDashboard() {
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
    if (parsedUser.role !== "DOCTOR") {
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
      <HospitalSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Hospital Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user?.name}</p>
            </div>
            <Link href="/dashboard/hospital/patients/new">
              <Button size="lg" className="text-base">
                Add New Patient
              </Button>
            </Link>
          </div>

          {/* Stats Overview */}
          <StatsOverview />

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Appointments */}
            <div className="lg:col-span-2">
              <RecentAppointments />
            </div>

            {/* Quick Actions */}
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/dashboard/hospital/patients">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    View All Patients
                  </Button>
                </Link>
                <Link href="/dashboard/hospital/appointments">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Manage Appointments
                  </Button>
                </Link>
                <Link href="/dashboard/hospital/prescriptions">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Send Prescriptions
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button variant="outline" className="w-full justify-start text-base py-2 bg-transparent">
                    Patient Messages
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Recent Patients */}
          <PatientsTable />
        </div>
      </main>
    </div>
  )
}
