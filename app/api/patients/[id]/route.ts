import { NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../../lib/prisma"
import { getAuthenticatedUser } from "../../../../lib/serverAuth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest, context: any) {
  try {
    const params = typeof context?.params?.then === "function" ? await context.params : context?.params
    const patientId = params?.id

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    // Fetch patient with user details
    const patient = await prisma.patient.findUnique({
      where: { id: patientId },
      include: {
        user: {
          select: { id: true, name: true, email: true, role: true },
        },
      },
    })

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

export async function PUT(request: NextRequest, context: any) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const params = typeof context?.params?.then === "function" ? await context.params : context?.params
    const patientId = params?.id

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    const body = await request.json()
    const { name, email, phone, dateOfBirth, bloodType, medicalConditions, allergies } = body

    // Validation
    if (!name || !email || !medicalConditions) {
      return NextResponse.json(
        { error: "Name, email, and medicalConditions are required" },
        { status: 400 }
      )
    }

    // Check if patient exists
    const patient = await prisma.patient.findUnique({ where: { id: patientId } })
    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    // Update both User and Patient records
    const updatedUser = await prisma.user.update({
      where: { id: patient.userId },
      data: {
        name,
        email,
      },
    })

    const updatedPatient = await prisma.patient.update({
      where: { id: patientId },
      data: {
        phone: phone || null,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        bloodType: bloodType || null,
        medicalConditions: medicalConditions || null,
        allergies: allergies || null,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, role: true },
        },
      },
    })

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
