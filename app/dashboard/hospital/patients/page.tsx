"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const patients = [
    { id: "1", name: "Sarah Johnson", email: "sarah@email.com", age: 72, status: "active" },
    { id: "2", name: "Michael Chen", email: "michael@email.com", age: 68, status: "active" },
    { id: "3", name: "Eleanor Davis", email: "eleanor@email.com", age: 75, status: "active" },
    { id: "4", name: "Robert Martinez", email: "robert@email.com", age: 70, status: "follow-up" },
    { id: "5", name: "Patricia Williams", email: "patricia@email.com", age: 73, status: "follow-up" },
  ]

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((patient) => (
                    <tr key={patient.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-foreground font-medium">{patient.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{patient.email}</td>
                      <td className="py-3 px-4 text-foreground">{patient.age}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            patient.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-orange-100 text-orange-800"
                          }`}
                        >
                          {patient.status === "active" ? "Active" : "Follow-up"}
                        </span>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <Link href={`/dashboard/hospital/patients/${patient.id}`}>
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
