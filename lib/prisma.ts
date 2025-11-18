import { PrismaClient } from "@prisma/client"

declare global {
  // allow global caching in dev to avoid multiple clients
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined
}

// Only create the PrismaClient in a way that doesn't fail during build
let prismaClient: PrismaClient | undefined = undefined

export const prisma = (() => {
  if (prismaClient) return prismaClient
  if (global.__prisma) {
    prismaClient = global.__prisma
    return prismaClient
  }

  try {
    prismaClient = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["query"] : [],
    })
  } catch (error) {
    console.error("[prisma] Failed to initialize PrismaClient:", error)
    // During build, this might fail - that's ok, it will be initialized at runtime
    return null as unknown as PrismaClient
  }

  if (process.env.NODE_ENV !== "production") {
    global.__prisma = prismaClient
  }

  return prismaClient
})()

if (process.env.NODE_ENV !== "production") {
  if (prismaClient) {
    global.__prisma = prismaClient
  }
}

