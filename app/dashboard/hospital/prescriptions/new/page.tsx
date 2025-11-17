"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

interface Patient {
  id: string
  name?: string
  user?: { name?: string; email?: string }
}

export default function NewPrescriptionPage() {
  const router = useRouter()
  const [patients, setPatients] = useState<Patient[]>([])
  const [hospitals, setHospitals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    patientId: "",
    hospitalId: "",
    medicationName: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
  })

  useEffect(() => {
    fetchPatients()
    fetchHospitals()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/patients", { credentials: "include" })
      if (!res.ok) throw new Error("Failed to fetch patients")
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (err) {
      console.error("Failed to fetch patients:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchHospitals = async () => {
    try {
      const res = await fetch("/api/hospitals", { credentials: "include" })
      if (!res.ok) throw new Error("Failed to fetch hospitals")
      const data = await res.json()
      setHospitals(data.hospitals || [])
      // Pre-select first hospital if present
      if (data.hospitals && data.hospitals.length > 0) {
        setFormData((f) => ({ ...f, hospitalId: data.hospitals[0].id }))
      }
    } catch (err) {
      console.error("Failed to fetch hospitals:", err)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch("/api/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          issueDate: new Date().toISOString(),
        }),
      })
      if (!res.ok) throw new Error("Failed to create prescription")
      await res.json()
      router.push("/dashboard/hospital/prescriptions")
    } catch (err) {
      console.error("Error creating prescription:", err)
      alert("Error creating prescription")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <HospitalSidebar />
      <main className="flex-1 overflow-auto p-6 pt-16 md:pt-6">
        <div className="max-w-2xl mx-auto">
          <Link href="/dashboard/hospital/prescriptions">
            <Button variant="ghost" className="mb-4">← Back to Prescriptions</Button>
          </Link>

          <h1 className="text-3xl font-bold text-foreground">Issue New Prescription</h1>

          {loading ? (
            <Card className="p-8 text-center">Loading patients...</Card>
          ) : (
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="patientId" className="text-base font-medium">Patient</Label>
                  <select id="patientId" name="patientId" value={formData.patientId} onChange={handleChange} required className="w-full px-3 py-2 border border-input rounded-lg text-base">
                    <option value="">Select a patient</option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.user?.name ?? p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="medicationName" className="text-base font-medium">Medication Name</Label>
                    <Input id="medicationName" name="medicationName" value={formData.medicationName} onChange={handleChange} placeholder="e.g., Lisinopril" required className="py-2 px-3 text-base" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dosage" className="text-base font-medium">Dosage</Label>
                    <Input id="dosage" name="dosage" value={formData.dosage} onChange={handleChange} placeholder="e.g., 10mg" required className="py-2 px-3 text-base" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="frequency" className="text-base font-medium">Frequency</Label>
                    <select id="frequency" name="frequency" value={formData.frequency} onChange={handleChange} required className="w-full px-3 py-2 border border-input rounded-lg text-base">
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
                    <Label htmlFor="duration" className="text-base font-medium">Duration</Label>
                    <Input id="duration" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 30 days or Ongoing" required className="py-2 px-3 text-base" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instructions" className="text-base font-medium">Special Instructions</Label>
                  <textarea id="instructions" name="instructions" value={formData.instructions} onChange={handleChange} placeholder="e.g., Take with food, avoid dairy products, etc." rows={4} className="w-full px-3 py-2 border border-input rounded-lg text-base" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hospitalId" className="text-base font-medium">Hospital</Label>
                  <select id="hospitalId" name="hospitalId" value={formData.hospitalId} onChange={handleChange} required className="w-full px-3 py-2 border border-input rounded-lg text-base">
                    <option value="">Select hospital</option>
                    {hospitals.map((h) => (
                      <option key={h.id} value={h.id}>{h.hospitalName}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" size="lg" className="text-base" disabled={submitting}>{submitting ? "Creating..." : "Issue Prescription"}</Button>
                  <Link href="/dashboard/hospital/prescriptions"><Button variant="outline" size="lg" className="text-base bg-transparent">Cancel</Button></Link>
                </div>
              </form>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
 
