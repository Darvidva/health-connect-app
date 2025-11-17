"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { AlertCircle, Clock, CheckCircle2 } from "lucide-react"

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch("/api/patients", { credentials: "include" })
      if (!res.ok) throw new Error("Failed to fetch patients")
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (err: any) {
      console.error("Failed to fetch patients:", err)
      setError(err?.message || "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  const filtered = patients.filter((p) => {
    const name = p.user?.name || p.name || ""
    const email = p.user?.email || ""
    return (
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const getStatusBadge = (status?: string) => {
    // For now, derive a simple badge from presence of medicalConditions or show N/A
    if (!status) {
      return <Badge className="bg-gray-100 text-gray-800">N/A</Badge>
    }
    switch (status) {
      case "stable":
        return (
          <Badge className="bg-green-100 text-green-800 flex items-center gap-2 w-fit">🟢 Stable</Badge>
        )
      case "monitor":
        return (
          <Badge className="bg-orange-100 text-orange-800 flex items-center gap-2 w-fit">🟠 Monitor</Badge>
        )
      case "alert":
        return (
          <Badge className="bg-red-100 text-red-800 flex items-center gap-2 w-fit">🔴 Alert</Badge>
        )
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }

  const calculateAge = (dateOfBirth?: string) => {
    if (!dateOfBirth) return "-"
    try {
      const dob = new Date(dateOfBirth)
      const today = new Date()
      let age = today.getFullYear() - dob.getFullYear()
      const m = today.getMonth() - dob.getMonth()
      if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
      return age
    } catch {
      return "-"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-foreground">Patient Management</h1>
            <Link href="/dashboard/hospital/patients/new">
              <Button size="lg" className="text-base">
                Add New Patient
              </Button>
            </Link>
          </div>

          <Card className="p-6">
            <Input
              placeholder="Search patients by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-2 px-3 text-base mb-6"
            />

            {error && <div className="text-red-600 mb-4">{error}</div>}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Condition</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Last Update</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        Loading patients...
                      </td>
                    </tr>
                  ) : (
                    filtered.map((patient) => (
                      <tr key={patient.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                        <td className="py-4 px-4 text-foreground font-medium">{patient.user?.name ?? patient.name}</td>
                        <td className="py-4 px-4 text-foreground">{calculateAge(patient.dateOfBirth)}</td>
                        <td className="py-4 px-4 text-muted-foreground">{patient.medicalConditions || "N/A"}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">{getStatusBadge(undefined)}</div>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">{patient.updatedAt ? new Date(patient.updatedAt).toLocaleString() : "-"}</td>
                        <td className="py-4 px-4 flex gap-2">
                          <Link href={`/dashboard/hospital/patients/${patient.id}/health-tracker`}>
                            <Button variant="outline" size="sm" className="text-xs bg-transparent">
                              View Record
                            </Button>
                          </Link>
                          <Link href={`/dashboard/hospital/patients/${patient.id}/edit`}>
                            <Button variant="outline" size="sm" className="text-xs bg-transparent">
                              Edit
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
