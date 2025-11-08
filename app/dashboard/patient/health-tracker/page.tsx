"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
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
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchHealthRecords()
  }, [])

  const fetchHealthRecords = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/health-tracker?patientId=current")
      const data = await response.json()
      setRecords(data.records || [])
    } catch (error) {
      console.error("[v0] Failed to fetch health records:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (data: HealthData) => {
    try {
      setSubmitting(true)
      const response = await fetch("/api/health-tracker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: "current",
          ...data,
        }),
      })

      if (response.ok) {
        const newRecord = await response.json()
        setRecords((prev) => [newRecord.record, ...prev])
      }
    } catch (error) {
      console.error("[v0] Failed to submit health record:", error)
    } finally {
      setSubmitting(false)
    }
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

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-1">
              <HealthTrackerForm onSubmit={handleSubmit} isLoading={submitting} />
            </div>

            {/* Chart */}
            <div className="lg:col-span-2">
              {loading ? (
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
