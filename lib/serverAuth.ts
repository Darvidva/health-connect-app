import { verifyToken, type TokenPayload } from "./auth"
import { prisma } from "./prisma"
import type { NextRequest } from "next/server"

export async function getAuthenticatedUser(request: NextRequest) {
  try {
    const token = request.cookies.get("hc_token")?.value
    if (!token) {
      console.log("[v0] No token found in cookies")
      return null
    }

    const payload = verifyToken(token)
    if (!payload || typeof payload === "string") {
      console.log("[v0] Invalid token payload")
      return null
    }

    const tokenPayload = payload as TokenPayload
    if (!tokenPayload.sub) {
      console.log("[v0] No sub in token payload")
      return null
    }

    const user = await prisma.user.findUnique({
      where: { id: tokenPayload.sub },
    })

    if (!user) {
      console.log("[v0] User not found for token sub:", tokenPayload.sub)
      return null
    }

    return user
  } catch (error) {
    console.error("[v0] Error in getAuthenticatedUser:", error)
    return null
  }
}
