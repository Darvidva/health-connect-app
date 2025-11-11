"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { AlertCircle, Clock, CheckCircle2 } from "lucide-react"

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const patients = [
    { id: "1", name: "Sarah Johnson", email: "sarah@email.com", age: 62, condition: "Diabetes", status: "stable", lastUpdate: "2 hours ago" },
    { id: "2", name: "Michael Chen", email: "michael@email.com", age: 58, condition: "Hypertension", status: "monitor", lastUpdate: "30 minutes ago" },
    { id: "3", name: "Eleanor Davis", email: "eleanor@email.com", age: 75, condition: "COPD", status: "alert", lastUpdate: "15 minutes ago" },
    { id: "4", name: "Robert Martinez", email: "robert@email.com", age: 70, condition: "Arthritis", status: "stable", lastUpdate: "1 hour ago" },
    { id: "5", name: "Patricia Williams", email: "patricia@email.com", age: 73, condition: "Asthma", status: "monitor", lastUpdate: "45 minutes ago" },
  ]

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "stable":
        return (
          <Badge className="bg-green-100 text-green-800 flex items-center gap-2 w-fit">
            🟢 Stable
          </Badge>
        )
      case "monitor":
        return (
          <Badge className="bg-orange-100 text-orange-800 flex items-center gap-2 w-fit">
            🟠 Monitor
          </Badge>
        )
      case "alert":
        return (
          <Badge className="bg-red-100 text-red-800 flex items-center gap-2 w-fit">
            🔴 Alert
          </Badge>
        )
      default:
        return null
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
                  {filtered.map((patient) => (
                    <tr key={patient.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                      <td className="py-4 px-4 text-foreground font-medium">{patient.name}</td>
                      <td className="py-4 px-4 text-foreground">{patient.age}</td>
                      <td className="py-4 px-4 text-muted-foreground">{patient.condition}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">{getStatusBadge(patient.status)}</div>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{patient.lastUpdate}</td>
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
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
