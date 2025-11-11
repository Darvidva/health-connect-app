"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { HealthTrackerChart } from "@/components/dashboard/health-tracker-chart"
import { HealthTrackerForm, type HealthData } from "@/components/dashboard/health-tracker-form"
import { HealthRecordsTable } from "@/components/dashboard/health-records-table"
import { ArrowLeft } from "lucide-react"
import { useParams } from "next/navigation"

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

export default function PatientHealthTrackerPage() {
  const params = useParams()
  const patientId = params.id as string
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [patientName, setPatientName] = useState("")

  useEffect(() => {
    fetchHealthRecords()
  }, [patientId])

  const fetchHealthRecords = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/health-tracker?patientId=${patientId}`)
      const data = await response.json()
      setRecords(data.records || [])
      setPatientName("Patient")
    } catch (error) {
      console.error("[v0] Failed to fetch health records:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddReading = async (data: HealthData) => {
    try {
      setSubmitting(true)
      const response = await fetch("/api/health-tracker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          ...data,
        }),
      })

      if (response.ok) {
        const newRecord = await response.json()
        setRecords((prev) => [newRecord.record, ...prev])
      }
    } catch (error) {
      console.error("[v0] Failed to add health record:", error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        <div className="p-4 sm:p-6 space-y-6">
          <div>
            <Link href={`/dashboard/hospital/patients/${patientId}`}>
              <Button variant="ghost" className="mb-4 -ml-2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Patient Details
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">{patientName} - Health Tracker</h1>
            <p className="text-muted-foreground">View and add patient health metrics</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Add Reading Form */}
            <div className="lg:col-span-1">
              <HealthTrackerForm onSubmit={handleAddReading} isLoading={submitting} />
            </div>

            {/* Chart */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="flex items-center justify-center h-96">Loading health records...</div>
              ) : records.length === 0 ? (
                <Card className="p-6 text-center">
                  <p className="text-muted-foreground">No health records available for this patient</p>
                </Card>
              ) : (
                <HealthTrackerChart records={records} />
              )}
            </div>
          </div>

          {/* Health Records Table */}
          {!loading && <HealthRecordsTable records={records} />}
        </div>
      </main>
    </div>
  )
}
