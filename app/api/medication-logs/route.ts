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

    const searchParams = request.nextUrl.searchParams
    const date = searchParams.get("date")

    let whereClause: any = { patientId: user.id }

    if (date) {
      const startOfDay = new Date(date)
      startOfDay.setHours(0, 0, 0, 0)
      const endOfDay = new Date(date)
      endOfDay.setHours(23, 59, 59, 999)

      whereClause.takenAt = {
        gte: startOfDay,
        lte: endOfDay,
      }
    }

    const logs = await prisma.medicationLog.findMany({
      where: whereClause,
      include: { prescription: true },
      orderBy: { takenAt: "desc" },
    })

    return NextResponse.json({ logs })
  } catch (error) {
    console.error("[GET /api/medication-logs]", error)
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
    const { prescriptionId, takenStatus, takenAt, notes } = body

    if (!prescriptionId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const log = await prisma.medicationLog.create({
      data: {
        prescriptionId,
        patientId: user.id,
        takenStatus: takenStatus ?? false,
        takenAt: takenAt ? new Date(takenAt) : new Date(),
        notes: notes || "",
      },
      include: { prescription: true },
    })

    return NextResponse.json(log, { status: 201 })
  } catch (error) {
    console.error("[POST /api/medication-logs]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
