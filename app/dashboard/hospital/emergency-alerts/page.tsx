"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

export default function EmergencyAlertsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const emergencyAlerts = [
    {
      id: "1",
      patientName: "Eleanor Davis",
      alertType: "Fall Detected",
      severity: "high",
      timestamp: "2024-04-15 10:30 AM",
      contactsNotified: 2,
      status: "resolved",
    },
    {
      id: "2",
      patientName: "Robert Martinez",
      alertType: "Missed Medication",
      severity: "medium",
      timestamp: "2024-04-15 8:00 AM",
      contactsNotified: 1,
      status: "active",
    },
    {
      id: "3",
      patientName: "Sarah Johnson",
      alertType: "Abnormal Vital Signs",
      severity: "high",
      timestamp: "2024-04-14 3:45 PM",
      contactsNotified: 3,
      status: "resolved",
    },
  ]

  const filtered = emergencyAlerts.filter((alert) => alert.patientName.toLowerCase().includes(searchTerm.toLowerCase()))

  const severityColors = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  }

  const statusColors = {
    active: "bg-red-100 text-red-800",
    resolved: "bg-green-100 text-green-800",
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-foreground">Emergency Alerts</h1>

          <Card className="p-6">
            <Input
              placeholder="Search by patient name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-2 px-3 text-base mb-6"
            />

            <div className="space-y-3">
              {filtered.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{alert.patientName}</h3>
                        <Badge className={`text-xs ${severityColors[alert.severity as keyof typeof severityColors]}`}>
                          {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)} Severity
                        </Badge>
                        <Badge className={`text-xs ${statusColors[alert.status as keyof typeof statusColors]}`}>
                          {alert.status === "active" ? "Active" : "Resolved"}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-4 gap-4 text-sm mt-3">
                        <div>
                          <p className="text-muted-foreground">Alert Type</p>
                          <p className="font-medium text-foreground">{alert.alertType}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Time</p>
                          <p className="font-medium text-foreground">{alert.timestamp}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Contacts Notified</p>
                          <p className="font-medium text-foreground">{alert.contactsNotified}</p>
                        </div>
                        <div>
                          <Button variant="outline" size="sm" className="text-xs bg-transparent">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Send Emergency Alert */}
          <Card className="p-6 border-red-200 bg-red-50">
            <h2 className="text-xl font-semibold text-foreground mb-4">Send Emergency Alert</h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patient" className="text-base font-medium">
                    Patient
                  </Label>
                  <select className="w-full px-3 py-2 border border-input rounded-lg text-base">
                    <option>Select patient</option>
                    <option>Sarah Johnson</option>
                    <option>Eleanor Davis</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alertType" className="text-base font-medium">
                    Alert Type
                  </Label>
                  <select className="w-full px-3 py-2 border border-input rounded-lg text-base">
                    <option>Select type</option>
                    <option>Medical Emergency</option>
                    <option>Medication Issue</option>
                    <option>Urgent Notification</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-base font-medium">
                  Message
                </Label>
                <textarea
                  id="message"
                  placeholder="Alert message for emergency contacts..."
                  rows={3}
                  className="w-full px-3 py-2 border border-input rounded-lg text-base"
                />
              </div>
              <Button className="bg-red-600 hover:bg-red-700 text-base">Send Emergency Alert</Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
