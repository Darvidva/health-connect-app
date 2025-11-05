"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  FileText,
  Pill,
  Calendar,
  Clock,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

export function PatientSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/auth/login")
  }

  const navItems = [
    { href: "/dashboard/patient", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/patient/medical-history", label: "Medical History", icon: FileText },
    { href: "/dashboard/patient/prescriptions", label: "Prescriptions", icon: Pill },
    { href: "/dashboard/patient/appointments", label: "Appointments", icon: Calendar },
    { href: "/dashboard/patient/medication-tracker", label: "Medication Tracker", icon: Clock },
    { href: "/chat", label: "Messages", icon: MessageCircle },
    { href: "/dashboard/patient/settings", label: "Settings", icon: Settings },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed top-4 left-4 z-40 md:hidden bg-primary text-primary-foreground p-2 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen border-r border-border bg-sidebar flex flex-col transition-all duration-300 z-30 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <Link
          href="/dashboard/patient"
          className="p-6 flex items-center gap-3 hover:opacity-80"
          onClick={() => setIsOpen(false)}
        >
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">HC</span>
          </div>
          <h1 className="text-lg font-bold text-sidebar-foreground hidden sm:block">HealthConnect</h1>
        </Link>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const IconComponent = item.icon
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <Button
                  variant={pathname === item.href ? "default" : "ghost"}
                  className="w-full justify-start text-sm sm:text-base py-2 px-4"
                >
                  <IconComponent className="w-5 h-5 mr-2 flex-shrink-0" />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.label.charAt(0)}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-border space-y-3">
          <Button variant="outline" className="w-full text-sm sm:text-base py-2 bg-transparent" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-2" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
