import { type NextRequest, NextResponse } from "next/server"
import { generateToken, verifyPassword } from "@/lib/auth"

// Mock database - replace with real database
const mockUsers = [
  {
    id: "1",
    email: "patient@demo.com",
    password: Buffer.from("password123").toString("base64"),
    role: "PATIENT",
    name: "John Doe",
  },
  {
    id: "2",
    email: "doctor@demo.com",
    password: Buffer.from("password123").toString("base64"),
    role: "DOCTOR",
    name: "Dr. Smith",
  },
]

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Login request received")

    let body
    try {
      body = await request.json()
    } catch (parseError) {
      console.error("[v0] JSON parse error:", parseError)
      return NextResponse.json({ message: "Invalid request format. Please send valid JSON." }, { status: 400 })
    }

    const { email, password, role } = body

    console.log("[v0] Login attempt for email:", email, "role:", role)

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400, headers: { "Content-Type": "application/json" } },
      )
    }

    // Find user
    const user = mockUsers.find((u) => u.email === email && u.role === role)

    if (!user || !verifyPassword(password, user.password)) {
      console.log("[v0] Login failed: invalid credentials")
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401, headers: { "Content-Type": "application/json" } },
      )
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role as "PATIENT" | "DOCTOR",
    })

    console.log("[v0] Login successful for:", email)

    return NextResponse.json(
      {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { status: 200, headers: { "Content-Type": "application/json" } },
    )
  } catch (error) {
    console.error("[v0] Login error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { message: errorMessage },
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}
