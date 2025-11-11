import { NextRequest, NextResponse } from "next/server"

// In-memory storage for patients (replace with database later)
const patients: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { name, email, phone, dateOfBirth, bloodType, condition, allergies } = body

    // Validation
    if (!name || !email || !condition) {
      return NextResponse.json(
        { error: "Name, email, and condition are required" },
        { status: 400 }
      )
    }

    // Create new patient record
    const newPatient = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone: phone || null,
      dateOfBirth: dateOfBirth || null,
      bloodType: bloodType || null,
      condition,
      allergies: allergies || null,
      createdAt: new Date().toISOString(),
      status: "active",
    }

    // Store patient (in production, save to database)
    patients.push(newPatient)

    console.log("[v0] Patient created:", newPatient)

    return NextResponse.json(newPatient, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating patient:", error)
    return NextResponse.json(
      { error: "Failed to create patient" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Return all patients
    return NextResponse.json(patients, { status: 200 })
  } catch (error) {
    console.error("[v0] Error fetching patients:", error)
    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    )
  }
}
