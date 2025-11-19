import { verifyToken, type TokenPayload } from "./auth"
import { prisma } from "./prisma"
import type { NextRequest } from "next/server"

export async function getAuthenticatedUser(request: NextRequest) {
  try {
    const token = request.cookies.get("hc_token")?.value
    if (!token) {
      return null
    }

    const payload = verifyToken(token)
    if (!payload || typeof payload === "string") {
      return null
    }

    const tokenPayload = payload as TokenPayload
    if (!tokenPayload.sub) {
      return null
    }

    const user = await prisma.user.findUnique({
      where: { id: tokenPayload.sub },
    })

    if (!user) {
      return null
    }

    return user
  } catch (error) {
    console.error("Error in getAuthenticatedUser:", error)
    return null
  }
}
