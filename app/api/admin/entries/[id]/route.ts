import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { ObjectId } from "mongodb"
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

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const entry = await collection.findOne({ _id: new ObjectId(params.id) })

    if (!entry) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, entry })
  } catch (error) {
    console.error("[v0] Error fetching entry:", error)
    return NextResponse.json({ error: "Failed to fetch entry" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const result = await collection.updateOne({ _id: new ObjectId(params.id) }, { $set: body })

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Entry updated" })
  } catch (error) {
    console.error("[v0] Error updating entry:", error)
    return NextResponse.json({ error: "Failed to update entry" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    const result = await collection.deleteOne({ _id: new ObjectId(params.id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Entry deleted" })
  } catch (error) {
    console.error("[v0] Error deleting entry:", error)
    return NextResponse.json({ error: "Failed to delete entry" }, { status: 500 })
  }
}
