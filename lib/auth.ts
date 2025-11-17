import bcrypt from "bcryptjs"
import { sign, verify, type Secret, type SignOptions } from "jsonwebtoken"

const JWT_SECRET: Secret = process.env.JWT_SECRET || ""
const JWT_EXP = process.env.JWT_EXP || "4h"

export interface TokenPayload {
  sub: string
  email?: string
  role?: "PATIENT" | "DOCTOR" | "ADMIN"
}

export function signToken(payload: TokenPayload): string {
  // jsonwebtoken types can be strict about the exact type of `expiresIn`.
  // Cast the options to SignOptions to satisfy TypeScript while keeping
  // the runtime value (e.g. "4h").
  const options = { expiresIn: JWT_EXP } as unknown as SignOptions
  // Cast payload to a generic record so TS accepts object payloads with our TokenPayload shape.
  return sign(payload as unknown as Record<string, unknown>, JWT_SECRET, options)
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return verify(token, JWT_SECRET) as TokenPayload
  } catch (error) {
    return null
  }
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}
