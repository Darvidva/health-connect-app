import { type NextRequest, NextResponse } from "next/server"
import { generateToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Signup request received")

    let body
    try {
      body = await request.json()
    } catch (parseError) {
      console.error("[v0] JSON parse error:", parseError)
      return NextResponse.json(
        { message: "Invalid request format. Please send valid JSON." },
        { status: 400, headers: { "Content-Type": "application/json" } },
      )
    }

    const { email, password, name, role, hospitalName, licenseNumber, specialization, phone } = body

    if (!email || !password || !name) {
      return NextResponse.json(
        { message: "Email, password, and name are required" },
        { status: 400, headers: { "Content-Type": "application/json" } },
      )
    }

    if (role === "PATIENT") {
      return NextResponse.json(
        {
          message:
            "Patient accounts can only be created by healthcare providers. Please contact your hospital or clinic.",
        },
        { status: 403, headers: { "Content-Type": "application/json" } },
      )
    }

    if (!hospitalName || !licenseNumber) {
      return NextResponse.json(
        { message: "Hospital name and license number are required for healthcare provider registration" },
        { status: 400, headers: { "Content-Type": "application/json" } },
      )
    }

    const token = generateToken({
      userId: Math.random().toString(),
      email,
      role: "DOCTOR",
    })

    console.log("[v0] Signup successful for provider:", email)

    return NextResponse.json(
      {
        token,
        user: {
          id: Math.random().toString(),
          email,
          name,
          role: "DOCTOR",
          hospitalName,
          specialization: specialization || "General Practice",
        },
      },
      { status: 200, headers: { "Content-Type": "application/json" } },
    )
  } catch (error) {
    console.error("[v0] Signup error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { message: errorMessage },
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}
