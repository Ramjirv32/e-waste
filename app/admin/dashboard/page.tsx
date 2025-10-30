"use client"

import { AdminLayout } from "@/components/admin-layout"
import { DashboardStats } from "@/components/dashboard-stats"
import { CategoryChart } from "@/components/category-chart"
import { RecentSubmissions } from "@/components/recent-submissions"
import { useEffect, useState } from "react"

interface DashboardData {
  total: number
  byCategory: Record<string, number>
  recentEntries: any[]
  stats: {
    totalByCondition: Record<string, number>
    topDepartments: Record<string, number>
  }
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
    const interval = setInterval(fetchDashboardData, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch("/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const dashboardData = await response.json()
        setData(dashboardData)
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">Dashboard Overview</h2>
          <p className="text-muted-foreground mt-2">Real-time e-waste collection statistics</p>
        </div>

        {/* Stats Cards */}
        {data && <DashboardStats data={data} loading={loading} />}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {data && <CategoryChart data={data} />}
          {data && <ConditionChart data={data} />}
        </div>

        {/* Recent Submissions */}
        {data && <RecentSubmissions entries={data.recentEntries} />}
      </div>
    </AdminLayout>
  )
}

function ConditionChart({ data }: { data: DashboardData }) {
  const conditionData = Object.entries(data.stats.totalByCondition).map(([condition, count]) => ({
    name: condition,
    value: count,
  }))

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Items by Condition</h3>
      <div className="space-y-4">
        {conditionData.map((item) => (
          <div key={item.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{item.name}</span>
              <span className="text-sm font-semibold text-emerald-600">{item.value}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${(item.value / Math.max(...conditionData.map((d) => d.value))) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
