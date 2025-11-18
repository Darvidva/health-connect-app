import { NextResponse } from "next/server"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function POST() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set({ name: "hc_token", value: "", httpOnly: true, maxAge: 0, path: "/" })
  return res
}
