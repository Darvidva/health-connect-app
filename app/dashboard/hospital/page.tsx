"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { RecentAppointments } from "@/components/dashboard/recent-appointments"
import { PatientConditionChart } from "@/components/dashboard/patient-condition-chart"
import { PatientStatusChart } from "@/components/dashboard/patient-status-chart"
import { PatientStatusTable } from "@/components/dashboard/patient-status-table"
import { Plus } from "lucide-react"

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
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <HospitalSidebar />

      {/* Main content area */}
      <main className="flex-1 overflow-auto md:pl-0 pt-16 md:pt-0">
        <div className="p-4 sm:p-6 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Hospital Dashboard</h1>
              <p className="text-muted-foreground text-sm sm:text-base">Welcome back, {user?.name}</p>
            </div>
            <Link href="/dashboard/hospital/patients/new">
              <Button size="lg" className="text-base w-full sm:w-auto">
                <Plus className="w-5 h-5 mr-2" />
                Add New Patient
              </Button>
            </Link>
          </div>

          {/* Stats Overview */}
          <StatsOverview />

          {/* Charts Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Patient Condition Distribution Chart */}
            <div className="overflow-x-auto">
              <PatientConditionChart />
            </div>

            {/* Patient Status Overview Chart */}
            <div className="overflow-x-auto">
              <PatientStatusChart />
            </div>
          </div>

          {/* Patient Status Overview Table */}
          <div className="overflow-x-auto">
            <PatientStatusTable />
          </div>
        </div>
      </main>
    </div>
  )
}
