import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../../lib/prisma"
import { getAuthenticatedUser } from "../../../../lib/serverAuth"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { patientId, message, contactIds } = await request.json()

    if (!patientId || !message) {
      return NextResponse.json({ error: "Patient ID and message are required" }, { status: 400 })
    }

    // Verify patient exists
    const patient = await prisma.patient.findUnique({ where: { id: patientId } })
    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    // Create emergency notification
    const notification = await prisma.notification.create({
      data: {
        userId: patient.userId,
        type: "EMERGENCY_ALERT",
        title: "Emergency Alert",
        message,
        isRead: false,
      },
    })

    // If contact IDs provided, create notifications for them too
    let notificationsSent = 1
    if (contactIds && Array.isArray(contactIds) && contactIds.length > 0) {
      // Create notifications for emergency contacts
      const contactNotifications = await Promise.all(
        contactIds.map((contactId: string) =>
          prisma.notification.create({
            data: {
              userId: contactId,
              type: "EMERGENCY_ALERT",
              title: "Emergency Alert from Patient",
              message,
              isRead: false,
            },
          })
        )
      )
      notificationsSent += contactNotifications.length
    }

    console.log("[v0] Emergency alert sent:", { notification, notificationsSent })

    return NextResponse.json(
      {
        success: true,
        message: "Emergency alert sent successfully",
        notificationsSent,
        notificationId: notification.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[v0] Emergency alert error:", error)
    const errorMessage = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
