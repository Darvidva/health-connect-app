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

    const hospitals = await prisma.hospital.findMany({
      select: {
        id: true,
        hospitalName: true,
        licenseNumber: true,
        specialization: true,
        phone: true,
        address: true,
      },
    })

    return NextResponse.json({ hospitals })
  } catch (error) {
    console.error("[GET /api/hospitals]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
