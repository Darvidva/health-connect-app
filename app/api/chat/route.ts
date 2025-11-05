import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId } = await request.json()

    // Mock response - replace with real implementation
    return NextResponse.json(
      {
        id: Math.random().toString(),
        message: "Message received. This is a mock response.",
        conversationId,
        timestamp: new Date(),
      },
      { status: 200, headers: { "Content-Type": "application/json" } },
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { message: errorMessage },
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}
