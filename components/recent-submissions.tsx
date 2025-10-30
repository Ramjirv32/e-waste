"use client"

import { Card } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"

interface RecentSubmissionsProps {
  entries: any[]
}

export function RecentSubmissions({ entries }: RecentSubmissionsProps) {
  const recentEntries = entries.slice(0, 10)

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Recent Submissions</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Item Type</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Brand</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Condition</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Qty</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Department</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Time</th>
            </tr>
          </thead>
          <tbody>
            {recentEntries.map((entry, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 text-foreground">{entry.itemType}</td>
                <td className="py-3 px-4 text-muted-foreground">{entry.brand}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      entry.condition === "Working"
                        ? "bg-green-100 text-green-700"
                        : entry.condition === "Partially Working"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {entry.condition}
                  </span>
                </td>
                <td className="py-3 px-4 text-foreground font-medium">{entry.quantity}</td>
                <td className="py-3 px-4 text-muted-foreground">{entry.department}</td>
                <td className="py-3 px-4 text-muted-foreground text-xs">
                  {formatDistanceToNow(new Date(entry.timestamp), { addSuffix: true })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
