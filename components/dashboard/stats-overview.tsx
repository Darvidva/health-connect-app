import { Card } from "@/components/ui/card"
import { Users, Calendar, Pill, MessageCircle } from "lucide-react"
import { useEffect, useState } from "react"

export function StatsOverview() {
  const [totalPatients, setTotalPatients] = useState<number | null>(null)
  const [appointmentsToday, setAppointmentsToday] = useState<number | null>(null)
  const [pendingPrescriptions, setPendingPrescriptions] = useState<number | null>(null)
  const [unreadMessages, setUnreadMessages] = useState<number | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [patientsRes, appointmentsRes, prescriptionsRes] = await Promise.all([
          fetch('/api/patients', { credentials: 'include' }),
          fetch('/api/appointments', { credentials: 'include' }),
          fetch('/api/prescriptions', { credentials: 'include' }),
        ])

        const [patientsData, appointmentsData, prescriptionsData] = await Promise.all([
          patientsRes.ok ? patientsRes.json() : Promise.resolve({ patients: [] }),
          appointmentsRes.ok ? appointmentsRes.json() : Promise.resolve({ appointments: [] }),
          prescriptionsRes.ok ? prescriptionsRes.json() : Promise.resolve({ prescriptions: [] }),
        ])

        const patients = patientsData.patients || []
        const appointments = appointmentsData.appointments || appointmentsData || []
        const prescriptions = prescriptionsData.prescriptions || []

        setTotalPatients(Array.isArray(patients) ? patients.length : 0)

        // appointmentsToday: count appointments where appointmentDate is today (UTC/local tolerance)
        const today = new Date()
        const isSameDay = (d1: string | undefined) => {
          if (!d1) return false
          const ad = new Date(d1)
          return (
            ad.getFullYear() === today.getFullYear() &&
            ad.getMonth() === today.getMonth() &&
            ad.getDate() === today.getDate()
          )
        }

        const aptTodayCount = Array.isArray(appointments) ? appointments.filter((a: any) => isSameDay(a.appointmentDate)).length : 0
        setAppointmentsToday(aptTodayCount)

        // pendingPrescriptions: for now use all prescriptions count (backend can add status later)
        setPendingPrescriptions(Array.isArray(prescriptions) ? prescriptions.length : 0)

        // unreadMessages: not tracked server-side currently — set to 0 as placeholder
        setUnreadMessages(0)
      } catch (err) {
        console.error('Failed to load stats overview:', err)
        setTotalPatients(0)
        setAppointmentsToday(0)
        setPendingPrescriptions(0)
        setUnreadMessages(0)
      }
    }

    load()
  }, [])

  const stats = [
    {
      label: 'Total Patients',
      value: totalPatients === null ? '—' : totalPatients.toString(),
      change: '',
      icon: Users,
      color: 'from-primary/10 to-primary/5',
    },
    {
      label: 'Appointments Today',
      value: appointmentsToday === null ? '—' : appointmentsToday.toString(),
      change: '',
      icon: Calendar,
      color: 'from-accent/10 to-accent/5',
    },
    {
      label: 'Pending Prescriptions',
      value: pendingPrescriptions === null ? '—' : pendingPrescriptions.toString(),
      change: '',
      icon: Pill,
      color: 'from-orange-100/20 to-orange-50/10',
    },
    {
      label: 'Unread Messages',
      value: unreadMessages === null ? '—' : unreadMessages.toString(),
      change: '',
      icon: MessageCircle,
      color: 'from-purple-100/20 to-purple-50/10',
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const IconComponent = stat.icon
        return (
          <Card key={stat.label} className={`p-6 bg-gradient-to-br ${stat.color} border border-border/50`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
              </div>
              <IconComponent className="w-8 h-8 text-muted-foreground/60" />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
