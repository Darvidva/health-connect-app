"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function PatientStatusChart() {
  const data = [
    {
      week: "Week 1",
      stable: 28,
      monitor: 12,
      alert: 2,
    },
    {
      week: "Week 2",
      stable: 30,
      monitor: 10,
      alert: 1,
    },
    {
      week: "Week 3",
      stable: 32,
      monitor: 8,
      alert: 2,
    },
    {
      week: "Week 4",
      stable: 35,
      monitor: 6,
      alert: 1,
    },
    {
      week: "Week 5",
      stable: 33,
      monitor: 9,
      alert: 3,
    },
    {
      week: "Week 6",
      stable: 36,
      monitor: 7,
      alert: 2,
    },
  ]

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
