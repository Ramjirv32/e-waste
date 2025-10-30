import crypto from "crypto"

// Generate a secure random JWT secret
const jwtSecret = crypto.randomBytes(32).toString("base64")

console.log("Generated JWT Secret:")
console.log("=" .repeat(60))
console.log(jwtSecret)
console.log("=" .repeat(60))
console.log("\nAdd this to your .env.local file:")
console.log(`JWT_SECRET=${jwtSecret}`)
