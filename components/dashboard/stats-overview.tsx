import { Card } from "@/components/ui/card"
import { Users, Calendar, Pill, MessageCircle } from "lucide-react"

export function StatsOverview() {
  const stats = [
    {
      label: "Total Patients",
      value: "1,240",
      change: "+12% from last month",
      icon: Users,
      color: "from-primary/10 to-primary/5",
    },
    {
      label: "Appointments Today",
      value: "24",
      change: "+3 from yesterday",
      icon: Calendar,
      color: "from-accent/10 to-accent/5",
    },
    {
      label: "Pending Prescriptions",
      value: "18",
      change: "Requires attention",
      icon: Pill,
      color: "from-orange-100/20 to-orange-50/10",
    },
    {
      label: "Unread Messages",
      value: "7",
      change: "3 urgent",
      icon: MessageCircle,
      color: "from-purple-100/20 to-purple-50/10",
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
