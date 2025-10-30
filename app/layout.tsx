import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Link from "next/link"
import { User, Leaf } from "lucide-react"
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'E-Waste Management System',
  description: 'Professional e-waste collection and management platform',
  generator: 'E-Waste System',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {/* Top navigation - includes admin login icon on the right */}
        <header className="w-full border-b border-border bg-card sticky top-0 z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Leaf className="w-5 h-5 text-emerald-600" />
              </div>
              <Link href="/" className="text-lg font-bold text-foreground">
                E-Waste Management
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {/* Admin login icon - links to admin login page */}
              <Link
                href="/admin/login"
                aria-label="Admin login"
                className="p-2 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
              >
                <User className="w-5 h-5 text-foreground" />
                <span className="hidden sm:inline text-sm text-muted-foreground">Admin</span>
              </Link>
            </div>
          </div>
        </header>

        <main>
          {children}
        </main>

        <Analytics />
      </body>
    </html>
  )
}
