"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Patient {
  id: string
  user: { name: string; email: string }
  phone?: string
  dateOfBirth?: string
  bloodType?: string
  medicalConditions?: string
  createdAt: Date
}

export function PatientsTable() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/patients", { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch patients")
      const data = await response.json()
      setPatients(data.patients || [])
    } catch (error) {
      console.error("[v0] Failed to fetch patients:", error)
    } finally {
      setLoading(false)
    }
  }

  const calculateAge = (dateOfBirth?: string) => {
    if (!dateOfBirth) return "N/A"
    const birthDate = new Date(dateOfBirth)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  const getLastVisit = (createdAt: Date) => {
    const date = new Date(createdAt)
    const today = new Date()
    const diffMs = today.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return `${Math.floor(diffDays / 30)} months ago`
  }

  if (loading) {
    return <Card className="p-6"><div className="text-center py-4">Loading patients...</div></Card>
  }

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Patients</h3>
        <Link href="/dashboard/hospital/patients">
          <Button variant="outline" className="text-base bg-transparent">
            View All
          </Button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Phone</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Condition</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.slice(0, 5).map((patient) => (
              <tr key={patient.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                <td className="py-3 px-4 text-foreground">{patient.user.name}</td>
                <td className="py-3 px-4 text-foreground">{calculateAge(patient.dateOfBirth)}</td>
                <td className="py-3 px-4 text-muted-foreground">{patient.phone || "N/A"}</td>
                <td className="py-3 px-4 text-muted-foreground text-sm">{patient.medicalConditions || "N/A"}</td>
                <td className="py-3 px-4">
                  <Link href={`/dashboard/hospital/patients/${patient.id}`}>
                    <Button variant="outline" size="sm" className="text-xs bg-transparent">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
