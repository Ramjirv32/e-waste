"use client"

import { AdminLayout } from "@/components/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileSpreadsheet, FileText, Calendar, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null)

  const handleExport = async (format: string) => {
    setGenerating(format)
    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch("/api/admin/export", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `ewaste-report-${new Date().toISOString().split("T")[0]}.${format}`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error("Failed to generate report:", error)
    } finally {
      setGenerating(null)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground mt-2">Generate and download comprehensive reports</p>
        </div>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Summary Report */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <FileText className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Summary Report</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete overview of all e-waste entries with statistics
                </p>
                <Button
                  onClick={() => handleExport("csv")}
                  disabled={generating === "csv"}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {generating === "csv" ? "Generating..." : "Download CSV"}
                </Button>
              </div>
            </div>
          </Card>

          {/* Monthly Report */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Monthly Report</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Monthly breakdown of collection and disposal rates
                </p>
                <Button
                  onClick={() => handleExport("pdf")}
                  disabled={generating === "pdf"}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {generating === "pdf" ? "Generating..." : "Download PDF"}
                </Button>
              </div>
            </div>
          </Card>

          {/* Department Analysis */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Department Analysis</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Breakdown by department with comparative analytics
                </p>
                <Button
                  onClick={() => handleExport("xlsx")}
                  disabled={generating === "xlsx"}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  {generating === "xlsx" ? "Generating..." : "Download Excel"}
                </Button>
              </div>
            </div>
          </Card>

          {/* Custom Report */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Custom Report</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Generate custom reports with specific date ranges
                </p>
                <Button
                  onClick={() => handleExport("custom")}
                  disabled={generating === "custom"}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {generating === "custom" ? "Generating..." : "Configure & Download"}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-600">-</div>
              <div className="text-sm text-muted-foreground mt-1">Total Items</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">-</div>
              <div className="text-sm text-muted-foreground mt-1">This Month</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">-</div>
              <div className="text-sm text-muted-foreground mt-1">Departments</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">-</div>
              <div className="text-sm text-muted-foreground mt-1">Working Items</div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}
