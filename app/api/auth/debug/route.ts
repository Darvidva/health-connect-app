import { NextRequest, NextResponse } from "next/server"

// Prevent static generation for this route
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  return NextResponse.json({
    environment: {
      NODE_ENV: process.env.NODE_ENV,
      DATABASE_URL_SET: !!process.env.DATABASE_URL,
      DATABASE_URL_PREFIX: process.env.DATABASE_URL?.substring(0, 30) + "...",
      JWT_SECRET_SET: !!process.env.JWT_SECRET,
      JWT_REFRESH_SECRET_SET: !!process.env.JWT_REFRESH_SECRET,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    },
    cookies: {
      hcToken: request.cookies.get("hc_token")?.value ? "Present (httpOnly)" : "Missing",
    },
    headers: {
      origin: request.headers.get("origin"),
      host: request.headers.get("host"),
      "user-agent": request.headers.get("user-agent"),
    },
    timestamp: new Date().toISOString(),
    deployment: {
      url: process.env.VERCEL_URL || "localhost",
      environment: process.env.VERCEL_ENV || "development",
    },
  })
}
