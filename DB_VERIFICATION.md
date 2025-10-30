# Database Connection Verification

## Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Create `.env.local` file:**
   ```bash
   cp .env.local.example .env.local
   ```

3. **Edit `.env.local` with your MongoDB URI:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ewaste?retryWrites=true&w=majority
   JWT_SECRET=your-generated-secret-key
   ```

4. **Generate a secure JWT secret:**
   ```bash
   pnpm generate-jwt
   ```

5. **Test database connection:**
   ```bash
   pnpm test-db
   ```

6. **Setup admin user:**
   ```bash
   pnpm setup-admin
   ```

7. **Start development server:**
   ```bash
   pnpm dev
   ```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm test-db` | Test MongoDB connection and verify setup |
| `pnpm setup-admin` | Create/reset admin user (username: admin, password: admin123) |
| `pnpm generate-jwt` | Generate a secure JWT secret for .env.local |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |

## API Endpoints

### Health Check
```bash
curl http://localhost:3000/api/health
```

This endpoint tests:
- ✅ Database connection
- ✅ Database operations
- ✅ Collection accessibility
- ✅ Document counts

### Public Endpoints

**Submit E-Waste Entry:**
```bash
curl -X POST http://localhost:3000/api/waste-entries \
  -H "Content-Type: application/json" \
  -d '{
    "itemType": "laptop",
    "quantity": 1,
    "condition": "working",
    "department": "IT",
    "submittedBy": "John Doe"
  }'
```

**Get Statistics:**
```bash
curl http://localhost:3000/api/stats
```

**Get Waste Entries:**
```bash
curl http://localhost:3000/api/waste-entries
```

### Admin Endpoints

**Admin Login:**
```bash
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

**Get Dashboard Data (requires token):**
```bash
curl http://localhost:3000/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Get All Entries (requires token):**
```bash
curl http://localhost:3000/api/admin/entries \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Update Entry (requires token):**
```bash
curl -X PUT http://localhost:3000/api/admin/entries/ENTRY_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 2
  }'
```

**Delete Entry (requires token):**
```bash
curl -X DELETE http://localhost:3000/api/admin/entries/ENTRY_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Collections

### waste_entries
Stores all e-waste submissions.

**Fields:**
- `_id`: ObjectId (auto-generated)
- `itemType`: string (e.g., "laptop", "phone", "monitor")
- `quantity`: number
- `condition`: string (e.g., "working", "broken", "repairable")
- `department`: string
- `submittedBy`: string
- `timestamp`: Date
- `createdAt`: Date

### admin_users
Stores admin user credentials.

**Fields:**
- `_id`: ObjectId (auto-generated)
- `username`: string (unique)
- `password`: string (SHA-256 hashed)
- `email`: string
- `role`: string
- `createdAt`: Date

## Troubleshooting

### Issue: Connection Timeout

**Solution:**
1. Check MongoDB Atlas IP whitelist
2. Add `0.0.0.0/0` for development (not recommended for production)
3. Or add your specific IP address

### Issue: Authentication Failed

**Solution:**
1. Verify username and password in connection string
2. Check user has proper database permissions
3. Ensure database name is correct

### Issue: Database Not Found

**Solution:**
- Collections are created automatically on first insert
- Make sure you're using the correct database name: `ewaste`

### Issue: "No admin users found"

**Solution:**
```bash
pnpm setup-admin
```

## Connection String Format

```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?options
```

**Example:**
```
mongodb+srv://myuser:mypass123@cluster0.abc123.mongodb.net/ewaste?retryWrites=true&w=majority
```

**Important:**
- Replace `USERNAME` with your MongoDB user
- Replace `PASSWORD` with your password (URL encode special characters)
- Replace `CLUSTER` with your cluster address
- Database name should be `ewaste`

## Security Checklist

- [ ] `.env.local` is in `.gitignore`
- [ ] Strong JWT_SECRET generated
- [ ] Default admin password changed
- [ ] MongoDB IP whitelist configured
- [ ] Database user has minimal required permissions
- [ ] SSL/TLS enabled for MongoDB connection
- [ ] Environment variables not committed to git

## Monitoring

Check application logs for:
- `[v0] ✓ Connected to MongoDB successfully` - Good!
- `[v0] ✗ MongoDB connection error` - Check configuration
- `[v0] Database: ewaste` - Confirms correct database

## Production Notes

For production deployment:

1. **Use production MongoDB cluster**
2. **Set strong JWT_SECRET** (32+ characters)
3. **Enable MongoDB authentication**
4. **Configure IP whitelist** (not 0.0.0.0/0)
5. **Set up database backups**
6. **Monitor connection pool**
7. **Add error tracking** (e.g., Sentry)
8. **Set up alerts** for connection failures

## Need Help?

1. Run `pnpm test-db` for diagnostics
2. Check `/api/health` endpoint
3. Review MongoDB Atlas logs
4. Check application console output
5. See `DATABASE_SETUP.md` for detailed guide
