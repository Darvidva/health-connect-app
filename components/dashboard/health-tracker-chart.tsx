"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Activity } from "lucide-react"

interface HealthRecord {
  id: string
  date: string
  bloodPressureSystolic: number | null
  bloodPressureDiastolic: number | null
  bloodSugar: number | null
  heartRate: number | null
  weight: number | null
  notes?: string
}

interface HealthTrackerChartProps {
  records: HealthRecord[]
}

export function HealthTrackerChart({ records }: HealthTrackerChartProps) {
  const [visibleMetrics, setVisibleMetrics] = useState({
    bloodPressure: true,
    bloodSugar: true,
    heartRate: true,
    weight: true,
  })

  const toggleMetric = (metric: keyof typeof visibleMetrics) => {
    setVisibleMetrics((prev) => ({
      ...prev,
      [metric]: !prev[metric],
    }))
  }

  const chartData = useMemo(() => {
    return records
      .map((record) => ({
        date: new Date(record.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        bloodPressure: record.bloodPressureSystolic
          ? `${record.bloodPressureSystolic}/${record.bloodPressureDiastolic}`
          : null,
        bloodPressureValue: record.bloodPressureSystolic || null,
        bloodSugar: record.bloodSugar || null,
        heartRate: record.heartRate || null,
        weight: record.weight || null,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [records])

  const summary = useMemo(() => {
    if (records.length === 0) return null
    const lastRecord = records[records.length - 1]
    return {
      bloodPressure: lastRecord.bloodPressureSystolic
        ? `${lastRecord.bloodPressureSystolic}/${lastRecord.bloodPressureDiastolic}`
        : "N/A",
      bloodSugar: lastRecord.bloodSugar ? `${lastRecord.bloodSugar} mg/dL` : "N/A",
      heartRate: lastRecord.heartRate ? `${lastRecord.heartRate} bpm` : "N/A",
      weight: lastRecord.weight ? `${lastRecord.weight} kg` : "N/A",
    }
  }, [records])

  if (records.length === 0) {
    return (
      <Card className="p-6 text-center">
        <Activity className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50" />
        <p className="text-muted-foreground">No health records yet. Start by logging your first health metrics.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Latest Readings</h3>
        {summary && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Blood Pressure</p>
              <p className="text-lg font-bold text-foreground">{summary.bloodPressure}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Blood Sugar</p>
              <p className="text-lg font-bold text-foreground">{summary.bloodSugar}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Heart Rate</p>
              <p className="text-lg font-bold text-foreground">{summary.heartRate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Weight</p>
              <p className="text-lg font-bold text-foreground">{summary.weight}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Chart */}
      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Health Trends</h3>

        {/* Metric Toggles */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={visibleMetrics.bloodPressure ? "default" : "outline"}
            size="sm"
            onClick={() => toggleMetric("bloodPressure")}
            className="text-xs"
          >
            Blood Pressure
          </Button>
          <Button
            variant={visibleMetrics.bloodSugar ? "default" : "outline"}
            size="sm"
            onClick={() => toggleMetric("bloodSugar")}
            className="text-xs"
          >
            Blood Sugar
          </Button>
          <Button
            variant={visibleMetrics.heartRate ? "default" : "outline"}
            size="sm"
            onClick={() => toggleMetric("heartRate")}
            className="text-xs"
          >
            Heart Rate
          </Button>
          <Button
            variant={visibleMetrics.weight ? "default" : "outline"}
            size="sm"
            onClick={() => toggleMetric("weight")}
            className="text-xs"
          >
            Weight
          </Button>
        </div>

        {/* Recharts Line Chart */}
        <div className="w-full h-80 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--foreground)" }}
              />
              <Legend />
              {visibleMetrics.bloodPressure && (
                <Line
                  type="monotone"
                  dataKey="bloodPressureValue"
                  stroke="var(--chart-1)"
                  name="Blood Pressure Systolic"
                  dot={false}
                  strokeWidth={2}
                />
              )}
              {visibleMetrics.bloodSugar && (
                <Line
                  type="monotone"
                  dataKey="bloodSugar"
                  stroke="var(--chart-2)"
                  name="Blood Sugar"
                  dot={false}
                  strokeWidth={2}
                />
              )}
              {visibleMetrics.heartRate && (
                <Line
                  type="monotone"
                  dataKey="heartRate"
                  stroke="var(--chart-3)"
                  name="Heart Rate"
                  dot={false}
                  strokeWidth={2}
                />
              )}
              {visibleMetrics.weight && (
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="var(--chart-4)"
                  name="Weight"
                  dot={false}
                  strokeWidth={2}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
