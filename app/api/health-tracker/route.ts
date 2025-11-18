import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../lib/prisma"
import { getAuthenticatedUser } from "../../../lib/serverAuth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

// GET - Fetch health records for a patient
export async function GET(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const patientId = searchParams.get("patientId")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    // Build query filter
    const dateFilter: any = {}
    if (startDate) {
      dateFilter.gte = new Date(startDate)
    }
    if (endDate) {
      dateFilter.lte = new Date(endDate)
    }

    // Fetch health records from Prisma
    const records = await prisma.healthRecord.findMany({
      where: {
        patientId,
        ...(Object.keys(dateFilter).length > 0 && { createdAt: dateFilter }),
      },
      orderBy: { createdAt: "desc" },
      take: 100, // limit to 100 records
    })

    return NextResponse.json({ records }, { status: 200 })
  } catch (error) {
    console.error("[v0] Health tracker GET error:", error)
    return NextResponse.json({ error: "Failed to fetch health records" }, { status: 500 })
  }
}

// POST - Create a new health record
export async function POST(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { patientId, bloodPressureSystolic, bloodPressureDiastolic, bloodSugar, heartRate, weight, notes } = body

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    // Verify patient exists
    const patient = await prisma.patient.findUnique({ where: { id: patientId } })
    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    // Create health record
    const record = await prisma.healthRecord.create({
      data: {
        patientId,
        bloodPressureSystolic: bloodPressureSystolic || null,
        bloodPressureDiastolic: bloodPressureDiastolic || null,
        bloodSugar: bloodSugar || null,
        heartRate: heartRate || null,
        weight: weight || null,
        notes: notes || null,
      },
    })

    console.log("[v0] New health record created:", record)

    return NextResponse.json({ record }, { status: 201 })
  } catch (error) {
    console.error("[v0] Health tracker POST error:", error)
    return NextResponse.json({ error: "Failed to create health record" }, { status: 500 })
  }
}
