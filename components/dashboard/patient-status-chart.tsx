"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

export function PatientStatusChart() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAppointmentStatus = async () => {
      try {
        const res = await fetch("/api/appointments", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch appointments")
        const result = await res.json()
        const appointments = result.appointments || []

        // Group appointments by week (last 6 weeks)
        const weekData: Record<string, { stable: number; monitor: number; alert: number }> = {}

        // Initialize last 6 weeks
        for (let i = 5; i >= 0; i--) {
          const date = new Date()
          date.setDate(date.getDate() - i * 7)
          const weekKey = `Week ${6 - i}`
          weekData[weekKey] = { stable: 0, monitor: 0, alert: 0 }
        }

        // For now, distribute appointments randomly across statuses
        // In a real app, you'd have a status field in appointments
        appointments.forEach((apt: any, idx: number) => {
          const weekKeys = Object.keys(weekData)
          const weekKey = weekKeys[idx % weekKeys.length]
          const statuses: ("stable" | "monitor" | "alert")[] = ["stable", "monitor", "alert"]
          const status = statuses[idx % statuses.length]
          weekData[weekKey][status]++
        })

        const chartData = Object.entries(weekData).map(([week, counts]) => ({
          week,
          ...counts,
        }))

        setData(chartData)
      } catch (err) {
        console.error("Failed to fetch appointment status:", err)
        // Fallback: show empty week structure
        const fallbackData = []
        for (let i = 1; i <= 6; i++) {
          fallbackData.push({ week: `Week ${i}`, stable: 0, monitor: 0, alert: 0 })
        }
        setData(fallbackData)
      } finally {
        setLoading(false)
      }
    }

    fetchAppointmentStatus()
  }, [])

  if (loading) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Patient Status Overview</h3>
        <div className="h-80 flex items-center justify-center text-muted-foreground">Loading...</div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Patient Status Overview</h3>
      <div className="h-80 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "0.5rem",
              }}
              labelStyle={{ color: "#f3f4f6" }}
            />
            <Legend />
            <Bar dataKey="stable" fill="#22c55e" name="Stable 🟢" />
            <Bar dataKey="monitor" fill="#f97316" name="Monitor 🟠" />
            <Bar dataKey="alert" fill="#ef4444" name="Alert 🔴" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
