import { NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../lib/prisma"
import { hashPassword } from "../../../lib/auth"
import { getAuthenticatedUser } from "../../../lib/serverAuth"
import { randomBytes } from "crypto"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only hospital/doctor/admin can create patients
    if (!["DOCTOR", "ADMIN", "HOSPITAL"].includes(caller.role)) {
      return NextResponse.json(
        { error: "Forbidden: only doctors/admins can create patients" },
        { status: 403 }
      )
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

    // Check if email already exists
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 })
    }

  // Generate a temporary password for the patient account and hash it.
    // Return the plain password ONLY in the POST response (creation only, one-time display in modal)
    // so hospital staff can securely share it with the patient. Do not log or cache it.
    const tempPassword = randomBytes(9).toString("base64url")
    const hashedPassword = await hashPassword(tempPassword)

    // Create user first
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "PATIENT",
      },
    })

    // Then create patient record linked to user
    const patient = await prisma.patient.create({
      data: {
        userId: user.id,
        phone: phone || null,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        bloodType: bloodType || null,
        medicalConditions: medicalConditions || null,
        allergies: allergies || null,
      },
    })

    console.log("Patient created successfully:", { user, patient })

    // Return the temporary password ONLY during creation (POST), displayed in modal
    // This is secure because it's only shown once to authenticated hospital staff
    return NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        patient: {
          id: patient.id,
          phone: patient.phone,
          bloodType: patient.bloodType,
          medicalConditions: patient.medicalConditions,
          allergies: patient.allergies,
        },
        tempPassword: tempPassword, // One-time display in modal only
        message: "Patient account created.",
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating patient:", error)
    return NextResponse.json(
      { error: "Server error creating patient", details: String(error) },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (caller.role === "DOCTOR" || caller.role === "ADMIN") {
      // Find the hospital associated with the doctor
      const hospital = await prisma.hospital.findUnique({
        where: { userId: caller.id },
      })

      if (!hospital) {
        return NextResponse.json({ patients: [] }, { status: 200 })
      }

      // Find all patient IDs that have appointments or prescriptions with this hospital
      const appointmentPatientIds = (
        await prisma.appointment.findMany({
          where: { hospitalId: hospital.id },
          select: { patientId: true },
          distinct: ["patientId"],
        })
      ).map((apt) => apt.patientId)

      const prescriptionPatientIds = (
        await prisma.prescription.findMany({
          where: { hospitalId: hospital.id },
          select: { patientId: true },
          distinct: ["patientId"],
        })
      ).map((presc) => presc.patientId)

      // Combine and get unique patient IDs
      const patientIds = [...new Set([...appointmentPatientIds, ...prescriptionPatientIds])]

      if (patientIds.length === 0) {
        return NextResponse.json({ patients: [] }, { status: 200 })
      }

      // Fetch only patients registered under this hospital
      const patients = await prisma.patient.findMany({
        where: {
          id: { in: patientIds },
        },
        include: {
          user: {
            select: { id: true, name: true, email: true, role: true },
          },
        },
      })

      return NextResponse.json({ patients }, { status: 200 })
    }

    // For patients, return empty array (patients don't need to see other patients)
    return NextResponse.json({ patients: [] }, { status: 200 })
  } catch (error) {
    console.error("Error fetching patients:", error)
    return NextResponse.json({ error: "Server error fetching patients" }, { status: 500 })
  }
}
