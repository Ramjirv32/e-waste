"use client"

import { AdminLayout } from "@/components/admin-layout"
import { EntriesTable } from "@/components/entries-table"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"

interface WasteEntry {
  _id: string
  itemType: string
  brand: string
  condition: string
  quantity: number
  description: string
  userName: string
  department: string
  location: string
  timestamp: string
}

export default function EntriesPage() {
  const [entries, setEntries] = useState<WasteEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("")
  const [filterCondition, setFilterCondition] = useState("")
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    fetchEntries()
  }, [])

  const fetchEntries = async () => {
    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch("/api/admin/entries", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setEntries(data.entries)
      }
    } catch (error) {
      console.error("Failed to fetch entries:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return

    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch(`/api/admin/entries/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setEntries(entries.filter((e) => e._id !== id))
      }
    } catch (error) {
      console.error("Failed to delete entry:", error)
    }
  }

  const handleExport = async () => {
    setIsExporting(true)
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
        a.download = `ewaste-entries-${new Date().toISOString().split("T")[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error("Failed to export data:", error)
    } finally {
      setIsExporting(false)
    }
  }

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch =
      entry.itemType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.department.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = !filterType || entry.itemType === filterType
    const matchesCondition = !filterCondition || entry.condition === filterCondition

    return matchesSearch && matchesType && matchesCondition
  })

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">All Entries</h2>
            <p className="text-muted-foreground mt-2">Manage and view all e-waste submissions</p>
          </div>
          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export to CSV
              </>
            )}
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Search</label>
              <input
                type="text"
                placeholder="Search by item, brand, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Item Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Types</option>
                {Array.from(new Set(entries.map((e) => e.itemType))).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Condition</label>
              <select
                value={filterCondition}
                onChange={(e) => setFilterCondition(e.target.value)}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Conditions</option>
                <option value="Working">Working</option>
                <option value="Partially Working">Partially Working</option>
                <option value="Broken">Broken</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          </div>
        ) : (
          <EntriesTable entries={filteredEntries} onDelete={handleDelete} onRefresh={fetchEntries} />
        )}
      </div>
    </AdminLayout>
  )
}
