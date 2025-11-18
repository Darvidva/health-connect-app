import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/serverAuth"
import { prisma } from "@/lib/prisma"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest, context: any) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const log = await prisma.medicationLog.findUnique({
      where: { id: context.params.id },
      include: { prescription: true },
    })

    if (!log) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    if (log.patientId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    return NextResponse.json(log)
  } catch (error) {
    console.error("[GET /api/medication-logs/{id}]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, context: any) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const log = await prisma.medicationLog.findUnique({
      where: { id: context.params.id },
    })

    if (!log) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    if (log.patientId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const { takenStatus, notes } = body

    const updated = await prisma.medicationLog.update({
      where: { id: context.params.id },
      data: {
        takenStatus: takenStatus ?? undefined,
        notes: notes ?? undefined,
      },
      include: { prescription: true },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error("[PATCH /api/medication-logs/{id}]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, context: any) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const log = await prisma.medicationLog.findUnique({
      where: { id: context.params.id },
    })

    if (!log) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    if (log.patientId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await prisma.medicationLog.delete({
      where: { id: context.params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[DELETE /api/medication-logs/{id}]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
