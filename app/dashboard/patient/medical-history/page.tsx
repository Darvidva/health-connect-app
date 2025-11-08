"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function MedicalHistoryPage() {
  const medicalRecords = [
    {
      id: "1",
      type: "Diagnosis",
      title: "Hypertension",
      date: "March 15, 2024",
      doctor: "Dr. Smith",
      details: "Blood pressure elevated at 150/90. Started on Lisinopril.",
    },
    {
      id: "2",
      type: "Lab Result",
      title: "Blood Test",
      date: "March 10, 2024",
      doctor: "Dr. Smith",
      details: "Cholesterol levels: Total 220 mg/dL, HDL 45 mg/dL, LDL 155 mg/dL",
    },
    {
      id: "3",
      type: "Treatment",
      title: "Physical Therapy Session",
      date: "March 8, 2024",
      doctor: "PT Johnson",
      details: "Knee rehabilitation therapy - Session 5 of 10. Good progress noted.",
    },
    {
      id: "4",
      type: "Diagnosis",
      title: "Type 2 Diabetes",
      date: "February 20, 2024",
      doctor: "Dr. Smith",
      details: "Fasting glucose 185 mg/dL. Started on Metformin 500mg twice daily.",
    },
    {
      id: "5",
      type: "Lab Result",
      title: "ECG",
      date: "February 15, 2024",
      doctor: "Dr. Johnson",
      details: "Normal sinus rhythm. No acute changes.",
    },
  ]

  const typeColors = {
    Diagnosis: "bg-red-100 text-red-800",
    "Lab Result": "bg-blue-100 text-blue-800",
    Treatment: "bg-green-100 text-green-800",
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
            <h1 className="text-3xl font-bold text-foreground">Medical History</h1>
            <p className="text-muted-foreground">Complete timeline of your medical records</p>
          </div>

          <Card className="p-6">
            <div className="space-y-4">
              {medicalRecords.map((record) => (
                <div
                  key={record.id}
                  className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            typeColors[record.type as keyof typeof typeColors] || "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {record.type}
                        </span>
                        <p className="text-sm text-muted-foreground">{record.date}</p>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{record.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">By {record.doctor}</p>
                    </div>
                  </div>

                  <p className="text-foreground bg-secondary/30 p-3 rounded-lg">{record.details}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
