import { Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function ChatNotifications() {
  const unreadChats = 2

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Bell className="w-5 h-5 text-muted-foreground" />
        {unreadChats > 0 && (
          <Badge className="absolute -top-2 -right-2 bg-destructive text-white text-xs w-5 h-5 flex items-center justify-center p-0">
            {unreadChats}
          </Badge>
        )}
      </div>
    </div>
  )
}
