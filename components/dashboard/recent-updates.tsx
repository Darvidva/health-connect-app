"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, FileText, AlertCircle } from "lucide-react"

export function RecentUpdates() {
  const updates = [
    {
      id: "1",
      type: "message",
      title: "Message from Dr. Sarah Miller",
      content: "Your recent blood test results look excellent! Keep up the good work with your medication schedule.",
      timestamp: "2 days ago",
      icon: MessageCircle,
    },
    {
      id: "2",
      type: "medication",
      title: "Medication Log Recorded",
      content: "Morning dosage of Metformin taken successfully at 8:15 AM",
      timestamp: "Today at 8:15 AM",
      icon: FileText,
    },
    {
      id: "3",
      type: "alert",
      title: "Health Alert",
      content: "Your blood pressure reading was slightly elevated yesterday. Please monitor and contact your doctor if it persists.",
      timestamp: "Yesterday",
      icon: AlertCircle,
    },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Updates</h3>

      <div className="space-y-4">
        {updates.map((update) => {
          const IconComponent = update.icon
          const iconColor = {
            message: "text-blue-600",
            medication: "text-green-600",
            alert: "text-orange-600",
          }[update.type]

          return (
            <div
              key={update.id}
              className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <IconComponent className={`w-5 h-5 ${iconColor} mt-0.5 flex-shrink-0`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{update.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{update.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">{update.timestamp}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
