"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { HealthTrackerForm, type HealthData } from "@/components/dashboard/health-tracker-form"
import { HealthTrackerChart } from "@/components/dashboard/health-tracker-chart"
import { ArrowLeft } from "lucide-react"

interface HealthRecord {
  id: string
  date: string
  bloodPressureSystolic: number | null
  bloodPressureDiastolic: number | null
  bloodSugar: number | null
  heartRate: number | null
  weight: number | null
  notes?: string
}

export default function HealthTrackerPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [patientId, setPatientId] = useState<string | null>(null)
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [loadingUser, setLoadingUser] = useState(true)
  const [loadingRecords, setLoadingRecords] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    const parsed = JSON.parse(userData)
    if (parsed.role !== "PATIENT") {
      router.push("/auth/login")
      return
    }
    setUser(parsed)
    setLoadingUser(false)
  }, [router])

  useEffect(() => {
    if (loadingUser || !user) return
    let cancelled = false

    const loadPatientAndRecords = async () => {
      setError(null)
      setLoadingRecords(true)

      try {
        const patientRes = await fetch("/api/patients", { credentials: "include" })
        if (patientRes.status === 401) {
          router.push("/auth/login")
          return
        }

        if (!patientRes.ok) throw new Error("Unable to load patient profile")

        const patientJson = await patientRes.json()
        const profile = patientJson?.patients?.find((p: any) => p.user?.id === user.id)
        if (!profile) {
          if (!cancelled) setError("We couldn't find your patient profile.")
          return
        }

        if (!cancelled) setPatientId(profile.id)

        const recordsRes = await fetch(`/api/health-tracker?patientId=${profile.id}`, { credentials: "include" })
        if (recordsRes.status === 401) {
          router.push("/auth/login")
          return
        }
        if (!recordsRes.ok) throw new Error("Unable to load health records")

        const { records: fetchedRecords } = await recordsRes.json()
        if (!cancelled) setRecords(fetchedRecords || [])
      } catch (err) {
        console.error("[HealthTracker] fetch error:", err)
        if (!cancelled) setError("We couldn't load your health tracker data. Please try again.")
      } finally {
        if (!cancelled) setLoadingRecords(false)
      }
    }

    loadPatientAndRecords()

    return () => {
      cancelled = true
    }
  }, [loadingUser, router, user])

  const handleSubmit = async (data: HealthData) => {
    if (!patientId) return
    try {
      setSubmitting(true)
      const response = await fetch("/api/health-tracker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          patientId,
          ...data,
        }),
      })

      if (response.ok) {
        const newRecord = await response.json()
        setRecords((prev) => [newRecord.record, ...prev])
      } else if (response.status === 401) {
        router.push("/auth/login")
      } else {
        throw new Error("Failed to save health record")
      }
    } catch (error) {
      console.error("[HealthTracker] submit error:", error)
      setError("We couldn't save that entry. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingUser) {
    return <div className="flex items-center justify-center min-h-screen bg-background">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <PatientSidebar />

      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        <div className="p-4 sm:p-6 space-y-6">
          <div>
            <Link href="/dashboard/patient">
              <Button variant="ghost" className="mb-4 -ml-2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">My Health Tracker</h1>
            <p className="text-muted-foreground">Track and visualize your daily health metrics</p>
          </div>

          {error && (
            <div className="p-4 bg-amber-50 border border-amber-200 text-sm text-amber-900 rounded-lg">{error}</div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <HealthTrackerForm onSubmit={handleSubmit} isLoading={submitting || !patientId} />
            </div>

            <div className="lg:col-span-2">
              {loadingRecords ? (
                <div className="flex items-center justify-center h-96">Loading health records...</div>
              ) : (
                <HealthTrackerChart records={records} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
