#!/usr/bin/env tsx

import { createInterface } from "readline"
import { writeFileSync, existsSync } from "fs"
import { join } from "path"
import crypto from "crypto"

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
})

function question(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve)
  })
}

async function setup() {
  console.log("=" .repeat(60))
  console.log("🔧 E-Waste Management System - Database Setup")
  console.log("=" .repeat(60))
  console.log()

  const envPath = join(process.cwd(), ".env.local")

  if (existsSync(envPath)) {
    console.log("⚠️  .env.local already exists!")
    const overwrite = await question("Do you want to overwrite it? (yes/no): ")
    if (overwrite.toLowerCase() !== "yes") {
      console.log("Setup cancelled.")
      rl.close()
      return
    }
  }

  console.log("\n📝 Please provide the following information:\n")

  // MongoDB URI
  console.log("1. MongoDB Connection String")
  console.log("   Example: mongodb+srv://user:pass@cluster.mongodb.net/ewaste")
  console.log()
  const mongoUri = await question("   Enter MongoDB URI: ")

  if (!mongoUri || !mongoUri.startsWith("mongodb")) {
    console.log("\n❌ Invalid MongoDB URI. Must start with 'mongodb://' or 'mongodb+srv://'")
    rl.close()
    return
  }

  // JWT Secret
  console.log("\n2. JWT Secret (press Enter to generate a secure random secret)")
  const jwtInput = await question("   Enter JWT Secret (or press Enter): ")
  const jwtSecret = jwtInput.trim() || crypto.randomBytes(32).toString("base64")

  // Create .env.local content
  const envContent = `# MongoDB Connection String
MONGODB_URI=${mongoUri}

# JWT Secret for authentication
JWT_SECRET=${jwtSecret}
`

  try {
    writeFileSync(envPath, envContent)
    console.log("\n✅ .env.local file created successfully!")
    console.log("\n📋 Your configuration:")
    console.log("   - MongoDB URI: " + (mongoUri.includes("@") ? mongoUri.split("@")[1] : "configured"))
    console.log("   - JWT Secret: " + (jwtInput ? "custom" : "auto-generated"))
    
    console.log("\n🚀 Next steps:")
    console.log("   1. Test database connection: pnpm test-db")
    console.log("   2. Setup admin user: pnpm setup-admin")
    console.log("   3. Start development: pnpm dev")
  } catch (error) {
    console.error("\n❌ Error creating .env.local:", error)
  }

  rl.close()
}

setup()
