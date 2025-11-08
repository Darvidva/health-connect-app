"use client"

import { useState, useEffect } from "react"

interface MobileMenuButtonProps {
  isOpen: boolean
  onClick: () => void
}

export function MobileMenuButton({ isOpen, onClick }: MobileMenuButtonProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <button
      className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg transition-all duration-300 bg-primary hover:bg-primary/90 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/50 pointer-events-auto"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-sidebar"
    >
      <div className="w-6 h-6 flex flex-col justify-center gap-1.5 text-white">
        <svg
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? "hidden" : "block"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? "block" : "hidden"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    </button>
  )
}
