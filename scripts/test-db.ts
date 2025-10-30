import { config } from "dotenv"
import { resolve } from "path"
import { connectToDatabase, getDatabase } from "../lib/db"

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), ".env.local") })

async function testDatabaseConnection() {
  console.log("🔍 Testing MongoDB connection...")
  console.log("=" .repeat(50))

  try {
    // Test 1: Connect to database
    console.log("\n✅ Test 1: Connecting to MongoDB...")
    const client = await connectToDatabase()
    console.log("✓ Successfully connected to MongoDB!")

    // Test 2: Get database instance
    console.log("\n✅ Test 2: Getting database instance...")
    const db = getDatabase()
    console.log(`✓ Connected to database: ${db.databaseName}`)

    // Test 3: List collections
    console.log("\n✅ Test 3: Listing collections...")
    const collections = await db.listCollections().toArray()
    console.log(`✓ Found ${collections.length} collections:`)
    collections.forEach((col: any) => {
      console.log(`  - ${col.name}`)
    })

    // Test 4: Check waste_entries collection
    console.log("\n✅ Test 4: Checking waste_entries collection...")
    const wasteCollection = db.collection("waste_entries")
    const wasteCount = await wasteCollection.countDocuments()
    console.log(`✓ waste_entries collection has ${wasteCount} documents`)

    // Test 5: Check admin_users collection
    console.log("\n✅ Test 5: Checking admin_users collection...")
    const adminCollection = db.collection("admin_users")
    const adminCount = await adminCollection.countDocuments()
    console.log(`✓ admin_users collection has ${adminCount} documents`)

    if (adminCount === 0) {
      console.log("⚠️  Warning: No admin users found. Run 'npm run setup-admin' to create one.")
    }

    // Test 6: Sample data retrieval
    console.log("\n✅ Test 6: Testing data retrieval...")
    const sampleEntry = await wasteCollection.findOne()
    if (sampleEntry) {
      console.log("✓ Successfully retrieved sample entry:")
      console.log(`  - ID: ${sampleEntry._id}`)
      console.log(`  - Type: ${sampleEntry.itemType || "N/A"}`)
      console.log(`  - Timestamp: ${sampleEntry.timestamp || "N/A"}`)
    } else {
      console.log("ℹ️  No entries found in database yet.")
    }

    console.log("\n" + "=" .repeat(50))
    console.log("✅ All database tests passed!")
    console.log("=" .repeat(50))
    process.exit(0)
  } catch (error) {
    console.error("\n❌ Database connection test failed!")
    console.error("Error:", error)
    console.error("\n" + "=" .repeat(50))
    console.error("Troubleshooting steps:")
    console.error("1. Check if .env.local file exists with MONGODB_URI")
    console.error("2. Verify MongoDB connection string is correct")
    console.error("3. Ensure MongoDB cluster is running and accessible")
    console.error("4. Check network connectivity")
    console.error("=" .repeat(50))
    process.exit(1)
  }
}

testDatabaseConnection()
