"use client"

import { useState, useEffect } from "react"
import { SubmissionForm } from "@/components/submission-form"
import { StatsWidget } from "@/components/stats-widget"
import { Leaf } from "lucide-react"

export default function Home() {
  const [stats, setStats] = useState({ total: 0, byCategory: {} })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/stats")
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-emerald-50/30">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Leaf className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">E-Waste Management</h1>
              <p className="text-sm text-muted-foreground">Campus Sustainability Initiative</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl border border-border shadow-sm p-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Report E-Waste</h2>
              <p className="text-muted-foreground mb-6">Help us track and manage electronic waste on campus</p>
              <SubmissionForm onSuccess={fetchStats} />
            </div>
          </div>

          {/* Stats Section */}
          <div className="lg:col-span-1">
            <StatsWidget stats={stats} loading={loading} />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">♻️</div>
            <h3 className="font-semibold text-foreground mb-2">Reduce</h3>
            <p className="text-sm text-muted-foreground">Minimize electronic waste through responsible disposal</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">🔄</div>
            <h3 className="font-semibold text-foreground mb-2">Reuse</h3>
            <p className="text-sm text-muted-foreground">Give devices a second life through refurbishment programs</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">♻️</div>
            <h3 className="font-semibold text-foreground mb-2">Recycle</h3>
            <p className="text-sm text-muted-foreground">Recover valuable materials from electronic waste</p>
          </div>
        </div>
      </div>
    </main>
  )
}
