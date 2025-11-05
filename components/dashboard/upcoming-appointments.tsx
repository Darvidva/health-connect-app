import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function UpcomingAppointments() {
  const appointments = [
    {
      id: "1",
      doctorName: "Dr. Smith",
      specialization: "General Practitioner",
      date: "Tomorrow",
      time: "10:00 AM",
      location: "Clinic Room 101",
      status: "confirmed",
    },
    {
      id: "2",
      doctorName: "Dr. Johnson",
      specialization: "Cardiologist",
      date: "Next Monday",
      time: "2:00 PM",
      location: "Clinic Room 205",
      status: "confirmed",
    },
  ]

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-foreground">Upcoming Appointments</h3>
        <Link href="/dashboard/patient/appointments">
          <Button variant="outline" size="sm" className="text-base bg-transparent">
            View All
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-foreground">{apt.doctorName}</h4>
                <p className="text-sm text-muted-foreground">{apt.specialization}</p>
              </div>
              <Badge className="bg-green-100 text-green-800 text-xs">Confirmed</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Date & Time</p>
                <p className="font-medium text-foreground">
                  {apt.date} at {apt.time}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">{apt.location}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Reschedule
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Directions
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Link href="/dashboard/patient/book-appointment" className="block mt-4">
        <Button className="w-full text-base">Book New Appointment</Button>
      </Link>
    </Card>
  )
}
