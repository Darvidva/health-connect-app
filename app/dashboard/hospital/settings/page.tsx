"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react"

export default function HospitalSettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [hospital, setHospital] = useState<any>(null)
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  })
  const [changingPassword, setChangingPassword] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "DOCTOR") {
      router.push("/auth/login")
      return
    }

    setUser(parsedUser)
    setLoading(false)
  }, [router])

  useEffect(() => {
    if (user?.id) {
      fetchHospitalData()
    }
  }, [user?.id])

  const fetchHospitalData = async () => {
    try {
      const res = await fetch("/api/hospitals", { credentials: "include" })
      if (res.ok) {
        const data = await res.json()
        const hospitals = data.hospitals || []
        // Find hospital associated with current user
        const userHospital = hospitals.find((h: any) => h.userId === user?.id)
        setHospital(userHospital)
      }
    } catch (err) {
      console.error("Failed to fetch hospital data:", err)
    }
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError(null)
    setPasswordSuccess(false)

    if (passwords.next !== passwords.confirm) {
      setPasswordError("New passwords do not match")
      return
    }

    if (passwords.next.length < 6) {
      setPasswordError("Password must be at least 6 characters")
      return
    }

    try {
      setChangingPassword(true)
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          currentPassword: passwords.current,
          newPassword: passwords.next,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setPasswordError(data.error || "Failed to change password")
        return
      }

      setPasswordSuccess(true)
      setPasswords({ current: "", next: "", confirm: "" })
      setTimeout(() => setPasswordSuccess(false), 3000)
    } catch (err) {
      setPasswordError("An error occurred. Please try again.")
    } finally {
      setChangingPassword(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <HospitalSidebar />
        <main className="flex-1 flex items-center justify-center">Loading...</main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-slate-50 flex-col md:flex-row">
      <HospitalSidebar />

      <main className="flex-1 overflow-auto pb-10 md:pl-0 pt-16 md:pt-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
          <div>
            <Link href="/dashboard/hospital">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
            <p className="text-slate-600 mt-1">Manage your account and preferences</p>
          </div>

          {/* Account Information */}
          <Card className="p-6 border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Account Information</h2>
            <div className="space-y-4">
              <div>
                <Label className="text-sm text-slate-500">Name</Label>
                <p className="text-base font-medium text-slate-900 mt-1">{user?.name || "Not set"}</p>
              </div>
              <div>
                <Label className="text-sm text-slate-500">Email</Label>
                <p className="text-base font-medium text-slate-900 mt-1">{user?.email || "Not set"}</p>
              </div>
              {hospital && (
                <>
                  <div>
                    <Label className="text-sm text-slate-500">Hospital Name</Label>
                    <p className="text-base font-medium text-slate-900 mt-1">{hospital.hospitalName || "Not set"}</p>
                  </div>
                  {hospital.specialization && (
                    <div>
                      <Label className="text-sm text-slate-500">Specialization</Label>
                      <p className="text-base font-medium text-slate-900 mt-1">{hospital.specialization}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </Card>

          {/* Change Password */}
          <Card className="p-6 border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Change Password</h2>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <Label htmlFor="currentPassword" className="text-sm font-medium">
                  Current Password
                </Label>
                <Input
                  id="currentPassword"
                  type="password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="newPassword" className="text-sm font-medium">
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={passwords.next}
                  onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                  required
                  minLength={6}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Must be at least 6 characters</p>
              </div>
              <div>
                <Label htmlFor="confirmPassword" className="text-sm font-medium">
                  Confirm New Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  required
                  minLength={6}
                  className="mt-1"
                />
              </div>

              {passwordError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  <XCircle className="w-4 h-4" />
                  {passwordError}
                </div>
              )}

              {passwordSuccess && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Password changed successfully!
                </div>
              )}

              <Button type="submit" disabled={changingPassword} className="w-full sm:w-auto">
                {changingPassword ? "Changing..." : "Change Password"}
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}

