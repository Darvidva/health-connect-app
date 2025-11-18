import { PrismaClient } from "@prisma/client"

declare global {
  // allow global caching in dev to avoid multiple clients
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined
}

let prismaInstance: PrismaClient | null = null

export function getPrismaClient(): PrismaClient {
  if (prismaInstance) {
    return prismaInstance
  }

  if (global.__prisma) {
    prismaInstance = global.__prisma
    return prismaInstance
  }

  const client = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query"] : [],
  })

  prismaInstance = client

  // Cache in global for dev mode to prevent multiple connections
  if (process.env.NODE_ENV !== "production") {
    global.__prisma = client
  }

  return client
}

// Create a proxy object that only calls getPrismaClient when properties are accessed
export const prisma = new Proxy({} as PrismaClient, {
  get: (target, prop) => {
    const client = getPrismaClient()
    return Reflect.get(client, prop)
  },
})
