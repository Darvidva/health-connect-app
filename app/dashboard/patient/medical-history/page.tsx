"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

interface MedicalRecord {
  id: string
  recordType: string
  title: string
  description?: string
  resultValue?: string
  recordDate: string
  createdAt: string
}

export default function MedicalHistoryPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMedicalRecords()
  }, [])

  const fetchMedicalRecords = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/medical-records", { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch medical records")
      const data = await response.json()
      setRecords(data.records || [])
    } catch (error) {
      console.error("Failed to fetch medical records:", error)
    } finally {
      setLoading(false)
    }
  }

  const recordTypeColors: { [key: string]: string } = {
    diagnosis: "bg-red-100 text-red-800",
    lab_result: "bg-blue-100 text-blue-800",
    treatment: "bg-green-100 text-green-800",
    vaccination: "bg-purple-100 text-purple-800",
    surgery: "bg-orange-100 text-orange-800",
    default: "bg-gray-100 text-gray-800",
  }

  const getColorForType = (type: string) => recordTypeColors[type.toLowerCase()] || recordTypeColors.default

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <PatientSidebar />
        <main className="flex-1 flex items-center justify-center">Loading medical records...</main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <PatientSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <Link href="/dashboard/patient">
              <Button variant="ghost" className="mb-4">
                ← Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Medical History</h1>
            <p className="text-muted-foreground">View your past diagnoses, tests, and treatments</p>
          </div>

          <div className="space-y-4">
            {records.length === 0 ? (
              <Card className="p-6 text-center text-muted-foreground">No medical records found</Card>
            ) : (
              records.map((record) => (
                <Card key={record.id} className="p-6 hover:border-primary/50 transition-colors space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">{record.title}</h3>
                        <Badge className={getColorForType(record.recordType)}>
                          {record.recordType.charAt(0).toUpperCase() + record.recordType.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(record.recordDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  {record.description && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Details</p>
                      <p className="text-foreground">{record.description}</p>
                    </div>
                  )}

                  {record.resultValue && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Result</p>
                      <p className="font-medium text-foreground">{record.resultValue}</p>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
