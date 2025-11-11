"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { AlertCircle, Clock, CheckCircle2 } from "lucide-react"

export function PatientStatusTable() {
  const patients = [
    {
      id: "1",
      name: "Sarah Johnson",
      age: 62,
      condition: "Diabetes",
      status: "stable",
      lastUpdate: "2 hours ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 58,
      condition: "Hypertension",
      status: "monitor",
      lastUpdate: "30 minutes ago",
    },
    {
      id: "3",
      name: "Eleanor Davis",
      age: 75,
      condition: "COPD",
      status: "alert",
      lastUpdate: "15 minutes ago",
    },
    {
      id: "4",
      name: "Robert Martinez",
      age: 70,
      condition: "Arthritis",
      status: "stable",
      lastUpdate: "1 hour ago",
    },
    {
      id: "5",
      name: "Patricia Williams",
      age: 73,
      condition: "Asthma",
      status: "monitor",
      lastUpdate: "45 minutes ago",
    },
    {
      id: "6",
      name: "James Anderson",
      age: 68,
      condition: "Hypertension",
      status: "stable",
      lastUpdate: "3 hours ago",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "stable":
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case "monitor":
        return <Clock className="w-5 h-5 text-orange-600" />
      case "alert":
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "stable":
        return (
          <Badge className="bg-green-100 text-green-800 flex items-center gap-2">
            🟢 Stable
          </Badge>
        )
      case "monitor":
        return (
          <Badge className="bg-orange-100 text-orange-800 flex items-center gap-2">
            🟠 Monitor
          </Badge>
        )
      case "alert":
        return (
          <Badge className="bg-red-100 text-red-800 flex items-center gap-2">
            🔴 Alert
          </Badge>
        )
      default:
        return null
    }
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
    </Card>
  )
}
