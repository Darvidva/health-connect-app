"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

export default function NewPatientPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    bloodType: "",
    medicalConditions: "",
    allergies: "",
  })
  const [loading, setLoading] = useState(false)
  const [tempPassword, setTempPassword] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await fetch("/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Important: include httpOnly cookies
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error("Error creating patient:", data.error)
        setError(data.error || "Failed to create patient")
        return
      }

      // If the server returns a temporary password, show it to the user
      if (data?.tempPassword) {
        setTempPassword(data.tempPassword)
        return
      }

      // Fallback: navigate back to patients list
      console.log("Patient created successfully:", data)
      router.push("/dashboard/hospital/patients")
    } catch (err) {
      console.error("Error submitting form:", err)
      setError("Failed to create patient. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-4 sm:p-6 pt-16 md:pt-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6">
            <Link href="/dashboard/hospital/patients">
              <Button variant="ghost" className="mb-4 text-sm sm:text-base">
                ← Back to Patients
              </Button>
            </Link>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Add New Patient</h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Only healthcare providers can create patient accounts
            </p>
          </div>

          <Card className="p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm sm:text-base font-medium">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Patient's full name"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm sm:text-base font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="patient@email.com"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm sm:text-base font-medium">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="text-sm sm:text-base font-medium">
                    Date of Birth
                  </Label>
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodType" className="text-sm sm:text-base font-medium">
                    Blood Type
                  </Label>
                  <select
                    id="bloodType"
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md text-base"
                  >
                    <option value="">Select blood type</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medicalConditions" className="text-sm sm:text-base font-medium">
                    Primary Condition / Diagnosis
                  </Label>
                  <select
                    id="medicalConditions"
                    name="medicalConditions"
                    value={formData.medicalConditions}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md text-base"
                    required
                  >
                    <option value="">Select a condition</option>
                    <option value="Diabetes">Diabetes</option>
                    <option value="Hypertension">Hypertension</option>
                    <option value="Asthma">Asthma</option>
                    <option value="Arthritis">Arthritis</option>
                    <option value="COPD">COPD</option>
                    <option value="Heart Disease">Heart Disease</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="allergies" className="text-sm sm:text-base font-medium">
                    Known Allergies
                  </Label>
                  <Input
                    id="allergies"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    placeholder="List any known allergies"
                    className="py-2 px-3 text-base"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-border">
                <Button type="submit" size="lg" className="text-sm sm:text-base w-full sm:w-auto" disabled={loading}>
                  {loading ? "Creating…" : "Create Patient Account"}
                </Button>
                <Link href="/dashboard/hospital/patients" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="text-sm sm:text-base bg-transparent w-full">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
          {/* Temp password modal */}
          {tempPassword && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40">
              <div className="bg-white dark:bg-slate-900 p-6 rounded shadow-md max-w-md w-full">
                <h2 className="text-lg font-semibold mb-2">Patient account created</h2>
                <p className="text-sm text-muted-foreground mb-4">Copy the temporary password below and share it with the patient (or send an email invite).</p>
                <div className="rounded-md border p-3 mb-4 bg-muted text-foreground">
                  <code className="break-all">{tempPassword}</code>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    onClick={() => {
                      navigator.clipboard?.writeText(tempPassword)
                    }}
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setTempPassword(null)
                      router.push("/dashboard/hospital/patients")
                    }}
                  >
                    Done
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
