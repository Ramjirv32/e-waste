import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import crypto from "crypto"

const ADMIN_COLLECTION = "admin_users"
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex")
}

function generateToken(username: string): string {
  const payload = {
    username,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours
  }

  // Simple JWT-like token (in production, use a proper JWT library)
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64")
  const body = Buffer.from(JSON.stringify(payload)).toString("base64")
  const signature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${body}`).digest("base64")

  return `${header}.${body}.${signature}`
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 })
    }

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(ADMIN_COLLECTION)

    // Find admin user
    const admin = await collection.findOne({ username })

    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Verify password
    const hashedPassword = hashPassword(password)
    if (admin.password !== hashedPassword) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Generate token
    const token = generateToken(username)

    return NextResponse.json({
      success: true,
      token,
      username: admin.username,
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
