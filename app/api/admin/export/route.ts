import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import crypto from "crypto"

const COLLECTION_NAME = "waste_entries"
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

function verifyToken(token: string): boolean {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return false

    const [header, body, signature] = parts
    const expectedSignature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${body}`).digest("base64")

    if (signature !== expectedSignature) return false

    const payload = JSON.parse(Buffer.from(body, "base64").toString())
    return payload.exp > Math.floor(Date.now() / 1000)
  } catch {
    return false
  }
}

function convertToCSV(entries: any[]): string {
  if (entries.length === 0) return ""

  const headers = [
    "Item Type",
    "Brand",
    "Condition",
    "Quantity",
    "Description",
    "User Name",
    "Department",
    "Location",
    "Timestamp",
  ]

  const rows = entries.map((entry) => [
    entry.itemType,
    entry.brand,
    entry.condition,
    entry.quantity,
    entry.description || "",
    entry.userName || "",
    entry.department,
    entry.location,
    new Date(entry.timestamp).toISOString(),
  ])

  const csvContent = [
    headers.map((h) => `"${h}"`).join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n")

  return csvContent
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const entries = await collection.find({}).sort({ timestamp: -1 }).toArray()

    const csv = convertToCSV(entries)

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="ewaste-entries-${new Date().toISOString().split("T")[0]}.csv"`,
      },
    })
  } catch (error) {
    console.error("[v0] Error exporting data:", error)
    return NextResponse.json({ error: "Failed to export data" }, { status: 500 })
  }
}
