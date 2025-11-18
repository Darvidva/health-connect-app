import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { hashPassword, signToken } from "@/lib/auth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, role, hospitalName, licenseNumber, specialization, phone } = body

    if (!email || !password || !name) {
      return NextResponse.json({ message: "Email, password, and name are required" }, { status: 400 })
    }

    if (role === "PATIENT") {
      return NextResponse.json(
        { message: "Patient accounts can only be created by healthcare providers." },
        { status: 403 },
      )
    }

    if (!hospitalName || !licenseNumber) {
      return NextResponse.json({ message: "Hospital name and license number are required" }, { status: 400 })
    }

    // Check existing user
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return NextResponse.json({ message: "Email already in use" }, { status: 409 })

    const hashed = await hashPassword(password)
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: role || "DOCTOR" },
      select: { id: true, name: true, email: true, role: true },
    })

    // create hospital linked to user
    await prisma.hospital.create({
      data: {
        userId: user.id,
        hospitalName,
        licenseNumber,
        specialization,
        phone,
      },
    })

    const token = signToken({ sub: user.id, email: user.email, role: user.role })

    const res = NextResponse.json({ user })
    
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
    console.error("Signup error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
