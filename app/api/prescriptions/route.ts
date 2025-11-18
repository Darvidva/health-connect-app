import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/serverAuth"
import { prisma } from "@/lib/prisma"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if this user is a hospital
    const hospital = await prisma.hospital.findUnique({
      where: { userId: user.id },
    })

    if (hospital) {
      // Hospital user - fetch all prescriptions for their hospital
      const prescriptions = await prisma.prescription.findMany({
        where: { hospitalId: hospital.id },
        include: {
          patient: {
            include: {
              user: {
                select: { id: true, name: true, email: true },
              },
            },
          },
          hospital: {
            include: {
              user: {
                select: { id: true, name: true, email: true },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      })
      return NextResponse.json({ prescriptions })
    }

    // Patient user - resolve patient profile and fetch prescriptions
    const patient = await prisma.patient.findUnique({
      where: { userId: user.id },
    })

    if (!patient) {
      return NextResponse.json({ prescriptions: [] })
    }

    const prescriptions = await prisma.prescription.findMany({
      where: { patientId: patient.id },
      include: {
        patient: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
        hospital: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ prescriptions })
  } catch (error) {
    console.error("[GET /api/prescriptions]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { patientId, hospitalId, medicationName, dosage, frequency, duration, instructions, issueDate, expiryDate } = body

    if (!patientId || !hospitalId || !medicationName || !dosage) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const prescription = await prisma.prescription.create({
      data: {
        patientId,
        hospitalId,
        medicationName,
        dosage,
        frequency: frequency || "",
        duration: duration || "",
        instructions: instructions || "",
        issueDate: new Date(issueDate || new Date()),
        expiryDate: expiryDate ? new Date(expiryDate) : null,
      },
      include: {
        patient: true,
        hospital: true,
      },
    })

    return NextResponse.json(prescription, { status: 201 })
  } catch (error) {
    console.error("[POST /api/prescriptions]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
