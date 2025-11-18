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

    // If user is a patient, get doctors from their hospital
    if (user.role === "PATIENT") {
      const patient = await prisma.patient.findUnique({
        where: { userId: user.id },
        include: {
          appointments: {
            include: {
              hospital: {
                include: {
                  user: {
                    select: { id: true, name: true, email: true, role: true },
                  },
                },
              },
            },
          },
        },
      })

      if (!patient) {
        return NextResponse.json({ doctors: [] })
      }

      // Get unique hospitals from appointments
      const hospitalIds = new Set<string>()
      patient.appointments.forEach((apt) => {
        if (apt.hospitalId) {
          hospitalIds.add(apt.hospitalId)
        }
      })

      // Get all doctors (users with DOCTOR role) from those hospitals
      const hospitals = await prisma.hospital.findMany({
        where: {
          id: { in: Array.from(hospitalIds) },
        },
        include: {
          user: {
            select: { id: true, name: true, email: true, role: true },
          },
        },
      })

      // Format doctors with their hospital info
      const doctors = hospitals
        .filter((h) => h.user.role === "DOCTOR")
        .map((h) => ({
          id: h.user.id,
          name: h.user.name || "Unknown Doctor",
          email: h.user.email,
          hospitalName: h.hospitalName,
          specialization: h.specialization || "General Practice",
        }))

      return NextResponse.json({ doctors })
    }

    // If user is a doctor, return empty (doctors don't need to see other doctors as contacts)
    return NextResponse.json({ doctors: [] })
  } catch (error) {
    console.error("[GET /api/doctors]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

