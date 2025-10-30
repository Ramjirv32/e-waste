import { MongoClient } from "mongodb"
import crypto from "crypto"
import { config } from "dotenv"
import { resolve } from "path"

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), ".env.local") })

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://username:password@cluster.mongodb.net/ewaste"
const DB_NAME = "ewaste"
const ADMIN_COLLECTION = "admin_users"

async function setupAdmin() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    const db = client.db(DB_NAME)
    const collection = db.collection(ADMIN_COLLECTION)

    // Hash the default password
    const hashedPassword = crypto.createHash("sha256").update("admin123").digest("hex")

    // Create default admin user
    const result = await collection.updateOne(
      { username: "admin" },
      {
        $set: {
          username: "admin",
          password: hashedPassword,
          email: "admin@ewaste.local",
          role: "admin",
          createdAt: new Date(),
        },
      },
      { upsert: true },
    )

    console.log("Admin user setup complete!")
    console.log("Username: admin")
    console.log("Password: admin123")
    console.log("Please change this password after first login!")
  } catch (error) {
    console.error("Setup failed:", error)
  } finally {
    await client.close()
  }
}

setupAdmin()
