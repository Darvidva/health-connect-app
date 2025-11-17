import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/serverAuth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const appointments = await prisma.appointment.findMany({
      where: {
        patientId: user.id,
      },
      include: {
        patient: true,
        hospital: true,
      },
      orderBy: { appointmentDate: "desc" },
    })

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
