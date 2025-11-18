"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"

interface PatientStatus {
  id: string
  name: string
  age: number
  condition: string
  status: "stable" | "monitor" | "alert"
  lastUpdate: string
}

export function PatientStatusTable() {
  const [patients, setPatients] = useState<PatientStatus[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await fetch("/api/patients", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch patients")
        const result = await res.json()
        const patientList = (result.patients || []).slice(0, 6) // Show top 6

        const statusPatients = patientList.map((patient: any, idx: number) => {
          // Calculate age from dateOfBirth
          const age = patient.dateOfBirth
            ? Math.floor(
                (new Date().getTime() - new Date(patient.dateOfBirth).getTime()) /
                  (1000 * 60 * 60 * 24 * 365.25)
              )
            : 0

          // Format last update as relative time
          const lastUpdate = patient.updatedAt ? formatRelativeTime(patient.updatedAt) : "N/A"

          // Distribute statuses across patients for demo (stable, monitor, alert)
          const statuses = ["stable", "monitor", "alert"]
          const status = statuses[idx % statuses.length] as "stable" | "monitor" | "alert"

          return {
            id: patient.id,
            name: patient.userId ? `Patient ${patient.id.substring(0, 6)}` : "Unknown",
            age,
            condition: (patient.medicalConditions || ["Other"])[0] || "Other",
            status,
            lastUpdate,
          }
        })

        setPatients(statusPatients)
      } catch (err) {
        console.error("Failed to fetch patients:", err)
        setPatients([]) // Show empty on error
      } finally {
        setLoading(false)
      }
    }

    fetchPatients()
  }, [])

  const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`
    return date.toLocaleDateString()
  }

  const getStatusBadge = (status: "stable" | "monitor" | "alert") => {
    const variants: Record<"stable" | "monitor" | "alert", any> = {
      stable: "bg-green-100 text-green-800",
      monitor: "bg-orange-100 text-orange-800",
      alert: "bg-red-100 text-red-800",
    }
    const emojis = {
      stable: "🟢",
      monitor: "🟠",
      alert: "🔴",
    }
    return (
      <Badge className={`${variants[status]} flex items-center gap-2`}>
        {emojis[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-foreground">Patient Status Overview</h3>
          <Link href="/dashboard/hospital/patients">
            <Button variant="outline" size="sm" className="text-xs bg-transparent">
              View All Patients
            </Button>
          </Link>
        </div>
        <div className="text-center text-muted-foreground py-4">Loading...</div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-foreground">Patient Status Overview</h3>
        <Link href="/dashboard/hospital/patients">
          <Button variant="outline" size="sm" className="text-xs bg-transparent">
            View All Patients
          </Button>
        </Link>
      </div>

      {patients.length === 0 ? (
        <div className="text-center text-muted-foreground py-4">No patient data available</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Condition</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Last Update</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-b border-border hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-4 px-4 text-foreground font-medium">{patient.name}</td>
                  <td className="py-4 px-4 text-foreground">{patient.age}</td>
                  <td className="py-4 px-4 text-muted-foreground">{patient.condition}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">{getStatusBadge(patient.status)}</div>
                  </td>
                  <td className="py-4 px-4 text-sm text-muted-foreground">{patient.lastUpdate}</td>
                  <td className="py-4 px-4">
                    <Link href={`/dashboard/hospital/patients/${patient.id}/health-tracker`}>
                      <Button variant="outline" size="sm" className="text-xs bg-transparent">
                        View Record
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
