"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"

export default function BookAppointmentPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    doctorId: "",
    date: "",
    time: "",
    reason: "",
    notes: "",
  })

  const doctors = [
    { id: "1", name: "Dr. Sarah Smith", specialization: "General Practitioner", availability: "Mon-Fri 9AM-5PM" },
    { id: "2", name: "Dr. Michael Johnson", specialization: "Cardiologist", availability: "Tue, Thu 2PM-6PM" },
    { id: "3", name: "Dr. Lisa Chen", specialization: "Endocrinologist", availability: "Mon, Wed, Fri 10AM-4PM" },
    { id: "4", name: "Dr. James Wilson", specialization: "Orthopedist", availability: "Tue-Sat 9AM-5PM" },
  ]

  const timeSlots = [
    "8:00 AM",
    "8:30 AM",
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleNext = () => {
    if (step === 1 && !formData.doctorId) return
    if (step === 2 && !formData.date) return
    if (step === 3 && !formData.time) return
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking appointment:", formData)
    router.push("/dashboard/patient/appointments")
  }

  return (
    <div className="flex flex-col sm:flex-row h-screen bg-background">
      <PatientSidebar />

      <main className="flex-1 overflow-auto p-4 sm:p-6 pt-16 md:pt-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6">
            <Link href="/dashboard/patient/appointments">
              <Button variant="ghost" className="mb-4 text-sm sm:text-base">
                ← Back to Appointments
              </Button>
            </Link>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Book an Appointment</h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">Step {step} of 4</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6 sm:mb-8 space-y-2 sm:space-y-3">
            <div className="flex gap-1 sm:gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-1 sm:h-2 flex-1 rounded-full transition-colors ${s <= step ? "bg-primary" : "bg-secondary"}`}
                />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {step === 1 && "Select a doctor"}
              {step === 2 && "Choose a date"}
              {step === 3 && "Select a time"}
              {step === 4 && "Review your booking"}
            </p>
          </div>

          <Card className="p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Step 1: Select Doctor */}
              {step === 1 && (
                <div className="space-y-3 sm:space-y-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4">Choose a Doctor</h2>
                  <div className="space-y-2 sm:space-y-3">
                    {doctors.map((doctor) => (
                      <label
                        key={doctor.id}
                        className="flex items-start sm:items-center p-3 sm:p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                      >
                        <input
                          type="radio"
                          name="doctorId"
                          value={doctor.id}
                          checked={formData.doctorId === doctor.id}
                          onChange={handleChange}
                          className="w-5 h-5 mt-0.5 sm:mt-0 flex-shrink-0"
                        />
                        <div className="ml-3 sm:ml-4 flex-1 min-w-0">
                          <p className="font-semibold text-sm sm:text-base text-foreground">{doctor.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">{doctor.specialization}</p>
                          <p className="text-xs text-muted-foreground mt-1">Available: {doctor.availability}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Select Date */}
              {step === 2 && (
                <div className="space-y-3 sm:space-y-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4">Choose a Date</h2>
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-sm sm:text-base font-medium">
                      Appointment Date
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                      className="py-2 px-3 text-base w-full sm:max-w-xs"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Select Time */}
              {step === 3 && (
                <div className="space-y-3 sm:space-y-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4">Choose a Time</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <label
                        key={slot}
                        className="flex items-center p-2 sm:p-3 border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                      >
                        <input
                          type="radio"
                          name="time"
                          value={slot}
                          checked={formData.time === slot}
                          onChange={handleChange}
                          className="w-4 h-4"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-foreground">{slot}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Review & Submit */}
              {step === 4 && (
                <div className="space-y-3 sm:space-y-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4">Confirm Your Appointment</h2>

                  <div className="space-y-2 sm:space-y-3 p-3 sm:p-4 rounded-lg bg-secondary/30">
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Doctor</p>
                      <p className="font-semibold text-sm sm:text-base text-foreground">
                        {doctors.find((d) => d.id === formData.doctorId)?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Date & Time</p>
                      <p className="font-semibold text-sm sm:text-base text-foreground">
                        {new Date(formData.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}{" "}
                        at {formData.time}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason" className="text-sm sm:text-base font-medium">
                      Reason for Visit (Optional)
                    </Label>
                    <Input
                      id="reason"
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      placeholder="e.g., Regular checkup, Follow-up, Consultation"
                      className="py-2 px-3 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-sm sm:text-base font-medium">
                      Additional Notes (Optional)
                    </Label>
                    <textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Any additional information for your doctor..."
                      rows={3}
                      className="w-full px-3 py-2 border border-input rounded-lg text-base"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-border">
                {step > 1 && (
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="text-sm sm:text-base bg-transparent w-full sm:w-auto"
                  >
                    Back
                  </Button>
                )}

                {step < 4 ? (
                  <Button onClick={handleNext} className="text-sm sm:text-base w-full sm:w-auto">
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" className="text-sm sm:text-base w-full sm:w-auto">
                    Confirm Appointment
                  </Button>
                )}
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
