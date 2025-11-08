"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { MessageCircle } from "lucide-react"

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
  const [mobileTab, setMobileTab] = useState<"conversations" | "chat">("conversations")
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
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <SidebarComponent />

      {/* Conversations List - Hidden on mobile, shown on tabs */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden pl-16 md:pl-0 pt-16 md:pt-0">
        <div
          className={`w-full md:w-80 border-r border-border flex flex-col ${mobileTab === "conversations" ? "flex" : "hidden"} md:flex`}
        >
          <div className="p-4 border-b border-border">
            <h2 className="text-lg sm:text-xl font-semibold text-foreground">Messages</h2>
          </div>

          <div className="flex-1 overflow-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => {
                  setSelectedConversationId(conv.id)
                  setMobileTab("chat")
                }}
                className={`w-full text-left p-3 sm:p-4 border-b border-border hover:bg-secondary/50 transition-colors ${
                  selectedConversationId === conv.id ? "bg-secondary" : ""
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">
                    {conv.participantName}
                  </h3>
                  {conv.unreadCount > 0 && (
                    <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">{conv.participantRole}</p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-1">{conv.lastMessage}</p>
                <p className="text-xs text-muted-foreground mt-1">{conv.lastMessageTime}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col ${mobileTab === "chat" ? "flex" : "hidden"} md:flex`}>
          {/* Header */}
          <div className="p-3 sm:p-4 border-b border-border flex justify-between items-center gap-2">
            <div className="min-w-0 flex-1">
              <h2 className="text-base sm:text-lg font-semibold text-foreground truncate">
                {selectedConversation?.participantName}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground truncate">
                {selectedConversation?.participantRole}
              </p>
            </div>
            <div className="flex gap-1 sm:gap-2 flex-shrink-0">
              <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent">
                Call
              </Button>
              <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent">
                Info
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-auto p-3 sm:p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs sm:max-w-sm md:max-w-md px-3 sm:px-4 py-2 rounded-lg space-y-1 ${
                    msg.sender === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                  }`}
                >
                  <p className="text-xs opacity-75">{msg.senderName}</p>
                  <p className="text-sm sm:text-base break-words">{msg.text}</p>
                  <p className="text-xs opacity-60">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-3 sm:p-4 border-t border-border space-y-2 sm:space-y-3">
            <div className="flex gap-2 sm:gap-3">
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
                className="py-2 px-3 text-sm sm:text-base"
              />
              <Button onClick={handleSendMessage} className="text-sm sm:text-base px-3 sm:px-6">
                Send
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-background border-t border-border flex gap-2 p-2 pl-16 z-10">
        <Button
          variant={mobileTab === "conversations" ? "default" : "outline"}
          onClick={() => setMobileTab("conversations")}
          className="flex-1 text-xs sm:text-sm gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          Conversations
        </Button>
        <Button
          variant={mobileTab === "chat" ? "default" : "outline"}
          onClick={() => setMobileTab("chat")}
          className="flex-1 text-xs sm:text-sm gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          Chat
        </Button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          main {
            padding-bottom: 3rem;
          }
        }
      `}</style>
    </div>
  )
}
