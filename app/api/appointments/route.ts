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

    let appointments
    
    // If user is a patient, fetch their appointments
    if (user.role === "PATIENT") {
      const patient = await prisma.patient.findUnique({
        where: { userId: user.id },
      })
      
      if (!patient) {
        return NextResponse.json({ appointments: [] })
      }
      
      appointments = await prisma.appointment.findMany({
        where: {
          patientId: patient.id,
        },
        include: {
          patient: {
            include: {
              user: {
                select: { id: true, name: true, email: true },
              },
            },
          },
          hospital: true,
        },
        orderBy: { appointmentDate: "desc" },
      })
    } else if (user.role === "DOCTOR" || user.role === "ADMIN") {
      // If user is a doctor/hospital, fetch all appointments for their hospital
      const hospital = await prisma.hospital.findUnique({
        where: { userId: user.id },
      })
      
      if (!hospital) {
        return NextResponse.json({ appointments: [] })
      }
      
      appointments = await prisma.appointment.findMany({
        where: {
          hospitalId: hospital.id,
        },
        include: {
          patient: {
            include: {
              user: {
                select: { id: true, name: true, email: true },
              },
            },
          },
          hospital: true,
        },
        orderBy: { appointmentDate: "desc" },
      })
    } else {
      return NextResponse.json({ appointments: [] })
    }

    return NextResponse.json({ appointments })
  } catch (error) {
    console.error("[GET /api/appointments]", error)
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
    const { patientId, appointmentDate, appointmentTime, reason, status = "SCHEDULED", hospitalId } = body

    if (!patientId || !appointmentDate || !appointmentTime || !hospitalId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        reason: reason || "",
        status,
        hospitalId,
      },
      include: {
        patient: true,
        hospital: true,
      },
    })

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error("[POST /api/appointments]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
