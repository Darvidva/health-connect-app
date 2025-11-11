"use client"

import { Card } from "@/components/ui/card"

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

interface HealthRecordsTableProps {
  records: HealthRecord[]
}

export function HealthRecordsTable({ records }: HealthRecordsTableProps) {
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch {
      return dateString
    }
  }

  const formatValue = (value: number | null) => {
    return value !== null ? value : "—"
  }

  return (
    <Card className="p-6 mt-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Health Records History</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Date & Time</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Blood Pressure</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Blood Sugar</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Heart Rate</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Weight</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 px-4 text-center text-muted-foreground">
                  No health records available
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-border hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-4 px-4 text-foreground text-sm font-medium">
                    {formatDate(record.date)}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    {record.bloodPressureSystolic && record.bloodPressureDiastolic
                      ? `${record.bloodPressureSystolic}/${record.bloodPressureDiastolic}`
                      : "—"}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    {formatValue(record.bloodSugar)}
                    {record.bloodSugar ? " mg/dL" : ""}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    {formatValue(record.heartRate)}
                    {record.heartRate ? " bpm" : ""}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    {formatValue(record.weight)}
                    {record.weight ? " lbs" : ""}
                  </td>
                  <td className="py-4 px-4 text-sm text-muted-foreground max-w-xs truncate">
                    {record.notes || "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
