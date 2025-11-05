import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "demo-secret-key-change-in-production"

export interface TokenPayload {
  userId: string
  email: string
  role: "PATIENT" | "DOCTOR" | "ADMIN"
}

export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload
  } catch (error) {
    return null
  }
}

export function hashPassword(password: string): string {
  // In production, use bcrypt
  return Buffer.from(password).toString("base64")
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}
