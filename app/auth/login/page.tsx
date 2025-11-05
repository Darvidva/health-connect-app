"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<"PATIENT" | "DOCTOR">("PATIENT")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      console.log("[v0] Attempting login with email:", email, "role:", role)

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      })

      console.log("[v0] Login response status:", response.status)

      const contentType = response.headers.get("content-type")
      if (!contentType?.includes("application/json")) {
        console.error("[v0] Invalid content-type:", contentType)
        throw new Error("Invalid response from server. Please try again.")
      }

      const data = await response.json()
      console.log("[v0] Login response data:", data)

      if (!response.ok) {
        throw new Error(data.message || "Login failed")
      }

      // Store token
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))

      // Redirect based on role
      router.push(role === "PATIENT" ? "/dashboard/patient" : "/dashboard/hospital")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed"
      console.error("[v0] Login error:", errorMessage)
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
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Sign in to your HealthConnect account</p>
          </div>

          {/* Role Selector */}
          <div className="flex gap-2 sm:gap-3 bg-secondary/50 p-1 rounded-lg">
            <button
              onClick={() => setRole("PATIENT")}
              className={`flex-1 py-2 px-2 sm:px-3 rounded font-medium transition-all text-xs sm:text-sm ${
                role === "PATIENT" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Patient
            </button>
            <button
              onClick={() => setRole("DOCTOR")}
              className={`flex-1 py-2 px-2 sm:px-3 rounded font-medium transition-all text-xs sm:text-sm ${
                role === "DOCTOR" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Provider
            </button>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-lg text-destructive text-xs sm:text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm sm:text-base font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="py-2 px-3 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm sm:text-base font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="py-2 px-3 text-base"
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full py-2 sm:py-3 text-base font-medium">
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <div className="text-center text-muted-foreground text-xs sm:text-sm">
            Don't have an account?{" "}
            <Link href="/auth/signup" className="text-primary hover:underline font-medium">
              {role === "PATIENT" ? "Contact your provider" : "Sign Up"}
            </Link>
          </div>
        </Card>

        <p className="text-center text-muted-foreground text-xs mt-4 sm:mt-6 px-2">
          {role === "PATIENT"
            ? "Patient accounts are created by healthcare providers."
            : "Healthcare providers can sign up for accounts."}
        </p>
      </div>
    </main>
  )
}
