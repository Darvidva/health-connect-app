import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyPassword, signToken } from "@/lib/auth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) return NextResponse.json({ message: "Email and password are required" }, { status: 400 })

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })

    const ok = await verifyPassword(password, user.password)
    if (!ok) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })

    const token = signToken({ sub: user.id, email: user.email, role: user.role })

    const res = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } })
    
    // Determine if running on production (Vercel uses HTTPS)
    const isProduction = process.env.NODE_ENV === "production"
    const isSecure = isProduction || process.env.NEXT_PUBLIC_API_URL?.startsWith("https")

    res.cookies.set({
      name: "hc_token",
      value: token,
      httpOnly: true,
      secure: isSecure, // true on Vercel (HTTPS), false on localhost (HTTP)
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 4, // 4 hours
    })
    return res
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
