# Database Setup Guide

This guide will help you set up the MongoDB database connection for your e-waste management application.

## Prerequisites

1. MongoDB Atlas account (or local MongoDB installation)
2. Node.js and pnpm installed
3. All dependencies installed (`pnpm install`)

## Step 1: Create Environment File

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

## Step 2: Configure MongoDB Connection

Edit `.env.local` and add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/ewaste?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
```

### Getting MongoDB Connection String:

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Replace `<database>` with `ewaste`

## Step 3: Test Database Connection

Run the database connection test:

```bash
pnpm test-db
```

This will verify:
- ✅ MongoDB connection is working
- ✅ Database name is correct
- ✅ Collections are accessible
- ✅ Can read and write data

## Step 4: Create Admin User

Set up the default admin user:

```bash
pnpm setup-admin
```

Default credentials:
- Username: `admin`
- Password: `admin123`

**⚠️ Important:** Change this password after first login!

## Step 5: Start Development Server

```bash
pnpm dev
```

Visit:
- Main app: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

## Database Schema

### Collections:

#### 1. `waste_entries`
Stores e-waste submission entries.

```typescript
{
  _id: ObjectId,
  itemType: string,        // e.g., "laptop", "phone", "monitor"
  quantity: number,
  condition: string,       // e.g., "working", "broken", "repairable"
  department: string,
  submittedBy: string,
  timestamp: Date,
  createdAt: Date
}
```

#### 2. `admin_users`
Stores admin user credentials.

```typescript
{
  _id: ObjectId,
  username: string,
  password: string,        // SHA-256 hashed
  email: string,
  role: string,
  createdAt: Date
}
```

## Troubleshooting

### Connection Errors

If you see connection errors:

1. **Check MongoDB URI**: Ensure it's correctly formatted
2. **Verify Network Access**: Add your IP to MongoDB Atlas whitelist
3. **Check Credentials**: Verify username and password are correct
4. **Database User Permissions**: Ensure user has read/write access

### "Database not connected" Error

This means `connectToDatabase()` wasn't called before using `getDatabase()`. All API routes should call `connectToDatabase()` first.

### Collection Not Found

Run the app and submit a test entry - collections are created automatically on first insert.

## API Routes with Database

All the following routes connect to MongoDB:

1. **POST /api/waste-entries** - Create new waste entry
2. **GET /api/waste-entries** - Get all waste entries
3. **GET /api/stats** - Get statistics
4. **POST /api/admin/login** - Admin login
5. **GET /api/admin/dashboard** - Admin dashboard data
6. **GET /api/admin/entries** - Get all entries (authenticated)
7. **GET /api/admin/entries/[id]** - Get specific entry
8. **PUT /api/admin/entries/[id]** - Update entry
9. **DELETE /api/admin/entries/[id]** - Delete entry

## Security Notes

1. **Never commit `.env.local`** - It's in `.gitignore`
2. **Use strong JWT_SECRET** - Generate using: `openssl rand -base64 32`
3. **Change default admin password** immediately
4. **Use environment-specific credentials** for production
5. **Enable MongoDB Atlas IP whitelist** for production

## Monitoring

Check database connection logs in the console:
- `[v0] Connected to MongoDB successfully` - Connection established
- `[v0] MongoDB connection error:` - Connection failed

## Production Deployment

For production:

1. Use strong, unique `JWT_SECRET`
2. Use production MongoDB cluster
3. Enable MongoDB authentication
4. Set up database backups
5. Monitor connection pool usage
6. Implement rate limiting
7. Add proper error logging

## Need Help?

- Check MongoDB Atlas logs
- Review application console output
- Run `pnpm test-db` for diagnostics
- Check MongoDB cluster status
