"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

interface Prescription {
  id: string
  medicationName: string
  dosage: string
  frequency: string
  duration: string
  issueDate: string
  expiryDate?: string
  instructions?: string
  hospital: {
    hospitalName: string
    user?: { name?: string }
  }
}

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPrescriptions()
  }, [])

  const fetchPrescriptions = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/prescriptions", { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch prescriptions")
      const data = await response.json()
      setPrescriptions(data.prescriptions || [])
    } catch (error) {
      console.error("Failed to fetch prescriptions:", error)
    } finally {
      setLoading(false)
    }
  }

  const isExpired = (expiryDate?: string) => {
    if (!expiryDate) return false
    return new Date(expiryDate) < new Date()
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <PatientSidebar />
        <main className="flex-1 flex items-center justify-center">Loading prescriptions...</main>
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
            <h1 className="text-3xl font-bold text-foreground">My Prescriptions</h1>
            <p className="text-muted-foreground">View your current and past prescriptions</p>
          </div>

          <div className="space-y-4">
            {prescriptions.length === 0 ? (
              <Card className="p-6 text-center text-muted-foreground">No prescriptions found</Card>
            ) : (
              prescriptions.map((p) => (
                <Card key={p.id} className="p-6 hover:border-primary/50 transition-colors space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground">{p.medicationName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {p.hospital?.hospitalName}
                        {p.hospital?.user?.name && ` • Prescribed by ${p.hospital.user.name}`}
                      </p>
                    </div>
                    <Badge className={isExpired(p.expiryDate) ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                      {isExpired(p.expiryDate) ? "Expired" : "Active"}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Dosage</p>
                      <p className="font-medium text-foreground">{p.dosage}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Frequency</p>
                      <p className="font-medium text-foreground">{p.frequency}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium text-foreground">{p.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Issued Date</p>
                      <p className="font-medium text-foreground">{new Date(p.issueDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {p.instructions && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Instructions</p>
                      <p className="text-foreground">{p.instructions}</p>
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
