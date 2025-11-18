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
    const patientId = searchParams.get("patientId") || user.id

    // Verify user has access to this patient's records
    if (patientId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const records = await prisma.medicalRecord.findMany({
      where: { patientId },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ records })
  } catch (error) {
    console.error("[GET /api/medical-records]", error)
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
    const { patientId, recordType, title, description, resultValue, recordDate } = body

    if (!patientId || !recordType || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Verify user has access
    if (patientId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const record = await prisma.medicalRecord.create({
      data: {
        patientId,
        recordType,
        title,
        description: description || "",
        resultValue: resultValue || "",
        recordDate: recordDate ? new Date(recordDate) : new Date(),
      },
    })

    return NextResponse.json(record, { status: 201 })
  } catch (error) {
    console.error("[POST /api/medical-records]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
