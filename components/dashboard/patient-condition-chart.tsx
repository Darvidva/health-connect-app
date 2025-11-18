"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

const CONDITION_COLORS: Record<string, string> = {
  "Diabetes": "#ef4444",
  "Hypertension": "#f97316",
  "Asthma": "#eab308",
  "Arthritis": "#06b6d4",
  "COPD": "#8b5cf6",
  "Heart Disease": "#ec4899",
  "Other": "#6b7280",
}

export function PatientConditionChart() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchConditions = async () => {
      try {
        const res = await fetch("/api/patients", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch patients")
        const result = await res.json()
        const patients = result.patients || []

        // Aggregate conditions
        const conditionMap: Record<string, number> = {}
        patients.forEach((p: any) => {
          const condition = p.medicalConditions || "Other"
          conditionMap[condition] = (conditionMap[condition] || 0) + 1
        })

        // Convert to chart data format
        const chartData = Object.entries(conditionMap).map(([name, value]) => ({
          name,
          value,
          fill: CONDITION_COLORS[name] || "#6b7280",
        }))

        setData(chartData)
      } catch (err) {
        console.error("Failed to fetch conditions:", err)
        setData([])
      } finally {
        setLoading(false)
      }
    }

    fetchConditions()
  }, [])

  if (loading) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Patient Condition Distribution</h3>
        <div className="h-80 flex items-center justify-center text-muted-foreground">Loading...</div>
      </Card>
    )
  }

  if (data.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Patient Condition Distribution</h3>
        <div className="h-80 flex items-center justify-center text-muted-foreground">No patient data available</div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Patient Condition Distribution</h3>
      <div className="h-80 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value} patients`} />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
