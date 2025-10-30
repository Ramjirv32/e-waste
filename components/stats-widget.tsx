"use client"

import { Card } from "@/components/ui/card"
import { Loader2, TrendingUp } from "lucide-react"

interface StatsWidgetProps {
  stats: {
    total: number
    byCategory: Record<string, number>
  }
  loading: boolean
}

export function StatsWidget({ stats, loading }: StatsWidgetProps) {
  const topCategories = Object.entries(stats.byCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  return (
    <div className="space-y-4">
      {/* Total Items Card */}
      <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-emerald-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Total Items Collected</h3>
          <TrendingUp className="w-5 h-5 text-emerald-600" />
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
          </div>
        ) : (
          <div className="text-4xl font-bold text-emerald-700">{stats.total}</div>
        )}
        <p className="text-sm text-emerald-600 mt-2">Items tracked this semester</p>
      </Card>

      {/* Category Breakdown */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">Category Breakdown</h3>
        {loading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : topCategories.length > 0 ? (
          <div className="space-y-3">
            {topCategories.map(([category, count]) => (
              <div key={category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{category}</span>
                  <span className="text-sm font-semibold text-emerald-600">{count}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(count / Math.max(...Object.values(stats.byCategory))) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No data yet</p>
        )}
      </Card>
    </div>
  )
}
