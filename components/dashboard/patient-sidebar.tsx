"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function PatientSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/auth/login")
  }

  const navItems = [
    { href: "/dashboard/patient", label: "Dashboard", icon: "📊" },
    { href: "/dashboard/patient/medical-history", label: "Medical History", icon: "📋" },
    { href: "/dashboard/patient/prescriptions", label: "Prescriptions", icon: "💊" },
    { href: "/dashboard/patient/appointments", label: "Appointments", icon: "📅" },
    { href: "/dashboard/patient/medication-tracker", label: "Medication Tracker", icon: "⏰" },
    { href: "/chat", label: "Messages", icon: "💬" },
    { href: "/dashboard/patient/settings", label: "Settings", icon: "⚙️" },
  ]

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col">
      {/* Logo */}
      <Link href="/dashboard/patient" className="p-6 flex items-center gap-3 hover:opacity-80">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-white font-bold">HC</span>
        </div>
        <h1 className="text-lg font-bold text-sidebar-foreground">HealthConnect</h1>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? "default" : "ghost"}
              className="w-full justify-start text-base py-2 px-4"
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-border space-y-3">
        <Button variant="outline" className="w-full text-base py-2 bg-transparent" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </aside>
  )
}
