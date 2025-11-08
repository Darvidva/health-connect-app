"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

export default function PrescriptionsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const prescriptions = [
    {
      id: "1",
      patientName: "Sarah Johnson",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "Ongoing",
      issuedDate: "2024-03-15",
      status: "active",
    },
    {
      id: "2",
      patientName: "Michael Chen",
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "Ongoing",
      issuedDate: "2024-02-20",
      status: "active",
    },
    {
      id: "3",
      patientName: "Eleanor Davis",
      medication: "Atorvastatin",
      dosage: "20mg",
      frequency: "Once daily",
      duration: "30 days",
      issuedDate: "2024-02-15",
      status: "active",
    },
    {
      id: "4",
      patientName: "Robert Martinez",
      medication: "Aspirin",
      dosage: "81mg",
      frequency: "Once daily",
      duration: "As needed",
      issuedDate: "2024-01-10",
      status: "expired",
    },
  ]

  const filtered = prescriptions.filter(
    (p) =>
      p.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.medication.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
            <Link href="/dashboard/hospital/prescriptions/new">
              <Button size="lg" className="text-base">
                Issue New Prescription
              </Button>
            </Link>
          </div>

          <Card className="p-6">
            <Input
              placeholder="Search by patient name or medication..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-2 px-3 text-base mb-6"
            />

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Patient</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Medication</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Dosage</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Frequency</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Issued Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((rx) => (
                    <tr key={rx.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-foreground font-medium">{rx.patientName}</td>
                      <td className="py-3 px-4 text-foreground">{rx.medication}</td>
                      <td className="py-3 px-4 text-foreground">{rx.dosage}</td>
                      <td className="py-3 px-4 text-muted-foreground">{rx.frequency}</td>
                      <td className="py-3 px-4 text-muted-foreground text-sm">
                        {new Date(rx.issuedDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          className={`text-xs ${
                            rx.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {rx.status === "active" ? "Active" : "Expired"}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <Link href={`/dashboard/hospital/prescriptions/${rx.id}`}>
                          <Button variant="outline" size="sm" className="text-xs bg-transparent">
                            View
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          Edit
                        </Button>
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
