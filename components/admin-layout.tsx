"use client"

import type React from "react"

import { useAdminAuth } from "@/hooks/use-admin-auth"
import { LogOut, Menu, X, LayoutDashboard, Database, BarChart3, FileText, Settings, Leaf } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"

interface AdminLayoutProps {
  children: React.ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { isAuthenticated, isLoading, username, logout } = useAdminAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Leaf className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">E-Waste Admin</h1>
                <p className="text-xs text-muted-foreground">Management Portal</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {username}</span>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "block" : "hidden"
          } lg:block w-64 border-r border-border bg-card min-h-[calc(100vh-73px)] p-6 fixed lg:relative z-30 lg:z-0`}
        >
          <nav className="space-y-1">
            <Link
              href="/admin/dashboard"
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                pathname === "/admin/dashboard"
                  ? "bg-emerald-50 text-emerald-700 font-semibold"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/admin/entries"
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                pathname === "/admin/entries"
                  ? "bg-emerald-50 text-emerald-700 font-semibold"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <Database className="w-5 h-5" />
              <span>All Entries</span>
            </Link>
            <Link
              href="/admin/analytics"
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                pathname === "/admin/analytics"
                  ? "bg-emerald-50 text-emerald-700 font-semibold"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span>Analytics</span>
            </Link>
            
            <div className="pt-4 mt-4 border-t border-border">
              <Link
                href="/admin/reports"
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === "/admin/reports"
                    ? "bg-emerald-50 text-emerald-700 font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Reports</span>
              </Link>
              <Link
                href="/admin/settings"
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === "/admin/settings"
                    ? "bg-emerald-50 text-emerald-700 font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full lg:w-auto">{children}</main>
      </div>
    </div>
  )
}
