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
import { Copy, Check } from "lucide-react"

interface PasswordModalProps {
  isOpen: boolean
  patientName: string
  patientEmail: string
  tempPassword: string
  onClose: () => void
}

function PasswordModal({ isOpen, patientName, patientEmail, tempPassword, onClose }: PasswordModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(tempPassword)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h2 className="text-xl font-bold text-foreground">Patient Account Created ✓</h2>
        
        <div className="space-y-3 p-4 bg-secondary rounded-lg">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">PATIENT NAME</p>
            <p className="text-base font-medium text-foreground">{patientName}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">EMAIL</p>
            <p className="text-base font-medium text-foreground">{patientEmail}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">TEMPORARY PASSWORD</p>
            <div className="flex items-center gap-2 mt-1">
              <code className="flex-1 bg-background text-foreground p-2 rounded font-mono text-sm break-all">
                {tempPassword}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="flex-shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Share this password securely with the patient. They can change it after their first login.
        </p>

        <Button onClick={onClose} className="w-full">
          Done
        </Button>
      </Card>
    </div>
  )
}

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
  const [createdPatient, setCreatedPatient] = useState<{ name: string; email: string } | null>(null)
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

      // Show password modal
      setTempPassword(data.tempPassword)
      setCreatedPatient({
        name: data.user.name,
        email: data.user.email,
      })
      console.log("Patient created successfully:", data)
    } catch (err) {
      console.error("Error submitting form:", err)
      setError("Failed to create patient. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleModalClose = () => {
    setTempPassword(null)
    setCreatedPatient(null)
    router.push("/dashboard/hospital/patients")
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

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                  {error}
                </div>
              )}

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
        </div>
      </main>

      {tempPassword && createdPatient && (
        <PasswordModal
          isOpen={!!tempPassword}
          patientName={createdPatient.name}
          patientEmail={createdPatient.email}
          tempPassword={tempPassword}
          onClose={handleModalClose}
        />
      )}
    </div>
  )
}
