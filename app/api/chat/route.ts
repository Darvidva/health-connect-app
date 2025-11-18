import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../lib/prisma"
import { getAuthenticatedUser } from "../../../lib/serverAuth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message, recipientId } = await request.json()

    if (!message || !recipientId) {
      return NextResponse.json({ error: "Message and recipientId are required" }, { status: 400 })
    }

    // Verify recipient exists
    const recipient = await prisma.user.findUnique({ where: { id: recipientId } })
    if (!recipient) {
      return NextResponse.json({ error: "Recipient not found" }, { status: 404 })
    }

    // Create chat message
    const chat = await prisma.chat.create({
      data: {
        doctorId: caller.role === "DOCTOR" ? caller.id : recipientId,
        patientId: caller.role === "PATIENT" ? caller.id : recipientId,
        message,
      },
    })

    console.log("[v0] Chat message saved:", chat)

    return NextResponse.json(
      {
        id: chat.id,
        message: chat.message,
        createdAt: chat.createdAt,
        sender: caller.id,
        recipient: recipientId,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[v0] Chat POST error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { error: errorMessage },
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

    const searchParams = request.nextUrl.searchParams
    const recipientId = searchParams.get("recipientId")

    if (!recipientId) {
      return NextResponse.json({ error: "Recipient ID is required" }, { status: 400 })
    }

    // Fetch chat messages between caller and recipient
    const messages = await prisma.chat.findMany({
      where: {
        OR: [
          {
            doctorId: caller.id,
            patientId: recipientId,
          },
          {
            doctorId: recipientId,
            patientId: caller.id,
          },
        ],
      },
      orderBy: { createdAt: "asc" },
      take: 100,
    })

    return NextResponse.json({ messages }, { status: 200 })
  } catch (error) {
    console.error("[v0] Chat GET error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
