"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

interface Prescription {
  id: string
  medicationName: string
  dosage: string
  frequency: string
  duration: string
  issueDate: string
  expiryDate?: string
  patient: {
    id: string
    user?: {
      name?: string
      email?: string
    }
  }
}

export default function PrescriptionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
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

  const filtered = prescriptions.filter(
    (p) =>
      p.patient?.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.medicationName?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const isExpired = (expiryDate?: string) => {
    if (!expiryDate) return false
    return new Date(expiryDate) < new Date()
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <HospitalSidebar />
        <main className="flex-1 flex items-center justify-center">Loading prescriptions...</main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-3 sm:p-6 pt-16 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Prescriptions</h1>
            <Link href="/dashboard/hospital/prescriptions/new" className="w-full sm:w-auto">
              <Button className="text-xs sm:text-base w-full sm:w-auto">Issue New Prescription</Button>
            </Link>
          </div>

          <Card className="p-3 sm:p-4">
            <Input
              placeholder="Search by patient name or medication..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-2 px-3 text-xs sm:text-base"
            />
          </Card>

          <Card className="p-3 sm:p-6">
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No prescriptions found</div>
              ) : (
                filtered.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 sm:p-4 rounded-lg border border-border hover:border-primary/50 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4"
                  >
                    <div className="flex-1 w-full">
                      <p className="font-semibold text-foreground text-base sm:text-lg">
                        {p.patient?.user?.name || "Unknown Patient"}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{p.medicationName}</p>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mt-2 flex-wrap">
                        <span className="text-xs sm:text-sm text-muted-foreground">Dosage: {p.dosage}</span>
                        <span className="text-xs sm:text-sm text-muted-foreground">Frequency: {p.frequency}</span>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          Issued: {new Date(p.issueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge className={`whitespace-nowrap ${isExpired(p.expiryDate) ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
                      {isExpired(p.expiryDate) ? "Expired" : "Active"}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
