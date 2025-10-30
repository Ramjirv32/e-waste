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

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const client = await connectToDatabase()
    const db = client.db("ewaste")
    const collection = db.collection(COLLECTION_NAME)

    // Get total count
    const total = await collection.countDocuments({})

    // Get category breakdown
    const categoryStats = await collection
      .aggregate([
        {
          $group: {
            _id: "$itemType",
            count: { $sum: "$quantity" },
          },
        },
        { $sort: { count: -1 } },
      ])
      .toArray()

    const byCategory: Record<string, number> = {}
    categoryStats.forEach((stat: any) => {
      byCategory[stat._id] = stat.count
    })

    // Get condition breakdown
    const conditionStats = await collection
      .aggregate([
        {
          $group: {
            _id: "$condition",
            count: { $sum: "$quantity" },
          },
        },
      ])
      .toArray()

    const totalByCondition: Record<string, number> = {}
    conditionStats.forEach((stat: any) => {
      totalByCondition[stat._id] = stat.count
    })

    // Get top departments
    const deptStats = await collection
      .aggregate([
        {
          $group: {
            _id: "$department",
            count: { $sum: "$quantity" },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ])
      .toArray()

    const topDepartments: Record<string, number> = {}
    deptStats.forEach((stat: any) => {
      topDepartments[stat._id] = stat.count
    })

    // Get recent entries
    const recentEntries = await collection.find({}).sort({ timestamp: -1 }).limit(10).toArray()

    return NextResponse.json({
      success: true,
      total,
      byCategory,
      recentEntries,
      stats: {
        totalByCondition,
        topDepartments,
      },
    })
  } catch (error) {
    console.error("[v0] Dashboard error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
