import { MongoClient, Db } from "mongodb"

const DB_NAME = "ewaste"

function getMongoURI(): string {
  const MONGODB_URI = process.env.MONGODB_URI || ""
  
  if (!MONGODB_URI) {
    throw new Error(
      "Please define the MONGODB_URI environment variable inside .env.local\n" +
      "See DATABASE_SETUP.md for setup instructions."
    )
  }

  // Validate MongoDB URI format
  if (!MONGODB_URI.startsWith("mongodb")) {
    throw new Error(
      "Invalid MONGODB_URI format. It should start with 'mongodb://' or 'mongodb+srv://'\n" +
      "See DATABASE_SETUP.md for correct format."
    )
  }
  
  return MONGODB_URI
}

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase(): Promise<MongoClient> {
  // Return cached client if already connected and valid
  if (cachedClient && cachedDb) {
    try {
      // Ping to check if connection is alive
      await cachedDb.admin().ping()
      return cachedClient
    } catch (error) {
      console.log("[v0] Cached connection is stale, reconnecting...")
      cachedClient = null
      cachedDb = null
    }
  }

  try {
    console.log("[v0] Connecting to MongoDB...")
    
    const MONGODB_URI = getMongoURI()
    const client = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 45000,
    })
    
    await client.connect()
    
    // Test the connection
    const db = client.db(DB_NAME)
    await db.admin().ping()
    
    console.log("[v0] ✓ Connected to MongoDB successfully")
    console.log(`[v0] ✓ Database: ${DB_NAME}`)
    
    cachedClient = client
    cachedDb = db
    
    return client
  } catch (error) {
    console.error("[v0] ✗ MongoDB connection error:", error)
    cachedClient = null
    cachedDb = null
    
    if (error instanceof Error) {
      if (error.message.includes("ENOTFOUND")) {
        throw new Error(
          "MongoDB hostname not found. Check your MONGODB_URI in .env.local\n" +
          "See DATABASE_SETUP.md for help."
        )
      } else if (error.message.includes("Authentication failed")) {
        throw new Error(
          "MongoDB authentication failed. Check username/password in MONGODB_URI\n" +
          "See DATABASE_SETUP.md for help."
        )
      } else if (error.message.includes("ETIMEDOUT")) {
        throw new Error(
          "MongoDB connection timeout. Check network connectivity or IP whitelist in MongoDB Atlas\n" +
          "See DATABASE_SETUP.md for help."
        )
      }
    }
    
    throw new Error(`Failed to connect to MongoDB: ${error}`)
  }
}

export function getDatabase(): Db {
  if (!cachedClient || !cachedDb) {
    throw new Error(
      "Database not connected. Call connectToDatabase() first.\n" +
      "This is a programming error - all API routes should connect before accessing database."
    )
  }
  return cachedDb
}

// Graceful shutdown
export async function closeDatabase(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
    cachedDb = null
    console.log("[v0] MongoDB connection closed")
  }
}
