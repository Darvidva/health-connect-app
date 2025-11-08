"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function EmergencyContactsPage() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    relationship: "",
    phone: "",
    email: "",
  })

  const emergencyContacts = [
    {
      id: "1",
      name: "Jane Johnson",
      relationship: "Daughter",
      phone: "(555) 987-6543",
      email: "jane@email.com",
      primary: true,
    },
    {
      id: "2",
      name: "Michael Johnson",
      relationship: "Son",
      phone: "(555) 876-5432",
      email: "michael@email.com",
      primary: false,
    },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Adding emergency contact:", formData)
    setShowForm(false)
    setFormData({ name: "", relationship: "", phone: "", email: "" })
  }

  return (
    <div className="flex h-screen bg-background">
      <PatientSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <Link href="/dashboard/patient">
                <Button variant="ghost" className="mb-4">
                  ← Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-foreground">Emergency Contacts</h1>
              <p className="text-muted-foreground">Manage people who will be notified in case of emergency</p>
            </div>
            {!showForm && (
              <Button onClick={() => setShowForm(true)} size="lg" className="text-base">
                Add Contact
              </Button>
            )}
          </div>

          {/* Add Contact Form */}
          {showForm && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Add Emergency Contact</h2>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-base font-medium">
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Contact name"
                      required
                      className="py-2 px-3 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="relationship" className="text-base font-medium">
                      Relationship
                    </Label>
                    <select
                      id="relationship"
                      name="relationship"
                      value={formData.relationship}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-input rounded-lg text-base"
                    >
                      <option value="">Select relationship</option>
                      <option value="Spouse">Spouse</option>
                      <option value="Child">Child</option>
                      <option value="Parent">Parent</option>
                      <option value="Sibling">Sibling</option>
                      <option value="Friend">Friend</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-base font-medium">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      required
                      className="py-2 px-3 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base font-medium">
                      Email (Optional)
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      className="py-2 px-3 text-base"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="text-base">
                    Save Contact
                  </Button>
                  <Button variant="outline" onClick={() => setShowForm(false)} className="text-base">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Emergency Contacts List */}
          <div className="space-y-3">
            {emergencyContacts.map((contact) => (
              <Card key={contact.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{contact.name}</h3>
                      {contact.primary && <Badge className="bg-primary text-white text-xs">Primary</Badge>}
                    </div>
                    <p className="text-muted-foreground text-sm">{contact.relationship}</p>
                    <div className="flex gap-6 mt-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Phone</p>
                        <p className="font-medium text-foreground">{contact.phone}</p>
                      </div>
                      {contact.email && (
                        <div>
                          <p className="text-muted-foreground">Email</p>
                          <p className="font-medium text-foreground">{contact.email}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!contact.primary && (
                      <Button variant="outline" size="sm" className="text-xs bg-transparent">
                        Make Primary
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="text-xs bg-transparent">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs text-destructive bg-transparent">
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Emergency Alert Settings */}
          <Card className="p-6 border-orange-200 bg-orange-50">
            <h2 className="text-xl font-semibold text-foreground mb-4">Emergency Alert Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Enable Emergency Alerts</p>
                  <p className="text-sm text-muted-foreground">
                    Allow the hospital to send emergency alerts to your contacts
                  </p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Enable One-Touch SOS</p>
                  <p className="text-sm text-muted-foreground">Add a one-button emergency alert on your dashboard</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
