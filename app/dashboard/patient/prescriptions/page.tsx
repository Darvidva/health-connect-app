"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function PrescriptionsPage() {
  const prescriptions = [
    {
      id: "1",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "Ongoing",
      startDate: "March 15, 2024",
      issuedBy: "Dr. Smith",
      refillsRemaining: 2,
      notes: "For blood pressure management. Take in the morning with food.",
    },
    {
      id: "2",
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "Ongoing",
      startDate: "February 20, 2024",
      issuedBy: "Dr. Smith",
      refillsRemaining: 1,
      notes: "For diabetes management. Take with meals.",
    },
    {
      id: "3",
      medication: "Atorvastatin",
      dosage: "20mg",
      frequency: "Once daily",
      duration: "Ongoing",
      startDate: "February 15, 2024",
      issuedBy: "Dr. Johnson",
      refillsRemaining: 3,
      notes: "For cholesterol management. Take in the evening.",
    },
    {
      id: "4",
      medication: "Aspirin",
      dosage: "81mg",
      frequency: "Once daily",
      duration: "As needed",
      startDate: "January 10, 2024",
      issuedBy: "Dr. Smith",
      refillsRemaining: 5,
      notes: "For pain relief and cardiovascular health.",
    },
  ]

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
            <p className="text-muted-foreground">Active and past prescriptions</p>
          </div>

          <Card className="p-6">
            <div className="space-y-4">
              {prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground">{rx.medication}</h3>
                      <p className="text-sm text-muted-foreground">
                        Prescribed by {rx.issuedBy} on {rx.startDate}
                      </p>
                    </div>
                    <Badge
                      className={`text-xs ${
                        rx.refillsRemaining > 1 ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {rx.refillsRemaining} refills left
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Dosage</p>
                      <p className="font-medium text-foreground">{rx.dosage}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Frequency</p>
                      <p className="font-medium text-foreground">{rx.frequency}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium text-foreground">{rx.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                    </div>
                  </div>

                  <p className="p-3 rounded-lg bg-secondary/30 text-foreground text-sm">{rx.notes}</p>

                  {rx.refillsRemaining > 0 && (
                    <Button variant="outline" size="sm" className="text-base bg-transparent">
                      Request Refill
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
