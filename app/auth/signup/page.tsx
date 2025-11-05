"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [accountType, setAccountType] = useState<"provider" | "info">("provider")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    hospitalName: "",
    licenseNumber: "",
    specialization: "",
    phone: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all required fields")
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return false
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters")
      return false
    }
    if (accountType === "provider" && (!formData.hospitalName || !formData.licenseNumber)) {
      setError("Please provide hospital name and license number")
      return false
    }
    return true
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setError("")

    try {
      console.log("[v0] Attempting signup with email:", formData.email)

      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: "DOCTOR", // Only healthcare providers can sign up
        }),
      })

      console.log("[v0] Signup response status:", response.status)

      const contentType = response.headers.get("content-type")
      if (!contentType?.includes("application/json")) {
        console.error("[v0] Invalid content-type:", contentType)
        throw new Error("Invalid response from server. Please try again.")
      }

      const data = await response.json()
      console.log("[v0] Signup response data:", data)

      if (!response.ok) {
        throw new Error(data.message || "Signup failed")
      }

      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      router.push("/dashboard/hospital")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Signup failed"
      console.error("[v0] Signup error:", errorMessage)
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-md sm:max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">HC</span>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-foreground">HealthConnect</span>
            </div>
          </Link>
        </div>

        <Card className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Create Account</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Healthcare providers only</p>
          </div>

          {/* Information Alert */}
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm text-foreground font-medium mb-2">Patient Account Creation</p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Patient accounts are created exclusively by healthcare providers through the admin dashboard. If you're a
              patient, please contact your healthcare facility.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-lg text-destructive text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4 sm:space-y-5">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground text-sm sm:text-base">Personal Information</h3>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm sm:text-base font-medium">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Dr. John Smith"
                  required
                  className="py-2 px-3 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm sm:text-base font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="py-2 px-3 text-base"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm sm:text-base font-medium">
                    Password *
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="py-2 px-3 text-base"
                  />
                  <p className="text-xs text-muted-foreground">Min 8 characters</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm sm:text-base font-medium">
                    Confirm Password *
                  </Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>
              </div>
            </div>

            {/* Healthcare Provider Details */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="font-semibold text-foreground text-sm sm:text-base">Healthcare Provider Details</h3>

              <div className="space-y-2">
                <Label htmlFor="hospitalName" className="text-sm sm:text-base font-medium">
                  Hospital/Clinic Name *
                </Label>
                <Input
                  id="hospitalName"
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleChange}
                  placeholder="Your Hospital or Clinic"
                  required
                  className="py-2 px-3 text-base"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber" className="text-sm sm:text-base font-medium">
                    License Number *
                  </Label>
                  <Input
                    id="licenseNumber"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    placeholder="License #"
                    required
                    className="py-2 px-3 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialization" className="text-sm sm:text-base font-medium">
                    Specialization (Optional)
                  </Label>
                  <select
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md text-base"
                  >
                    <option value="">Select specialization</option>
                    <option value="General Practice">General Practice</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Dentistry">Dentistry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm sm:text-base font-medium">
                  Contact Phone (Optional)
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
            </div>

            <Button type="submit" disabled={loading} className="w-full py-2 sm:py-3 text-base font-medium">
              {loading ? "Creating Account..." : "Create Provider Account"}
            </Button>
          </form>

          <div className="text-center text-muted-foreground text-xs sm:text-sm">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">
              Sign In
            </Link>
          </div>
        </Card>

        <p className="text-center text-muted-foreground text-xs mt-4 sm:mt-6 px-2">
          Only healthcare providers can sign up. Patient accounts are created by providers in the admin dashboard.
        </p>
      </div>
    </main>
  )
}
