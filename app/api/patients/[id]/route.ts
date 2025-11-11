import { NextRequest, NextResponse } from "next/server"

// In-memory storage for patients (replace with database later)
let patients: any[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@email.com",
    phone: "(555) 123-4567",
    dateOfBirth: "1962-05-15",
    bloodType: "O+",
    condition: "Diabetes",
    allergies: "Penicillin",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael@email.com",
    phone: "(555) 234-5678",
    dateOfBirth: "1966-08-22",
    bloodType: "A+",
    condition: "Hypertension",
    allergies: "None",
    status: "active",
    createdAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const patientId = params.id

    const patient = patients.find((p) => p.id === patientId)
    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    return NextResponse.json(patient, { status: 200 })
  } catch (error) {
    console.error("[v0] Error fetching patient:", error)
    return NextResponse.json(
      { error: "Failed to fetch patient" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const patientId = params.id
    const body = await request.json()

    const { name, email, phone, dateOfBirth, bloodType, condition, allergies } = body

    // Validation
    if (!name || !email || !condition) {
      return NextResponse.json(
        { error: "Name, email, and condition are required" },
        { status: 400 }
      )
    }

    // Find and update patient
    const patientIndex = patients.findIndex((p) => p.id === patientId)
    if (patientIndex === -1) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    const updatedPatient = {
      ...patients[patientIndex],
      name,
      email,
      phone: phone || null,
      dateOfBirth: dateOfBirth || null,
      bloodType: bloodType || null,
      condition,
      allergies: allergies || null,
      updatedAt: new Date().toISOString(),
    }

    patients[patientIndex] = updatedPatient

    console.log("[v0] Patient updated:", updatedPatient)

    return NextResponse.json(updatedPatient, { status: 200 })
  } catch (error) {
    console.error("[v0] Error updating patient:", error)
    return NextResponse.json(
      { error: "Failed to update patient" },
      { status: 500 }
    )
  }
}
