import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function RecentAppointments() {
  const appointments = [
    {
      id: "1",
      patientName: "Sarah Johnson",
      time: "10:00 AM",
      reason: "Regular Checkup",
      status: "scheduled",
    },
    {
      id: "2",
      patientName: "Michael Chen",
      time: "10:30 AM",
      reason: "Follow-up",
      status: "scheduled",
    },
    {
      id: "3",
      patientName: "Eleanor Davis",
      time: "11:00 AM",
      reason: "Consultation",
      status: "in-progress",
    },
    {
      id: "4",
      patientName: "Robert Martinez",
      time: "2:00 PM",
      reason: "Treatment Review",
      status: "scheduled",
    },
  ]

  const statusStyles = {
    scheduled: "bg-blue-100 text-blue-800",
    "in-progress": "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Today's Appointments</h3>
      <div className="space-y-3">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex-1">
              <p className="font-medium text-foreground">{apt.patientName}</p>
              <p className="text-sm text-muted-foreground">{apt.reason}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground whitespace-nowrap">{apt.time}</span>
              <Badge className={`text-xs font-medium ${statusStyles[apt.status as keyof typeof statusStyles]}`}>
                {apt.status === "in-progress" ? "In Progress" : "Scheduled"}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
