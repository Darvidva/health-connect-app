"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

interface MedicationLog {
  id: string
  prescriptionId: string
  prescription: { medicationName: string; dosage: string; frequency: string }
  takenAt: string
  takenStatus: boolean
  notes?: string
}

export default function MedicationTrackerPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [logs, setLogs] = useState<MedicationLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMedicationLogs()
  }, [selectedDate])

  const fetchMedicationLogs = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/medication-logs?date=${selectedDate}`, { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch medication logs")
      const data = await response.json()
      setLogs(data.logs || [])
    } catch (error) {
      console.error("Failed to fetch medication logs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkTaken = async (id: string) => {
    try {
      const log = logs.find((l) => l.id === id)
      if (!log) return

      const response = await fetch(`/api/medication-logs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ takenStatus: true }),
      })
      if (!response.ok) throw new Error("Failed to update medication")

      setLogs(logs.map((l) => (l.id === id ? { ...l, takenStatus: true } : l)))
    } catch (error) {
      console.error("Error marking medication taken:", error)
    }
  }

  const todayLogs = logs.filter((log) => log.takenStatus)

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

          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Today's Progress</h2>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Medications taken</span>
                <span className="font-semibold text-foreground">
                  {todayLogs.length} of {logs.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${logs.length > 0 ? (todayLogs.length / logs.length) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </Card>

          {loading ? (
            <Card className="p-6 text-center">Loading medications...</Card>
          ) : logs.length === 0 ? (
            <Card className="p-6 text-center text-muted-foreground">No medications scheduled for this date</Card>
          ) : (
            <div className="space-y-4">
              {logs.map((log) => (
                <Card key={log.id} className={`p-4 ${log.takenStatus ? "bg-green-50" : "bg-white"}`}>
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{log.prescription?.medicationName}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.prescription?.dosage} - {log.prescription?.frequency}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Time: {new Date(log.takenAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={log.takenStatus ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                        {log.takenStatus ? "Taken" : "Pending"}
                      </Badge>
                      {!log.takenStatus && (
                        <Button size="sm" onClick={() => handleMarkTaken(log.id)} className="text-xs">
                          Mark Taken
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
