"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Package, AlertCircle, Users } from "lucide-react"

interface DashboardData {
  total: number
  byCategory: Record<string, number>
  recentEntries: any[]
  stats: {
    totalByCondition: Record<string, number>
    topDepartments: Record<string, number>
  }
}

interface DashboardStatsProps {
  data: DashboardData
  loading: boolean
}

export function DashboardStats({ data, loading }: DashboardStatsProps) {
  const brokenCount = data.stats.totalByCondition["Broken"] || 0
  const workingCount = data.stats.totalByCondition["Working"] || 0
  const topDept = Object.entries(data.stats.topDepartments).sort(([, a], [, b]) => b - a)[0]

  const stats = [
    {
      label: "Total Items",
      value: data.total,
      icon: Package,
      color: "emerald",
      trend: "+12% this week",
    },
    {
      label: "Working Items",
      value: workingCount,
      icon: TrendingUp,
      color: "green",
      trend: "Reusable",
    },
    {
      label: "Broken Items",
      value: brokenCount,
      icon: AlertCircle,
      color: "orange",
      trend: "For recycling",
    },
    {
      label: "Top Department",
      value: topDept ? topDept[1] : 0,
      icon: Users,
      color: "blue",
      trend: topDept ? topDept[0] : "N/A",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        const colorClasses = {
          emerald: "bg-emerald-50 text-emerald-600 border-emerald-200",
          green: "bg-green-50 text-green-600 border-green-200",
          orange: "bg-orange-50 text-orange-600 border-orange-200",
          blue: "bg-blue-50 text-blue-600 border-blue-200",
        }

        return (
          <Card key={index} className={`border ${colorClasses[stat.color as keyof typeof colorClasses]} p-6`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-2">{stat.trend}</p>
              </div>
              <Icon className="w-8 h-8 opacity-20" />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
