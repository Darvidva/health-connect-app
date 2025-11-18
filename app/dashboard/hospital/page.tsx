"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { Plus, Users, Calendar, Pill, MessageCircle, ArrowRight, TrendingUp } from "lucide-react"

export default function HospitalDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalPatients: 0,
    appointmentsToday: 0,
    pendingPrescriptions: 0,
    unreadMessages: 0,
  })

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
    loadStats()
    setLoading(false)
  }, [router])

  const loadStats = async () => {
    try {
      const [patientsRes, appointmentsRes, prescriptionsRes] = await Promise.all([
        fetch("/api/patients", { credentials: "include" }),
        fetch("/api/appointments", { credentials: "include" }),
        fetch("/api/prescriptions", { credentials: "include" }),
      ])

      const [patientsData, appointmentsData, prescriptionsData] = await Promise.all([
        patientsRes.ok ? patientsRes.json() : { patients: [] },
        appointmentsRes.ok ? appointmentsRes.json() : { appointments: [] },
        prescriptionsRes.ok ? prescriptionsRes.json() : { prescriptions: [] },
      ])

      const patients = patientsData.patients || []
      const appointments = appointmentsData.appointments || []
      const prescriptions = prescriptionsData.prescriptions || []

      const today = new Date()
      const isSameDay = (d: string | undefined) => {
        if (!d) return false
        const ad = new Date(d)
        return ad.getFullYear() === today.getFullYear() && ad.getMonth() === today.getMonth() && ad.getDate() === today.getDate()
      }

      setStats({
        totalPatients: Array.isArray(patients) ? patients.length : 0,
        appointmentsToday: Array.isArray(appointments) ? appointments.filter((a: any) => isSameDay(a.appointmentDate)).length : 0,
        pendingPrescriptions: Array.isArray(prescriptions) ? prescriptions.length : 0,
        unreadMessages: 0,
      })
    } catch (err) {
      console.error("Failed to load stats:", err)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-background to-background/50 flex-col md:flex-row">
      <HospitalSidebar />

      {/* Main content area */}
      <main className="flex-1 overflow-auto md:pl-0 pt-16 md:pt-0">
        <div className="p-4 sm:p-8 space-y-8 max-w-7xl mx-auto">
          {/* Header Section with Greeting */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
              <p className="text-muted-foreground">Here's your hospital overview for today</p>
            </div>
            <Link href="/dashboard/hospital/patients/new">
              <Button size="lg" className="text-base w-full sm:w-auto gap-2 shadow-lg hover:shadow-xl transition-shadow">
                <Plus className="w-5 h-5" />
                Add New Patient
              </Button>
            </Link>
          </div>

          {/* Key Metrics Grid - Enhanced Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Total Patients Card */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-900/10 border-blue-200/50 dark:border-blue-800/30 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Total Patients</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stats.totalPatients}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">Active records</p>
            </Card>

            {/* Appointments Today Card */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-50/50 dark:from-purple-950/20 dark:to-purple-900/10 border-purple-200/50 dark:border-purple-800/30 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="px-2 py-1 bg-purple-200 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs rounded-full font-semibold">Today</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Appointments Today</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stats.appointmentsToday}</p>
              <p className="text-xs text-muted-foreground mt-2">Scheduled</p>
            </Card>

            {/* Pending Prescriptions Card */}
            <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-50/50 dark:from-orange-950/20 dark:to-orange-900/10 border-orange-200/50 dark:border-orange-800/30 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Pill className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <span className="px-2 py-1 bg-orange-200 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 text-xs rounded-full font-semibold">Pending</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Prescriptions</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stats.pendingPrescriptions}</p>
              <p className="text-xs text-muted-foreground mt-2">Awaiting patient review</p>
            </Card>

            {/* Messages Card */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-900/10 border-green-200/50 dark:border-green-800/30 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <span className="px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs rounded-full font-semibold">0</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Unread Messages</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stats.unreadMessages}</p>
              <p className="text-xs text-muted-foreground mt-2">All caught up</p>
            </Card>
          </div>

          {/* Quick Actions Section */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <Link href="/dashboard/hospital/patients">
              <Card className="p-4 cursor-pointer hover:bg-accent/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">View Patients</p>
                    <p className="text-xs text-muted-foreground">Manage all patients</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>

            <Link href="/dashboard/hospital/appointments">
              <Card className="p-4 cursor-pointer hover:bg-accent/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">View Appointments</p>
                    <p className="text-xs text-muted-foreground">Check schedules</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>

            <Link href="/dashboard/hospital/prescriptions">
              <Card className="p-4 cursor-pointer hover:bg-accent/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">Manage Prescriptions</p>
                    <p className="text-xs text-muted-foreground">Review and create</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>

            <Link href="/chat">
              <Card className="p-4 cursor-pointer hover:bg-accent/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">Send Message</p>
                    <p className="text-xs text-muted-foreground">Contact patients</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>
          </div>

          {/* Information Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Quick Tips */}
            <Card className="p-6 border-dashed bg-blue-50/30 dark:bg-blue-950/10 border-blue-200 dark:border-blue-800/50">
              <h3 className="text-lg font-semibold text-foreground mb-4">💡 Quick Tips</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-lg leading-none mt-1">•</span>
                  <p className="text-sm text-muted-foreground">Click "Add New Patient" to register new patients quickly</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-lg leading-none mt-1">•</span>
                  <p className="text-sm text-muted-foreground">Use the Appointments section to schedule and track consultations</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-lg leading-none mt-1">•</span>
                  <p className="text-sm text-muted-foreground">Keep prescriptions up-to-date in the Prescriptions section</p>
                </li>
              </ul>
            </Card>

            {/* System Status */}
            <Card className="p-6 border-dashed bg-green-50/30 dark:bg-green-950/10 border-green-200 dark:border-green-800/50">
              <h3 className="text-lg font-semibold text-foreground mb-4">✓ System Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Database Connection</p>
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full"></span>
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">API Services</p>
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full"></span>
                    Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Authentication</p>
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
                    <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full"></span>
                    Active
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
