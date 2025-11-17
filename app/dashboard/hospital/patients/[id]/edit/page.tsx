"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { ArrowLeft } from "lucide-react"

interface PatientData {
  name: string
  email: string
  phone: string
  dateOfBirth: string
  bloodType: string
  medicalConditions: string
  allergies: string
}

export default function EditPatientPage() {
  const router = useRouter()
  const params = useParams()
  const patientId = params.id as string

  const [formData, setFormData] = useState<PatientData>({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    bloodType: "",
    medicalConditions: "",
    allergies: "",
  })

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchPatient()
  }, [patientId])

  const fetchPatient = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/patients/${patientId}`, { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch patient")
      
      const patient = await response.json()
      setFormData({
        name: patient.user?.name || "",
        email: patient.user?.email || "",
        phone: patient.phone || "",
        dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth).toISOString().split("T")[0] : "",
        bloodType: patient.bloodType || "",
        medicalConditions: patient.medicalConditions || "",
        allergies: patient.allergies || "",
      })
    } catch (error) {
      console.error("[v0] Failed to fetch patient:", error)
      alert("Failed to load patient data")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setSubmitting(true)
      const response = await fetch(`/api/patients/${patientId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Error updating patient:", errorData.error)
        alert(`Error: ${errorData.error}`)
        return
      }

      const updatedPatient = await response.json()
      console.log("Patient updated successfully:", updatedPatient)
      alert("Patient updated successfully!")
      router.push("/dashboard/hospital/patients")
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Failed to update patient. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <HospitalSidebar />
        <main className="flex-1 flex items-center justify-center">
          <p>Loading patient data...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col sm:flex-row h-screen bg-background">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto p-4 sm:p-6 pt-16 md:pt-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6">
            <Link href="/dashboard/hospital/patients">
              <Button variant="ghost" className="mb-4 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Patients
              </Button>
            </Link>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Edit Patient</h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Update patient information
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

                <div className="space-y-2 sm:col-span-2 lg:col-span-3">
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
                <Button type="submit" size="lg" className="text-sm sm:text-base w-full sm:w-auto" disabled={submitting}>
                  {submitting ? "Updating..." : "Update Patient"}
                </Button>
                <Link href="/dashboard/hospital/patients" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="text-sm sm:text-base bg-transparent w-full">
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
