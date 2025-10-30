# E-Waste Management System for College Campus

A comprehensive web application for managing electronic waste collection and tracking on a college campus. Built with React, TypeScript, Tailwind CSS, and MongoDB.

## Features

### Public Interface
- **E-Waste Submission Form**: Students and staff can easily report e-waste items
- **Real-time Statistics**: Live counter showing total items collected by category
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Form Validation**: Real-time validation with helpful error messages
- **Success Confirmation**: Visual feedback after successful submission

### Admin Dashboard (Protected)
- **Secure Login**: JWT-based authentication
- **Dashboard Overview**: Real-time statistics and analytics
- **Category Analytics**: Visual breakdown of e-waste by type
- **Condition Tracking**: Monitor working, partially working, and broken items
- **Department Insights**: See which departments contribute most
- **Recent Submissions**: Timeline of latest entries
- **Data Management**: View, edit, and delete entries
- **Advanced Filtering**: Search and filter by item type, condition, department
- **CSV Export**: Download all data for external analysis

## Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB (Cloud - MongoDB Atlas)
- **Backend**: Next.js API Routes
- **Authentication**: JWT tokens
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (free tier available)
- Git

## Quick Start with Your MongoDB Connection

### Your MongoDB Details
- **Connection String**: `mongodb+srv://jayanthan:Jayanthan@2025@cluster0.s5s6wbb.mongodb.net/?appName=Cluster0`
- **Database Name**: `ewaste`
- **Cluster**: Cluster0

### Setup Instructions

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Create `.env.local` File**
   Create a new file named `.env.local` in the root directory and add:
   \`\`\`
   MONGODB_URI=mongodb+srv://jayanthan:Jayanthan@2025@cluster0.s5s6wbb.mongodb.net/ewaste?appName=Cluster0
   JWT_SECRET=your-secret-key-change-in-production
   \`\`\`

3. **Setup Admin User**
   Run the setup script to create the admin user:
   \`\`\`bash
   npx ts-node scripts/setup-admin.ts
   \`\`\`
   
   Default credentials:
   - Username: `admin`
   - Password: `admin123`
   
   **Important**: Change these credentials after first login!

4. **Start Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   
   Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Public Interface
1. Navigate to the home page
2. Fill out the e-waste submission form with:
   - Item type (laptop, phone, charger, etc.)
   - Brand/manufacturer
   - Condition (working, partially working, broken)
   - Quantity
   - Department and location
   - Optional: Your name and additional notes
3. Click "Submit E-Waste Entry"
4. See real-time statistics update on the right sidebar

### Admin Dashboard
1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Login with admin credentials
3. **Dashboard**: View overview statistics and recent submissions
4. **All Entries**: 
   - Search and filter entries
   - Edit entry details
   - Delete entries
   - Export data to CSV
5. **Analytics**: View detailed charts and breakdowns

## Database Schema

### waste_entries Collection
\`\`\`javascript
{
  _id: ObjectId,
  itemType: String,           // e.g., "Laptop", "Mobile Phone"
  brand: String,              // e.g., "Dell", "Apple"
  condition: String,          // "Working", "Partially Working", "Broken"
  quantity: Number,           // Number of items
  description: String,        // Optional notes
  userName: String,           // Optional submitter name
  department: String,         // e.g., "Computer Science"
  location: String,           // e.g., "Building A"
  timestamp: Date,            // Auto-generated submission time
  createdAt: Date             // Auto-generated creation time
}
\`\`\`

### admin_users Collection
\`\`\`javascript
{
  _id: ObjectId,
  username: String,           // Admin username
  password: String,           // SHA-256 hashed password
  email: String,              // Admin email
  role: String,               // "admin"
  createdAt: Date             // Account creation time
}
\`\`\`

## Security Considerations

- **JWT Authentication**: Secure token-based authentication for admin access
- **Password Hashing**: Passwords are hashed using SHA-256
- **Input Validation**: All form inputs are validated using Zod
- **CORS Protection**: API routes verify authentication tokens
- **Environment Variables**: Sensitive data stored in `.env.local`
- **MongoDB Security**: Use strong passwords and IP whitelisting in MongoDB Atlas

## Troubleshooting

### MongoDB Connection Error
- Verify the connection string in `.env.local` matches your MongoDB Atlas cluster
- Check that your IP address is whitelisted in MongoDB Atlas Network Access
- Ensure the database name is `ewaste`
- Verify username and password are correct

### Admin Login Not Working
- Run setup script again: `npx ts-node scripts/setup-admin.ts`
- Check that admin user exists in MongoDB
- Verify JWT_SECRET is set in `.env.local`

### Form Submission Fails
- Check browser console for error messages
- Verify MongoDB connection is working
- Ensure waste_entries collection exists in the `ewaste` database

## Deployment to Vercel

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A secure random string
   - Click "Deploy"

3. **Update MongoDB IP Whitelist**
   - Add Vercel's deployment IP to MongoDB Atlas Network Access
   - Or use "Allow Access from Anywhere" (less secure for production)

## Future Enhancements

- Email notifications for submissions
- QR code generation for waste collection boxes
- Mobile app for easier submissions
- Advanced reporting and analytics
- Integration with waste management vendors
- Automated reminders for departments
- Sustainability metrics and impact tracking

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review MongoDB Atlas documentation
3. Check Next.js documentation
4. Open an issue on GitHub

## License

This project is open source and available under the MIT License.
# e-waste
