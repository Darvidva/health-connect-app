"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function PatientsTable() {
  const patients = [
    {
      id: "1",
      name: "Sarah Johnson",
      age: 72,
      phone: "(555) 123-4567",
      lastVisit: "2 days ago",
      status: "active",
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 68,
      phone: "(555) 234-5678",
      lastVisit: "5 days ago",
      status: "active",
    },
    {
      id: "3",
      name: "Eleanor Davis",
      age: 75,
      phone: "(555) 345-6789",
      lastVisit: "1 week ago",
      status: "active",
    },
    {
      id: "4",
      name: "Robert Martinez",
      age: 70,
      phone: "(555) 456-7890",
      lastVisit: "3 weeks ago",
      status: "follow-up",
    },
    {
      id: "5",
      name: "Patricia Williams",
      age: 73,
      phone: "(555) 567-8901",
      lastVisit: "2 months ago",
      status: "follow-up",
    },
  ]

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Patients</h3>
        <Link href="/dashboard/hospital/patients">
          <Button variant="outline" className="text-base bg-transparent">
            View All
          </Button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Phone</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Last Visit</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                <td className="py-3 px-4 text-foreground">{patient.name}</td>
                <td className="py-3 px-4 text-foreground">{patient.age}</td>
                <td className="py-3 px-4 text-muted-foreground">{patient.phone}</td>
                <td className="py-3 px-4 text-muted-foreground text-sm">{patient.lastVisit}</td>
                <td className="py-3 px-4">
                  <Badge
                    className={
                      patient.status === "active" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                    }
                  >
                    {patient.status === "active" ? "Active" : "Follow-up"}
                  </Badge>
                </td>
                <td className="py-3 px-4">
                  <Link href={`/dashboard/hospital/patients/${patient.id}`}>
                    <Button variant="outline" size="sm" className="text-xs bg-transparent">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
