"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function MedicationTrackerPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const medications = [
    {
      id: "1",
      name: "Lisinopril",
      dosage: "10mg",
      time: "8:00 AM",
      taken: true,
      takenAt: "8:05 AM",
    },
    {
      id: "2",
      name: "Metformin",
      dosage: "500mg",
      time: "12:00 PM",
      taken: true,
      takenAt: "12:00 PM",
    },
    {
      id: "3",
      name: "Metformin",
      dosage: "500mg",
      time: "6:00 PM",
      taken: false,
      takenAt: null,
    },
    {
      id: "4",
      name: "Atorvastatin",
      dosage: "20mg",
      time: "9:00 PM",
      taken: false,
      takenAt: null,
    },
  ]

  const todayMeds = medications.filter((med) => med.time)

  const handleMarkTaken = (id: string) => {
    console.log("Mark medication taken:", id)
  }

  const handleMarkMissed = (id: string) => {
    console.log("Mark medication missed:", id)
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
            <h1 className="text-3xl font-bold text-foreground">Medication Tracker</h1>
            <p className="text-muted-foreground">Track your daily medication schedule</p>
          </div>

          {/* Date Selector */}
          <Card className="p-6">
            <label htmlFor="date" className="block mb-3 font-medium text-foreground">
              Select Date
            </label>
            <input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-input rounded-lg text-base"
            />
          </Card>

          {/* Today's Progress */}
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Today's Progress</h2>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Medications taken</span>
                <span className="font-semibold text-foreground">
                  {todayMeds.filter((m) => m.taken).length} of {todayMeds.length}
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all"
                  style={{
                    width: `${(todayMeds.filter((m) => m.taken).length / todayMeds.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </Card>

          {/* Medication Schedule */}
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Today's Schedule</h2>
            <div className="space-y-3">
              {todayMeds.map((med) => (
                <div
                  key={med.id}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    med.taken ? "border-green-200 bg-green-50" : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground">{med.name}</h3>
                      <p className="text-sm text-muted-foreground">Dosage: {med.dosage}</p>
                    </div>
                    <Badge
                      className={`text-xs ${
                        med.taken ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {med.taken ? `Taken at ${med.takenAt}` : "Not taken"}
                    </Badge>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-semibold text-foreground">Scheduled: {med.time}</span>
                    {!med.taken && (
                      <div className="flex gap-2">
                        <Button onClick={() => handleMarkTaken(med.id)} size="sm" className="text-xs">
                          Mark as Taken
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleMarkMissed(med.id)}
                          size="sm"
                          className="text-xs"
                        >
                          Mark as Missed
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Weekly Summary */}
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Weekly Summary</h2>
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                <div key={day} className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">{day}</p>
                  <div
                    className={`p-3 rounded-lg text-sm font-semibold ${
                      idx < 3 ? "bg-green-100 text-green-800" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {idx < 3 ? "4/4" : "-"}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
