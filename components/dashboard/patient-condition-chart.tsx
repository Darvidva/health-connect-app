"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts"

export function PatientConditionChart() {
  const data = [
    { name: "Diabetes", value: 10, fill: "#ef4444" },
    { name: "Hypertension", value: 6, fill: "#f97316" },
    { name: "Asthma", value: 4, fill: "#eab308" },
    { name: "Arthritis", value: 5, fill: "#06b6d4" },
    { name: "COPD", value: 3, fill: "#8b5cf6" },
    { name: "Other", value: 4, fill: "#6b7280" },
  ]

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
