import { PrismaClient } from "@prisma/client"

declare global {
  // allow global caching in dev to avoid multiple clients
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined
}

function getPrismaClient(): PrismaClient {
  if (global.__prisma) {
    return global.__prisma
  }

  const client = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query"] : [],
  })

  // Cache in global for dev mode to prevent multiple connections
  if (process.env.NODE_ENV !== "production") {
    global.__prisma = client
  }

  return client
}

// Use a getter function to defer client creation
export const prisma = getPrismaClient()
