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
  const [user, setUser] = useState<any>(null)
  const [patientId, setPatientId] = useState<string | null>(null)
  const [step, setStep] = useState(1)
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loadingUser, setLoadingUser] = useState(true)
  const [loadingHospitals, setLoadingHospitals] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    hospitalId: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsed = JSON.parse(userData)
    if (parsed.role !== "PATIENT") {
      router.push("/auth/login")
      return
    }

    setUser(parsed)
    setLoadingUser(false)
  }, [router])

  useEffect(() => {
    if (loadingUser) return
    let cancelled = false

    const loadPatient = async () => {
      try {
        const res = await fetch("/api/patients", { credentials: "include" })
        if (res.status === 401) {
          router.push("/auth/login")
          return
        }
        if (!res.ok) throw new Error("Unable to load patient profile")
        const data = await res.json()
        if (!cancelled) {
          const profile = data?.patients?.find((p: any) => p.user?.id === user?.id)
          if (profile?.id) {
            setPatientId(profile.id)
          } else {
            setStatusMessage("We couldn't find your patient record. Please contact support.")
          }
        }
      } catch (error) {
        console.error("[BookAppointment] patient lookup failed:", error)
        if (!cancelled) setStatusMessage("Unable to load your profile. Please refresh and try again.")
      }
    }

    loadPatient()
    return () => {
      cancelled = true
    }
  }, [loadingUser, router, user])

  useEffect(() => {
    if (loadingUser) return
    fetchHospitals()
  }, [loadingUser])

  const fetchHospitals = async () => {
    try {
      setLoadingHospitals(true)
      const response = await fetch("/api/hospitals", { credentials: "include" })
      if (response.status === 401) {
        router.push("/auth/login")
        return
      }
      if (!response.ok) throw new Error("Failed to fetch hospitals")
      const data = await response.json()
      setHospitals(data.hospitals || [])
    } catch (error) {
      console.error("Failed to fetch hospitals:", error)
      setStatusMessage("Unable to load hospitals right now. Please try again.")
    } finally {
      setLoadingHospitals(false)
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
      setStatusMessage(null)

      if (!patientId) {
        throw new Error("Missing patient profile. Please refresh the page.")
      }

      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ patientId, ...formData }),
      })
      if (response.status === 401) {
        router.push("/auth/login")
        return
      }
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data?.error || "Failed to book appointment")
      }
      router.push("/dashboard/patient/appointments")
    } catch (error) {
      console.error("Error booking appointment:", error)
      const message = error instanceof Error ? error.message : "Error booking appointment"
      setStatusMessage(message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingUser || loadingHospitals) {
    return (
      <div className="flex h-screen bg-background">
        <PatientSidebar />
        <main className="flex-1 flex items-center justify-center">Loading appointment tools...</main>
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
            {statusMessage && (
              <div className="mb-4 p-3 rounded-lg text-sm border border-amber-200 bg-amber-50 text-amber-900">
                {statusMessage}
              </div>
            )}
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
