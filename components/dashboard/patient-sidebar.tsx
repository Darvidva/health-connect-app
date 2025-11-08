"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MobileMenuButton } from "@/components/ui/mobile-menu-button"
import { useState, useEffect } from "react"
import { LayoutDashboard, FileText, Pill, Calendar, Clock, MessageCircle, Settings, LogOut } from "lucide-react"

export function PatientSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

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

  if (!isMounted) {
    return null
  }

  return (
    <>
      <MobileMenuButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />

      {/* Sidebar */}
      <aside
        id="mobile-sidebar"
        className={`fixed md:relative top-0 left-0 w-64 h-screen border-r border-border bg-sidebar flex flex-col transition-transform duration-300 ease-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <Link
          href="/dashboard/patient"
          className="p-6 flex items-center gap-3 hover:opacity-80 transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">HC</span>
          </div>
          <h1 className="text-lg font-bold text-sidebar-foreground hidden sm:block truncate">HealthConnect</h1>
        </Link>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start text-sm sm:text-base py-2 px-4 transition-colors"
                  title={item.label}
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-border space-y-3">
          <Button
            variant="outline"
            className="w-full text-sm sm:text-base py-2 px-4 bg-transparent hover:bg-destructive hover:text-destructive-foreground transition-colors"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
          role="presentation"
        />
      )}
    </>
  )
}
