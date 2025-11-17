"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

interface Hospital {
  id: string
  hospitalName: string
}

export default function BookAppointmentPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    hospitalId: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  })

  useEffect(() => {
    fetchHospitals()
  }, [])

  const fetchHospitals = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/hospitals", { credentials: "include" })
      if (!response.ok) throw new Error("Failed to fetch hospitals")
      const data = await response.json()
      setHospitals(data.hospitals || [])
    } catch (error) {
      console.error("Failed to fetch hospitals:", error)
    } finally {
      setLoading(false)
    }
  }

  const timeSlots = [
    "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ patientId: "current", ...formData }),
      })
      if (!response.ok) throw new Error("Failed to book appointment")
      router.push("/dashboard/patient/appointments")
    } catch (error) {
      console.error("Error booking appointment:", error)
      alert("Error booking appointment")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <PatientSidebar />
        <main className="flex-1 flex items-center justify-center">Loading hospitals...</main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <PatientSidebar />
      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Link href="/dashboard/patient/appointments">
              <Button variant="ghost" className="mb-4">
                ← Back to Appointments
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Book an Appointment</h1>
            <p className="text-muted-foreground">Step {step} of 3</p>
          </div>

          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <>
                  <h2 className="text-xl font-semibold text-foreground mb-4">Select Hospital</h2>
                  <div className="space-y-2">
                    <Label htmlFor="hospitalId" className="text-base font-medium">
                      Hospital
                    </Label>
                    <select
                      id="hospitalId"
                      name="hospitalId"
                      value={formData.hospitalId}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-input rounded-lg text-base"
                    >
                      <option value="">Select a hospital</option>
                      {hospitals.map((hospital) => (
                        <option key={hospital.id} value={hospital.id}>
                          {hospital.hospitalName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Button
                    type="button"
                    onClick={() => formData.hospitalId && setStep(2)}
                    disabled={!formData.hospitalId}
                    className="w-full text-base"
                  >
                    Next
                  </Button>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-xl font-semibold text-foreground mb-4">Select Date & Time</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="appointmentDate" className="text-base font-medium">
                        Date
                      </Label>
                      <Input
                        id="appointmentDate"
                        name="appointmentDate"
                        type="date"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        required
                        className="py-2 px-3 text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="appointmentTime" className="text-base font-medium">
                        Time
                      </Label>
                      <select
                        id="appointmentTime"
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-input rounded-lg text-base"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reason" className="text-base font-medium">
                      Reason for Appointment
                    </Label>
                    <textarea
                      id="reason"
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      placeholder="e.g., Regular checkup, follow-up, etc."
                      rows={3}
                      className="w-full px-3 py-2 border border-input rounded-lg text-base"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="text-base">
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={() => formData.appointmentDate && formData.appointmentTime && setStep(3)}
                      disabled={!formData.appointmentDate || !formData.appointmentTime}
                      className="flex-1 text-base"
                    >
                      Review & Confirm
                    </Button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="text-xl font-semibold text-foreground mb-4">Confirm Appointment</h2>
                  <div className="space-y-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Hospital</p>
                      <p className="font-medium text-foreground">
                        {hospitals.find((h) => h.id === formData.hospitalId)?.hospitalName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date & Time</p>
                      <p className="font-medium text-foreground">
                        {new Date(formData.appointmentDate).toLocaleDateString()} at {formData.appointmentTime}
                      </p>
                    </div>
                    {formData.reason && (
                      <div>
                        <p className="text-sm text-muted-foreground">Reason</p>
                        <p className="font-medium text-foreground">{formData.reason}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="text-base">
                      Back
                    </Button>
                    <Button type="submit" disabled={submitting} className="flex-1 text-base">
                      {submitting ? "Booking..." : "Confirm Booking"}
                    </Button>
                  </div>
                </>
              )}
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
