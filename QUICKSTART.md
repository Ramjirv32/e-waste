# E-Waste Management System - Quick Start Guide

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Up Environment Variables

#### Option A: Interactive Setup (Recommended)
```bash
pnpm setup-env
```

#### Option B: Manual Setup
```bash
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI and JWT secret
```

### 3. Test Database Connection
```bash
pnpm test-db
```

Expected output:
```
✅ Test 1: Connecting to MongoDB...
✓ Successfully connected to MongoDB!
✅ Test 2: Getting database instance...
✓ Connected to database: ewaste
...
```

### 4. Create Admin User
```bash
pnpm setup-admin
```

Default credentials:
- **Username:** `admin`
- **Password:** `admin123` (change after first login!)

### 5. Start Development Server
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm setup-env` | Interactive environment setup |
| `pnpm test-db` | Test MongoDB connection |
| `pnpm setup-admin` | Create/reset admin user |
| `pnpm generate-jwt` | Generate secure JWT secret |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |

## 🔍 Health Check

Once the server is running, check system health:
```bash
curl http://localhost:3000/api/health
```

## 📚 Access Points

- **Main Application:** http://localhost:3000
- **Admin Login:** http://localhost:3000/admin/login
- **Admin Dashboard:** http://localhost:3000/admin/dashboard
- **Health Check API:** http://localhost:3000/api/health

## ⚙️ Configuration

### MongoDB Connection String Format
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/ewaste?retryWrites=true&w=majority
```

### Environment Variables
```env
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-generated-secret-key
```

## 🛠️ Troubleshooting

### Can't connect to MongoDB?
1. Check `.env.local` exists and has correct `MONGODB_URI`
2. Verify MongoDB Atlas IP whitelist includes your IP
3. Run `pnpm test-db` for diagnostic information

### Admin login not working?
1. Run `pnpm setup-admin` to create/reset admin user
2. Use credentials: username: `admin`, password: `admin123`

### Need more help?
- See `DATABASE_SETUP.md` for detailed setup guide
- See `DB_VERIFICATION.md` for API testing examples

## 🔐 Security Reminders

- ✅ Never commit `.env.local` to git
- ✅ Change default admin password immediately
- ✅ Use strong JWT_SECRET in production
- ✅ Configure MongoDB IP whitelist properly

## 📖 Documentation

- [DATABASE_SETUP.md](./DATABASE_SETUP.md) - Comprehensive database setup guide
- [DB_VERIFICATION.md](./DB_VERIFICATION.md) - Testing and verification guide
- [README.md](./README.md) - Full project documentation

---

**Need help?** Run `pnpm test-db` for connection diagnostics or check the health endpoint at `/api/health`
