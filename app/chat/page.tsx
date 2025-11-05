"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"

interface Message {
  id: string
  sender: "user" | "other"
  senderName: string
  text: string
  timestamp: string
  isRead: boolean
}

interface Conversation {
  id: string
  participantName: string
  participantRole: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  avatar?: string
}

export default function ChatPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      participantName: "Dr. Sarah Smith",
      participantRole: "General Practitioner",
      lastMessage: "Your blood pressure looks stable. Continue current medication.",
      lastMessageTime: "2 hours ago",
      unreadCount: 0,
    },
    {
      id: "2",
      participantName: "Sarah Johnson",
      participantRole: "Patient",
      lastMessage: "How often should I take the new prescription?",
      lastMessageTime: "30 minutes ago",
      unreadCount: 1,
    },
    {
      id: "3",
      participantName: "Dr. Michael Johnson",
      participantRole: "Cardiologist",
      lastMessage: "Schedule a follow-up in 2 weeks.",
      lastMessageTime: "1 day ago",
      unreadCount: 0,
    },
  ])

  const [selectedConversationId, setSelectedConversationId] = useState("1")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "other",
      senderName: "Dr. Sarah Smith",
      text: "Hello, how are you feeling today?",
      timestamp: "9:00 AM",
      isRead: true,
    },
    {
      id: "2",
      sender: "user",
      senderName: "You",
      text: "I am doing well, thank you. I wanted to ask about my blood pressure readings.",
      timestamp: "9:05 AM",
      isRead: true,
    },
    {
      id: "3",
      sender: "other",
      senderName: "Dr. Sarah Smith",
      text: "Your blood pressure looks stable. Continue current medication.",
      timestamp: "9:10 AM",
      isRead: true,
    },
  ])
  const [messageInput, setMessageInput] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleSendMessage = () => {
    if (!messageInput.trim()) return

    const newMessage: Message = {
      id: Math.random().toString(),
      sender: "user",
      senderName: user?.name || "You",
      text: messageInput,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      isRead: true,
    }

    setMessages([...messages, newMessage])
    setMessageInput("")
  }

  const selectedConversation = conversations.find((c) => c.id === selectedConversationId)

  const SidebarComponent = user?.role === "DOCTOR" ? HospitalSidebar : PatientSidebar

  return (
    <div className="flex h-screen bg-background">
      <SidebarComponent />

      <main className="flex-1 flex overflow-hidden">
        {/* Conversations List */}
        <div className="w-80 border-r border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="text-xl font-semibold text-foreground">Messages</h2>
          </div>

          <div className="flex-1 overflow-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversationId(conv.id)}
                className={`w-full text-left p-4 border-b border-border hover:bg-secondary/50 transition-colors ${
                  selectedConversationId === conv.id ? "bg-secondary" : ""
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-foreground">{conv.participantName}</h3>
                  {conv.unreadCount > 0 && (
                    <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{conv.participantRole}</p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-1">{conv.lastMessage}</p>
                <p className="text-xs text-muted-foreground mt-1">{conv.lastMessageTime}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{selectedConversation?.participantName}</h2>
              <p className="text-sm text-muted-foreground">{selectedConversation?.participantRole}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="text-base bg-transparent">
                Call
              </Button>
              <Button variant="outline" size="sm" className="text-base bg-transparent">
                Info
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg space-y-1 ${
                    msg.sender === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                  }`}
                >
                  <p className="text-xs opacity-75">{msg.senderName}</p>
                  <p className="text-base">{msg.text}</p>
                  <p className="text-xs opacity-60">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex gap-3">
              <Input
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                className="py-2 px-3 text-base"
              />
              <Button onClick={handleSendMessage} className="text-base">
                Send
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </div>
      </main>
    </div>
  )
}
