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

export default function NewPrescriptionPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    patientId: "",
    medicationName: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
  })

  const patients = [
    { id: "1", name: "Sarah Johnson" },
    { id: "2", name: "Michael Chen" },
    { id: "3", name: "Eleanor Davis" },
    { id: "4", name: "Robert Martinez" },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating prescription:", formData)
    router.push("/dashboard/hospital/prescriptions")
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Link href="/dashboard/hospital/prescriptions">
              <Button variant="ghost" className="mb-4">
                ← Back to Prescriptions
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Issue New Prescription</h1>
          </div>

          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Selection */}
              <div className="space-y-2">
                <Label htmlFor="patientId" className="text-base font-medium">
                  Patient
                </Label>
                <select
                  id="patientId"
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-input rounded-lg text-base"
                >
                  <option value="">Select a patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Medication Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="medicationName" className="text-base font-medium">
                    Medication Name
                  </Label>
                  <Input
                    id="medicationName"
                    name="medicationName"
                    value={formData.medicationName}
                    onChange={handleChange}
                    placeholder="e.g., Lisinopril"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dosage" className="text-base font-medium">
                    Dosage
                  </Label>
                  <Input
                    id="dosage"
                    name="dosage"
                    value={formData.dosage}
                    onChange={handleChange}
                    placeholder="e.g., 10mg"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="frequency" className="text-base font-medium">
                    Frequency
                  </Label>
                  <select
                    id="frequency"
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-input rounded-lg text-base"
                  >
                    <option value="">Select frequency</option>
                    <option value="Once daily">Once daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Three times daily">Three times daily</option>
                    <option value="Every 4 hours">Every 4 hours</option>
                    <option value="Every 6 hours">Every 6 hours</option>
                    <option value="Every 8 hours">Every 8 hours</option>
                    <option value="As needed">As needed</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-base font-medium">
                    Duration
                  </Label>
                  <Input
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g., 30 days or Ongoing"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>
              </div>

              {/* Special Instructions */}
              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-base font-medium">
                  Special Instructions
                </Label>
                <textarea
                  id="instructions"
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="e.g., Take with food, avoid dairy products, etc."
                  rows={4}
                  className="w-full px-3 py-2 border border-input rounded-lg text-base"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" size="lg" className="text-base">
                  Issue Prescription
                </Button>
                <Link href="/dashboard/hospital/prescriptions">
                  <Button variant="outline" size="lg" className="text-base bg-transparent">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
