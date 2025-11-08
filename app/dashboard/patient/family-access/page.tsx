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

export default function FamilyAccessPage() {
  const [showInvite, setShowInvite] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")

  const familyMembers = [
    {
      id: "1",
      name: "Jane Johnson",
      email: "jane@email.com",
      relationship: "Daughter",
      accessLevel: "readonly",
      status: "approved",
      approvedDate: "2024-03-01",
    },
    {
      id: "2",
      name: "Michael Johnson",
      email: "michael@email.com",
      relationship: "Son",
      accessLevel: "readonly",
      status: "approved",
      approvedDate: "2024-02-15",
    },
    {
      id: "3",
      name: "John Smith",
      email: "john@email.com",
      relationship: "Caregiver",
      accessLevel: "edit",
      status: "pending",
      approvedDate: null,
    },
  ]

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Inviting:", inviteEmail)
    setInviteEmail("")
    setShowInvite(false)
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
              <h1 className="text-3xl font-bold text-foreground">Family Access</h1>
              <p className="text-muted-foreground">Manage who can view and access your health information</p>
            </div>
            {!showInvite && (
              <Button onClick={() => setShowInvite(true)} size="lg" className="text-base">
                Invite Family Member
              </Button>
            )}
          </div>

          {/* Invite Form */}
          {showInvite && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Invite Family Member</h2>
              <form onSubmit={handleInvite} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="family@email.com"
                    required
                    className="py-2 px-3 text-base"
                  />
                  <p className="text-sm text-muted-foreground">
                    They will receive an invitation to access your health information
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="text-base">
                    Send Invitation
                  </Button>
                  <Button variant="outline" onClick={() => setShowInvite(false)} className="text-base">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Family Members List */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">Authorized Family Members</h2>
            {familyMembers.map((member) => (
              <Card key={member.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                      <Badge
                        className={`text-xs ${
                          member.status === "approved" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {member.status === "approved" ? "Approved" : "Pending"}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm">{member.relationship}</p>
                    <div className="flex gap-6 mt-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Email</p>
                        <p className="font-medium text-foreground">{member.email}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Access Level</p>
                        <p className="font-medium text-foreground capitalize">
                          {member.accessLevel === "readonly" ? "Read Only" : "Can Edit"}
                        </p>
                      </div>
                      {member.status === "approved" && member.approvedDate && (
                        <div>
                          <p className="text-muted-foreground">Approved Date</p>
                          <p className="font-medium text-foreground">
                            {new Date(member.approvedDate).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {member.status === "pending" && (
                      <>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" className="text-xs text-destructive bg-transparent">
                          Decline
                        </Button>
                      </>
                    )}
                    {member.status === "approved" && (
                      <>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          Change Access
                        </Button>
                        <Button variant="outline" size="sm" className="text-xs text-destructive bg-transparent">
                          Revoke
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Information Card */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-foreground mb-2">What can family members see?</h3>
            <ul className="space-y-2 text-sm text-foreground list-disc list-inside">
              <li>Medical history and diagnoses</li>
              <li>Appointments and upcoming checkups</li>
              <li>Prescriptions and medications</li>
              <li>Doctor notes and test results</li>
              <li>Emergency contact status</li>
            </ul>
          </Card>
        </div>
      </main>
    </div>
  )
}
