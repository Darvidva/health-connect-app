"use client"

import type { ReactNode } from "react"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Activity, CalendarClock, ClipboardCheck, Pill, Stethoscope } from "lucide-react"

import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Appointment = {
  id: string
  appointmentDate: string
  appointmentTime: string
  reason?: string | null
  status?: string | null
  hospital?: {
    hospitalName?: string | null
    address?: string | null
  } | null
}

type HealthRecord = {
  id: string
  createdAt: string
  bloodPressureSystolic?: number | null
  bloodPressureDiastolic?: number | null
  bloodSugar?: number | null
  heartRate?: number | null
  weight?: number | null
  notes?: string | null
}

type PatientProfile = {
  id: string
  medicalConditions?: string | null
  user?: {
    id: string
    name?: string | null
  }
}

export default function PatientDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loadingUser, setLoadingUser] = useState(true)

  const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [prescriptions, setPrescriptions] = useState<any[]>([])
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([])

  const [loadingData, setLoadingData] = useState(true)
  const [error, setError] = useState<string | null>(null)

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
    setLoadingUser(false)
  }, [router])

  useEffect(() => {
    if (loadingUser) return
    let cancelled = false

    const fetchData = async () => {
      setLoadingData(true)
      setError(null)

      try {
        const patientRes = await fetch("/api/patients")
        if (patientRes.status === 401) {
          router.push("/auth/login")
          return
        }

        if (patientRes.ok) {
          const patientJson = await patientRes.json()
          const profile = patientJson?.patients?.find((p: PatientProfile) => p.user?.id === user?.id) ?? null
          if (!cancelled) {
            setPatientProfile(profile)
          }

          if (profile) {
            const healthRes = await fetch(`/api/health-tracker?patientId=${profile.id}`)
            if (healthRes.status === 401) {
              router.push("/auth/login")
              return
            }
            if (healthRes.ok) {
              const { records } = await healthRes.json()
              if (!cancelled) {
                const sorted = Array.isArray(records)
                  ? [...records].sort(
                      (a: HealthRecord, b: HealthRecord) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                    )
                  : []
                setHealthRecords(sorted)
              }
            } else if (!cancelled) {
              setHealthRecords([])
            }
          } else if (!cancelled) {
            setHealthRecords([])
          }
        }

        const [appointmentsRes, prescriptionsRes] = await Promise.all([fetch("/api/appointments"), fetch("/api/prescriptions")])

        if (appointmentsRes.status === 401 || prescriptionsRes.status === 401) {
          router.push("/auth/login")
          return
        }

        if (appointmentsRes.ok && !cancelled) {
          const json = await appointmentsRes.json()
          const list = Array.isArray(json?.appointments) ? json.appointments : []
          setAppointments(
            [...list].sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime())
          )
        }

        if (prescriptionsRes.ok && !cancelled) {
          const json = await prescriptionsRes.json()
          const presc = Array.isArray(json?.prescriptions) ? json.prescriptions : []
          setPrescriptions(
            [...presc].sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime())
          )
        }
      } catch (err) {
        console.error("[PatientDashboard] fetch error", err)
        if (!cancelled) setError("We couldn't load your latest information. Please refresh.")
      } finally {
        if (!cancelled) setLoadingData(false)
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [loadingUser, router, user?.id])

  const upcomingAppointments = useMemo(
    () => appointments.filter((appt) => new Date(appt.appointmentDate).getTime() >= Date.now()),
    [appointments]
  )
  const nextAppointment = upcomingAppointments[0]

  const latestRecord = healthRecords[0] ?? null
  const recentPrescriptions = prescriptions.slice(0, 4)
  const recentHealthNotes = healthRecords.slice(0, 5)

  if (loadingUser) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row">
      <PatientSidebar />

      <main className="flex-1 overflow-auto pb-10 md:pl-0 pt-16 md:pt-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-emerald-100 text-emerald-700 p-2">
                  <Stethoscope className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Patient overview</p>
                  <h1 className="text-2xl font-semibold text-slate-900">Welcome back, {user?.name}</h1>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                {nextAppointment
                  ? `Next visit: ${formatDate(nextAppointment.appointmentDate)} at ${nextAppointment.appointmentTime}.`
                  : "You have no appointments on the calendar right now."}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="sm" asChild>
                  <Link href="/dashboard/patient/prescriptions">View Prescriptions</Link>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/dashboard/patient/health-tracker">Health Tracker</Link>
                </Button>
              </div>
            </div>
          </Card>

          {error && (
            <Card className="border-amber-200 bg-amber-50">
              <div className="p-4 text-sm text-amber-900">{error}</div>
            </Card>
          )}

          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InsightCard
              title="Blood pressure"
              value={
                latestRecord?.bloodPressureSystolic && latestRecord?.bloodPressureDiastolic
                  ? `${latestRecord.bloodPressureSystolic}/${latestRecord.bloodPressureDiastolic}`
                  : "Not logged"
              }
              description={latestRecord ? `Updated ${formatRelative(latestRecord.createdAt)}` : "Log a reading to see trends"}
              icon={<Activity className="w-4 h-4 text-emerald-600" />}
            />
            <InsightCard
              title="Heart rate"
              value={latestRecord?.heartRate ? `${latestRecord.heartRate} bpm` : "Not logged"}
              description={latestRecord ? `Synced ${formatRelative(latestRecord.createdAt)}` : "No data yet"}
              icon={<ClipboardCheck className="w-4 h-4 text-slate-600" />}
            />
            <InsightCard
              title="Active prescriptions"
              value={prescriptions.length ? `${prescriptions.length} total` : "0"}
              description={recentPrescriptions[0] ? `Latest: ${recentPrescriptions[0].medicationName}` : "No prescriptions yet"}
              icon={<Pill className="w-4 h-4 text-indigo-600" />}
            />
            <InsightCard
              title="Care reminders"
              value={nextAppointment ? "Visit booked" : "None"}
              description={
                nextAppointment
                  ? `${formatDate(nextAppointment.appointmentDate)} • ${nextAppointment.appointmentTime}`
                  : "Schedule your next visit"
              }
              icon={<CalendarClock className="w-4 h-4 text-slate-600" />}
            />
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2 border-slate-200 shadow-sm">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Upcoming appointments</h2>
                <p className="text-sm text-slate-500">Times are shown in your local timezone</p>
              </div>
              {appointments.length === 0 && <EmptyState message="No appointments scheduled yet." />}
              {appointments.map((appt) => (
                <div key={appt.id} className="p-5 border-t border-slate-100 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium text-slate-900">{appt.reason || "Consultation"}</p>
                    <p className="text-sm text-slate-500">
                      {formatDate(appt.appointmentDate)} at {appt.appointmentTime}
                    </p>
                    {appt.hospital?.hospitalName && <p className="text-xs text-slate-500">{appt.hospital.hospitalName}</p>}
                  </div>
                  <Badge variant={appt.status === "COMPLETED" ? "outline" : "secondary"} className="w-fit">
                    {appt.status || "Scheduled"}
                  </Badge>
                </div>
              ))}
            </Card>

            <Card className="border-slate-200 shadow-sm">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Active prescriptions</h2>
                <p className="text-sm text-slate-500">
                  {recentPrescriptions.length ? "Your current medications" : "No active prescriptions"}
                </p>
              </div>
              {recentPrescriptions.length === 0 && <EmptyState message="No prescriptions yet." />}
              {recentPrescriptions.map((presc) => (
                <div key={presc.id} className="p-5 border-t border-slate-100 space-y-1">
                  <p className="font-medium text-slate-900">
                    {presc.medicationName}
                    {presc.dosage && <span className="text-sm text-slate-500"> • {presc.dosage}</span>}
                  </p>
                  <p className="text-sm text-slate-500">
                    {presc.frequency} • {presc.hospital?.hospitalName || "Hospital"}
                  </p>
                  {presc.hospital?.user?.name && (
                    <p className="text-xs text-slate-500">Prescribed by {presc.hospital.user.name}</p>
                  )}
                </div>
              ))}
            </Card>
          </section>

          <Card className="border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">Recent health notes</h2>
              <p className="text-sm text-slate-500">
                {patientProfile?.medicalConditions || "Update your medical history to personalize this space."}
              </p>
            </div>
            {recentHealthNotes.length === 0 && <EmptyState message="No health tracker entries yet." />}
            {recentHealthNotes.map((record) => (
              <div key={record.id} className="p-5 border-t border-slate-100 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-slate-900">{formatDate(record.createdAt)}</p>
                  <p className="text-sm text-slate-500">{record.notes || "Vitals captured"}</p>
                </div>
                <div className="text-sm text-slate-600 flex flex-wrap gap-3">
                  {record.bloodPressureSystolic && record.bloodPressureDiastolic && (
                    <span>BP {record.bloodPressureSystolic}/{record.bloodPressureDiastolic}</span>
                  )}
                  {record.bloodSugar && <span>Glucose {record.bloodSugar} mg/dL</span>}
                  {record.heartRate && <span>HR {record.heartRate} bpm</span>}
                </div>
              </div>
            ))}
          </Card>

          {loadingData && <p className="text-center text-sm text-slate-500">Refreshing your dashboard…</p>}
        </div>
      </main>
    </div>
  )
}

function InsightCard({ title, value, description, icon }: { title: string; value: string; description: string; icon: ReactNode }) {
  return (
    <Card className="p-5 border-slate-200 shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <span className="rounded-full bg-slate-100 p-2">{icon}</span>
      </div>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </Card>
  )
}

function EmptyState({ message }: { message: string }) {
  return <div className="p-5 text-sm text-slate-500">{message}</div>
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })
}

function formatRelative(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const diffMs = Date.now() - date.getTime()
  const diffMinutes = Math.round(diffMs / (1000 * 60))
  if (diffMinutes < 60) return `${diffMinutes} min ago`
  const diffHours = Math.round(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} hr${diffHours > 1 ? "s" : ""} ago`
  const diffDays = Math.round(diffHours / 24)
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`
}
