import { PrismaClient } from "@prisma/client"

// Follow Prisma recommended pattern for importing the client and caching
// across hot-reloads in development: https://pris.ly/d/importing-client

type GlobalPrisma = typeof globalThis & {
  prisma?: PrismaClient
}

const globalForPrisma = globalThis as GlobalPrisma

export const prisma: PrismaClient = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query"] : [],
})

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

