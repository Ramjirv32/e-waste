import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

function verifyToken(token: string): { valid: boolean; username?: string } {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) {
      return { valid: false }
    }

    const [header, body, signature] = parts
    const expectedSignature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${body}`).digest("base64")

    if (signature !== expectedSignature) {
      return { valid: false }
    }

    const payload = JSON.parse(Buffer.from(body, "base64").toString())

    // Check expiration
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false }
    }

    return { valid: true, username: payload.username }
  } catch (error) {
    return { valid: false }
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    const result = verifyToken(token)

    if (!result.valid) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    return NextResponse.json({ valid: true, username: result.username })
  } catch (error) {
    return NextResponse.json({ valid: false }, { status: 401 })
  }
}
