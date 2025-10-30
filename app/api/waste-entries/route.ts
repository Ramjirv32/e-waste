import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"

const COLLECTION_NAME = "waste_entries"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const document = {
      ...body,
      timestamp: new Date(),
      createdAt: new Date(),
    }

    const result = await collection.insertOne(document)

    return NextResponse.json(
      {
        success: true,
        id: result.insertedId,
        message: "E-waste entry recorded successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Error creating waste entry:", error)
    return NextResponse.json({ success: false, error: "Failed to create waste entry" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const entries = await collection.find({}).sort({ timestamp: -1 }).limit(100).toArray()

    return NextResponse.json({ success: true, data: entries })
  } catch (error) {
    console.error("[v0] Error fetching waste entries:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch waste entries" }, { status: 500 })
  }
}
