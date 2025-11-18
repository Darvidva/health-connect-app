import { NextRequest, NextResponse } from "next/server"

import { getAuthenticatedUser } from "@/lib/serverAuth"
import { prisma } from "@/lib/prisma"
import { hashPassword, verifyPassword } from "@/lib/auth"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const caller = await getAuthenticatedUser(request)
    if (!caller) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { currentPassword, newPassword } = await request.json()

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Current and new passwords are required." }, { status: 400 })
    }

    if (typeof newPassword !== "string" || newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters long." }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { id: caller.id } })
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 })
    }

    const valid = await verifyPassword(currentPassword, user.password)
    if (!valid) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 })
    }

    const hashed = await hashPassword(newPassword)
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashed },
    })

    return NextResponse.json({ message: "Password updated successfully." })
  } catch (error) {
    console.error("[change-password] error:", error)
    return NextResponse.json({ error: "Unable to update password." }, { status: 500 })
  }
}

