import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"

const COLLECTION_NAME = "waste_entries"

export async function GET(request: NextRequest) {
  try {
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

    return NextResponse.json({
      success: true,
      total,
      byCategory,
    })
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
