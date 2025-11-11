"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function PatientHealthTrackerChart() {
  const data = [
    {
      week: "Week 1",
      medicationAdherence: 85,
      wellnessScore: 78,
      vitalsNormal: 88,
    },
    {
      week: "Week 2",
      medicationAdherence: 90,
      wellnessScore: 82,
      vitalsNormal: 85,
    },
    {
      week: "Week 3",
      medicationAdherence: 88,
      wellnessScore: 80,
      vitalsNormal: 92,
    },
    {
      week: "Week 4",
      medicationAdherence: 92,
      wellnessScore: 86,
      vitalsNormal: 95,
    },
    {
      week: "Week 5",
      medicationAdherence: 94,
      wellnessScore: 88,
      vitalsNormal: 93,
    },
    {
      week: "Week 6",
      medicationAdherence: 96,
      wellnessScore: 90,
      vitalsNormal: 97,
    },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Your Health Progress</h3>
      <p className="text-sm text-muted-foreground mb-6">Track your wellness and medication adherence over time</p>
      <div className="h-80 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "0.5rem",
              }}
              labelStyle={{ color: "#f3f4f6" }}
              formatter={(value) => `${value}%`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="medicationAdherence"
              stroke="#22c55e"
              name="Medication Adherence"
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="wellnessScore"
              stroke="#3b82f6"
              name="Wellness Score"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="vitalsNormal"
              stroke="#8b5cf6"
              name="Vitals Normal"
              strokeWidth={2}
              dot={{ fill: "#8b5cf6", r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
