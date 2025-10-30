"use client"

import { Card } from "@/components/ui/card"
import { Trash2, Edit2, Loader2 } from "lucide-react"
import { useState } from "react"
import { EditEntryModal } from "./edit-entry-modal"
import { formatDistanceToNow } from "date-fns"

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

interface EntriesTableProps {
  entries: WasteEntry[]
  onDelete: (id: string) => void
  onRefresh: () => void
}

export function EntriesTable({ entries, onDelete, onRefresh }: EntriesTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    setDeleting(id)
    await onDelete(id)
    setDeleting(null)
  }

  if (entries.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No entries found</p>
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-4 px-6 font-semibold text-foreground">Item Type</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Brand</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Condition</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Qty</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Department</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Submitted</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry._id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-6 text-foreground font-medium">{entry.itemType}</td>
                  <td className="py-4 px-6 text-muted-foreground">{entry.brand}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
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
                  <td className="py-4 px-6 text-foreground font-medium">{entry.quantity}</td>
                  <td className="py-4 px-6 text-muted-foreground">{entry.department}</td>
                  <td className="py-4 px-6 text-muted-foreground text-xs">
                    {formatDistanceToNow(new Date(entry.timestamp), { addSuffix: true })}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingId(entry._id)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors text-emerald-600 hover:text-emerald-700"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(entry._id)}
                        disabled={deleting === entry._id}
                        className="p-2 hover:bg-muted rounded-lg transition-colors text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        {deleting === entry._id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {editingId && (
        <EditEntryModal
          entryId={editingId}
          onClose={() => setEditingId(null)}
          onSuccess={() => {
            setEditingId(null)
            onRefresh()
          }}
        />
      )}
    </>
  )
}
