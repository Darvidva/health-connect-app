import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Get conversations for user
    const conversations = [
      {
        id: "1",
        participantId: "doc-1",
        participantName: "Dr. Sarah Smith",
        participantRole: "General Practitioner",
        lastMessage: "Your blood pressure looks stable. Continue current medication.",
        lastMessageTime: new Date(),
        unreadCount: 0,
      },
    ]

    return NextResponse.json({ conversations })
  } catch (error) {
    console.error("Chat error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { conversationId, message } = await request.json()

    // Save message to database
    console.log("Saving message:", { conversationId, message })

    return NextResponse.json({
      id: Math.random().toString(),
      message,
      timestamp: new Date(),
    })
  } catch (error) {
    console.error("Chat error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
