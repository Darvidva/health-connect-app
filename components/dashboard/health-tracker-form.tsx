"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Activity } from "lucide-react"

interface HealthTrackerFormProps {
  onSubmit: (data: HealthData) => void
  isLoading?: boolean
}

export interface HealthData {
  bloodPressureSystolic: number | null
  bloodPressureDiastolic: number | null
  bloodSugar: number | null
  heartRate: number | null
  weight: number | null
  notes: string
}

export function HealthTrackerForm({ onSubmit, isLoading = false }: HealthTrackerFormProps) {
  const [formData, setFormData] = useState<HealthData>({
    bloodPressureSystolic: null,
    bloodPressureDiastolic: null,
    bloodSugar: null,
    heartRate: null,
    weight: null,
    notes: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value === "" ? null : isNaN(Number(value)) ? value : Number(value),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      bloodPressureSystolic: null,
      bloodPressureDiastolic: null,
      bloodSugar: null,
      heartRate: null,
      weight: null,
      notes: "",
    })
  }

  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-center gap-2">
        <Activity className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Log Health Metrics</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Blood Pressure */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-foreground">Blood Pressure</label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Systolic (mmHg)</label>
              <Input
                type="number"
                name="bloodPressureSystolic"
                value={formData.bloodPressureSystolic || ""}
                onChange={handleInputChange}
                placeholder="e.g., 120"
                className="text-base"
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Diastolic (mmHg)</label>
              <Input
                type="number"
                name="bloodPressureDiastolic"
                value={formData.bloodPressureDiastolic || ""}
                onChange={handleInputChange}
                placeholder="e.g., 80"
                className="text-base"
              />
            </div>
          </div>
        </div>

        {/* Blood Sugar */}
        <div className="space-y-2">
          <label htmlFor="bloodSugar" className="block text-sm font-semibold text-foreground">
            Blood Sugar Level (mg/dL)
          </label>
          <Input
            id="bloodSugar"
            type="number"
            name="bloodSugar"
            value={formData.bloodSugar || ""}
            onChange={handleInputChange}
            placeholder="e.g., 110"
            className="text-base"
          />
        </div>

        {/* Heart Rate */}
        <div className="space-y-2">
          <label htmlFor="heartRate" className="block text-sm font-semibold text-foreground">
            Heart Rate (bpm)
          </label>
          <Input
            id="heartRate"
            type="number"
            name="heartRate"
            value={formData.heartRate || ""}
            onChange={handleInputChange}
            placeholder="e.g., 72"
            className="text-base"
          />
        </div>

        {/* Weight */}
        <div className="space-y-2">
          <label htmlFor="weight" className="block text-sm font-semibold text-foreground">
            Weight (kg)
          </label>
          <Input
            id="weight"
            type="number"
            step="0.1"
            name="weight"
            value={formData.weight || ""}
            onChange={handleInputChange}
            placeholder="e.g., 75.5"
            className="text-base"
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label htmlFor="notes" className="block text-sm font-semibold text-foreground">
            Optional Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="e.g., Feeling tired, after exercise, etc."
            className="w-full px-3 py-2 border border-input rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />
        </div>

        <Button type="submit" size="lg" disabled={isLoading} className="w-full text-base">
          {isLoading ? "Saving..." : "Log Health Metrics"}
        </Button>
      </form>
    </Card>
  )
}
