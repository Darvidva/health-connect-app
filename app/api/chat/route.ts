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
    const mode = searchParams.get("mode") || "messages" // "messages" or "conversations"

    if (mode === "conversations") {
      // Fetch list of unique participants (conversations)
      const chats = await prisma.chat.findMany({
        where: {
          OR: [
            { doctorId: caller.id },
            { patientId: caller.id },
          ],
        },
        include: {
          doctor: { select: { id: true, name: true, role: true } },
          patient: { select: { id: true, name: true, role: true } },
        },
        orderBy: { createdAt: "desc" },
      })

      // Group by unique participant and get the last message for each
      const conversationMap = new Map<
        string,
        {
          id: string
          participantId: string
          participantName: string
          participantRole: string
          lastMessage: string
          lastMessageTime: string
          unreadCount: number
        }
      >()

      for (const chat of chats) {
        const otherParty = caller.role === "DOCTOR" ? chat.patient : chat.doctor
        const key = otherParty.id

        if (!conversationMap.has(key)) {
          // Count unread messages for this participant
          const unreadCount = await prisma.chat.count({
            where: {
              isRead: false,
              OR: [
                {
                  doctorId: caller.id,
                  patientId: otherParty.id,
                },
                {
                  doctorId: otherParty.id,
                  patientId: caller.id,
                },
              ],
            },
          })

          conversationMap.set(key, {
            id: key,
            participantId: otherParty.id,
            participantName: otherParty.name || "Unknown",
            participantRole: otherParty.role === "DOCTOR" ? "Doctor" : "Patient",
            lastMessage: chat.message,
            lastMessageTime: formatRelativeTime(chat.createdAt),
            unreadCount,
          })
        }
      }

      const conversations = Array.from(conversationMap.values())
      return NextResponse.json({ conversations }, { status: 200 })
    } else {
      // Fetch chat messages for specific recipient (existing behavior)
      if (!recipientId) {
        return NextResponse.json({ error: "Recipient ID is required for messages mode" }, { status: 400 })
      }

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
        include: {
          doctor: { select: { id: true, name: true } },
          patient: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: "asc" },
        take: 100,
      })

      // Mark messages as read
      await prisma.chat.updateMany({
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
          isRead: false,
        },
        data: { isRead: true },
      })

      const formattedMessages = messages.map((msg) => {
        // Determine if the current caller sent this message
        const isSender = (caller.role === "DOCTOR" && msg.doctorId === caller.id) || 
                        (caller.role === "PATIENT" && msg.patientId === caller.id)
        
        // Get the other party's name for display
        let otherPartyName = "Unknown"
        if (caller.role === "DOCTOR") {
          otherPartyName = msg.patient?.name || "Patient"
        } else {
          otherPartyName = msg.doctor?.name || "Doctor"
        }
        
        return {
          id: msg.id,
          sender: isSender ? "user" : "other",
          senderName: isSender ? (caller.name || "You") : otherPartyName,
          text: msg.message,
          timestamp: new Date(msg.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          isRead: msg.isRead,
        }
      })

      return NextResponse.json({ messages: formattedMessages }, { status: 200 })
    }
  } catch (error) {
    console.error("[v0] Chat GET error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}
