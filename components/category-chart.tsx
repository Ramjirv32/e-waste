"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface DashboardData {
  total: number
  byCategory: Record<string, number>
  recentEntries: any[]
  stats: {
    totalByCondition: Record<string, number>
    topDepartments: Record<string, number>
  }
}

interface CategoryChartProps {
  data: DashboardData
}

export function CategoryChart({ data }: CategoryChartProps) {
  const chartData = Object.entries(data.byCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)
    .map(([name, value]) => ({
      name,
      count: value,
    }))

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Items by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="name" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
            }}
          />
          <Bar dataKey="count" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
