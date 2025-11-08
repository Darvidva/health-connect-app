import { type NextRequest, NextResponse } from "next/server"

// GET - Fetch health records for a patient
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const patientId = searchParams.get("patientId")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    // Mock data - replace with actual database query
    const mockRecords = [
      {
        id: "1",
        date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 120,
        bloodPressureDiastolic: 80,
        bloodSugar: 110,
        heartRate: 72,
        weight: 75.5,
        notes: "Feeling good",
      },
      {
        id: "2",
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 118,
        bloodPressureDiastolic: 78,
        bloodSugar: 108,
        heartRate: 70,
        weight: 75.4,
        notes: "",
      },
      {
        id: "3",
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 122,
        bloodPressureDiastolic: 82,
        bloodSugar: 115,
        heartRate: 75,
        weight: 75.6,
        notes: "Slight headache",
      },
      {
        id: "4",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 119,
        bloodPressureDiastolic: 79,
        bloodSugar: 112,
        heartRate: 73,
        weight: 75.5,
        notes: "",
      },
      {
        id: "5",
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 121,
        bloodPressureDiastolic: 81,
        bloodSugar: 118,
        heartRate: 74,
        weight: 75.7,
        notes: "After exercise",
      },
      {
        id: "6",
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        bloodPressureSystolic: 120,
        bloodPressureDiastolic: 80,
        bloodSugar: 114,
        heartRate: 72,
        weight: 75.5,
        notes: "",
      },
    ]

    return NextResponse.json({ records: mockRecords }, { status: 200 })
  } catch (error) {
    console.error("[v0] Health tracker GET error:", error)
    return NextResponse.json({ error: "Failed to fetch health records" }, { status: 500 })
  }
}

// POST - Create a new health record
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { patientId, bloodPressureSystolic, bloodPressureDiastolic, bloodSugar, heartRate, weight, notes } = body

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 })
    }

    // Mock data - replace with actual database insert
    const newRecord = {
      id: Date.now().toString(),
      patientId,
      date: new Date().toISOString(),
      bloodPressureSystolic,
      bloodPressureDiastolic,
      bloodSugar,
      heartRate,
      weight,
      notes: notes || "",
    }

    console.log("[v0] New health record created:", newRecord)

    return NextResponse.json({ record: newRecord }, { status: 201 })
  } catch (error) {
    console.error("[v0] Health tracker POST error:", error)
    return NextResponse.json({ error: "Failed to create health record" }, { status: 500 })
  }
}
