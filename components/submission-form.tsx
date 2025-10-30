"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

const wasteSchema = z.object({
  itemType: z.string().min(1, "Please select an item type"),
  brand: z.string().min(1, "Brand is required"),
  condition: z.string().min(1, "Please select a condition"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  description: z.string().optional(),
  userName: z.string().optional(),
  department: z.string().min(1, "Department is required"),
  location: z.string().min(1, "Location is required"),
})

type WasteFormData = z.infer<typeof wasteSchema>

const ITEM_TYPES = [
  "Laptop",
  "Mobile Phone",
  "Charger",
  "Battery",
  "Monitor",
  "Keyboard",
  "Mouse",
  "Cables",
  "Printer",
  "Other",
]

const CONDITIONS = ["Working", "Partially Working", "Broken"]

const DEPARTMENTS = ["Computer Science", "Engineering", "Business", "Arts & Sciences", "Medical", "Other"]

const LOCATIONS = ["Building A", "Building B", "Building C", "Library", "Student Center", "Other"]

interface SubmissionFormProps {
  onSuccess: () => void
}

export function SubmissionForm({ onSuccess }: SubmissionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WasteFormData>({
    resolver: zodResolver(wasteSchema),
  })

  const onSubmit = async (data: WasteFormData) => {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/waste-entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      setSubmitStatus("success")
      reset()
      onSuccess()

      setTimeout(() => setSubmitStatus("idle"), 5000)
    } catch (error) {
      setSubmitStatus("error")
      setErrorMessage(error instanceof Error ? error.message : "An error occurred")
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Success Message */}
      {submitStatus === "success" && (
        <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <div>
            <p className="font-semibold text-emerald-900">Success!</p>
            <p className="text-sm text-emerald-700">Your e-waste entry has been recorded.</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {submitStatus === "error" && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <div>
            <p className="font-semibold text-red-900">Error</p>
            <p className="text-sm text-red-700">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Item Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Item Type *</label>
          <input
            type="text"
            placeholder="e.g., Laptop, Mobile Phone, Charger, Monitor..."
            {...register("itemType")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.itemType && <p className="text-sm text-red-600 mt-1">{errors.itemType.message}</p>}
          <p className="text-xs text-muted-foreground mt-1">Enter any electronic item type</p>
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Brand/Manufacturer *</label>
          <input
            type="text"
            placeholder="e.g., Dell, Apple, Samsung"
            {...register("brand")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.brand && <p className="text-sm text-red-600 mt-1">{errors.brand.message}</p>}
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Condition *</label>
          <select
            {...register("condition")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select condition</option>
            {CONDITIONS.map((cond) => (
              <option key={cond} value={cond}>
                {cond}
              </option>
            ))}
          </select>
          {errors.condition && <p className="text-sm text-red-600 mt-1">{errors.condition.message}</p>}
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Quantity *</label>
          <input
            type="number"
            min="1"
            {...register("quantity")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.quantity && <p className="text-sm text-red-600 mt-1">{errors.quantity.message}</p>}
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Department *</label>
          <select
            {...register("department")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <p className="text-sm text-red-600 mt-1">{errors.department.message}</p>}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Location *</label>
          <select
            {...register("location")}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select location</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.location && <p className="text-sm text-red-600 mt-1">{errors.location.message}</p>}
        </div>
      </div>

      {/* User Name */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Your Name (Optional)</label>
        <input
          type="text"
          placeholder="Enter your name"
          {...register("userName")}
          className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Additional Notes</label>
        <textarea
          placeholder="Any additional details about the e-waste..."
          {...register("description")}
          rows={4}
          className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit E-Waste Entry"
        )}
      </Button>
    </form>
  )
}
