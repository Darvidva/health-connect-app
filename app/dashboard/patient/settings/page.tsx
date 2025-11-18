"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type PatientProfile = {
  id: string
  phone?: string | null
  allergies?: string | null
  medicalConditions?: string | null
  user?: {
    id: string
    name?: string | null
    email?: string | null
  }
}

export default function PatientSettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<PatientProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message?: string }>({ type: "idle" })
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" })
  const [submitting, setSubmitting] = useState(false)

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
  }, [router])

  useEffect(() => {
    if (!user) return
    let cancelled = false

    const loadProfile = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/patients", { credentials: "include" })
        if (res.status === 401) {
          router.push("/auth/login")
          return
        }
        const data = await res.json()
        if (!cancelled) {
          const found = data?.patients?.find((p: PatientProfile) => p.user?.id === user.id) ?? null
          setProfile(found)
        }
      } catch (error) {
        console.error("[Settings] failed to load profile", error)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadProfile()
    return () => {
      cancelled = true
    }
  }, [router, user])

  const handlePasswordChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (passwords.next.length < 8) {
      setStatus({ type: "error", message: "New password must be at least 8 characters long." })
      return
    }
    if (passwords.next !== passwords.confirm) {
      setStatus({ type: "error", message: "New passwords do not match." })
      return
    }

    try {
      setSubmitting(true)
      setStatus({ type: "idle" })
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          currentPassword: passwords.current,
          newPassword: passwords.next,
        }),
      })

      if (res.status === 401) {
        router.push("/auth/login")
        return
      }

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error || "Unable to update password")
      }

      setStatus({ type: "success", message: "Password updated successfully." })
      setPasswords({ current: "", next: "", confirm: "" })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update password."
      setStatus({ type: "error", message })
    } finally {
      setSubmitting(false)
    }
  }

  if (!user || loading) {
    return <div className="flex items-center justify-center min-h-screen bg-background">Loading settings...</div>
  }

  return (
    <div className="flex min-h-screen bg-background flex-col md:flex-row">
      <PatientSidebar />

      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground">Review your account details and update your password.</p>
          </div>

          <Card className="p-6 space-y-4">
            <div>
              <h2 className="text-xl font-semibold">Account details</h2>
              <p className="text-sm text-muted-foreground">Information synced from your profile.</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="text-lg font-medium">{profile?.user?.name || user.name}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-lg font-medium">{profile?.user?.email || user.email}</p>
            </div>
            {profile?.phone && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-lg font-medium">{profile.phone}</p>
              </div>
            )}
            {profile?.medicalConditions && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Primary conditions</p>
                <p className="text-lg font-medium">{profile.medicalConditions}</p>
              </div>
            )}
          </Card>

          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Change password</h2>
              <p className="text-sm text-muted-foreground">
                Choose a strong password that you haven’t used on HealthConnect before.
              </p>
            </div>
            <form className="space-y-4" onSubmit={handlePasswordChange}>
              <div className="space-y-2">
                <Label htmlFor="current-password">Current password</Label>
                <Input
                  id="current-password"
                  type="password"
                  autoComplete="current-password"
                  value={passwords.current}
                  onChange={(e) => setPasswords((prev) => ({ ...prev, current: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  value={passwords.next}
                  onChange={(e) => setPasswords((prev) => ({ ...prev, next: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords((prev) => ({ ...prev, confirm: e.target.value }))}
                  required
                />
              </div>

              {status.type !== "idle" && (
                <div
                  className={`text-sm rounded-md p-3 ${
                    status.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                      : "bg-amber-50 border border-amber-200 text-amber-900"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="flex justify-end">
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Updating..." : "Update password"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}

