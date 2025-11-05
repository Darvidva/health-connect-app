import { Card } from "@/components/ui/card"
import { Calendar, Pill, Clock } from "lucide-react"

export function HealthSummary() {
  const healthMetrics = [
    {
      label: "Upcoming Appointments",
      value: "2",
      icon: Calendar,
      color: "from-blue-100/30 to-blue-50/10",
    },
    {
      label: "Active Prescriptions",
      value: "3",
      icon: Pill,
      color: "from-green-100/30 to-green-50/10",
    },
    {
      label: "Medication Reminders",
      value: "5 Today",
      icon: Clock,
      color: "from-orange-100/30 to-orange-50/10",
    },
  ]

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {healthMetrics.map((metric) => {
        const IconComponent = metric.icon
        return (
          <Card key={metric.label} className={`p-6 bg-gradient-to-br ${metric.color} border border-border/50`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">{metric.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
              </div>
              <IconComponent className="w-8 h-8 text-muted-foreground/60" />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
