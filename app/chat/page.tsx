"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { HospitalSidebar } from "@/components/dashboard/hospital-sidebar"
import { MessageCircle, Search, Send, User, Stethoscope, Phone, Info } from "lucide-react"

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
  participantId: string
  participantName: string
  participantRole: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

interface DoctorContact {
  id: string
  name: string
  email: string
  hospitalName: string
  specialization: string
}

export default function ChatPage() {
  const router = useRouter()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [user, setUser] = useState<any>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [doctors, setDoctors] = useState<DoctorContact[]>([])
  const [loadingConversations, setLoadingConversations] = useState(true)
  const [loadingDoctors, setLoadingDoctors] = useState(false)
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null)
  const [mobileView, setMobileView] = useState<"conversations" | "chat" | "contacts">("conversations")
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  // Fetch conversations when user is set
  useEffect(() => {
    if (!user) return

    const fetchConversations = async () => {
      try {
        setLoadingConversations(true)
        const res = await fetch("/api/chat?mode=conversations", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch conversations")
        const result = await res.json()
        setConversations(result.conversations || [])

        // Set first conversation as selected if available
        if (result.conversations?.length > 0 && !selectedConversationId) {
          setSelectedConversationId(result.conversations[0].participantId)
        }
      } catch (err) {
        console.error("Failed to fetch conversations:", err)
        setConversations([])
      } finally {
        setLoadingConversations(false)
      }
    }

    fetchConversations()
  }, [user])

  // Fetch doctors for patients
  useEffect(() => {
    if (!user || user.role !== "PATIENT") return

    const fetchDoctors = async () => {
      try {
        setLoadingDoctors(true)
        const res = await fetch("/api/doctors", { credentials: "include" })
        if (res.ok) {
          const result = await res.json()
          setDoctors(result.doctors || [])
        }
      } catch (err) {
        console.error("Failed to fetch doctors:", err)
      } finally {
        setLoadingDoctors(false)
      }
    }

    fetchDoctors()
  }, [user])

  // Fetch messages when selected conversation changes
  useEffect(() => {
    if (!selectedConversationId) {
      setMessages([])
      return
    }

    const fetchMessages = async () => {
      try {
        setLoadingMessages(true)
        const res = await fetch(`/api/chat?mode=messages&recipientId=${selectedConversationId}`, {
          credentials: "include",
        })
        if (!res.ok) throw new Error("Failed to fetch messages")
        const result = await res.json()
        setMessages(result.messages || [])
      } catch (err) {
        console.error("Failed to fetch messages:", err)
        setMessages([])
      } finally {
        setLoadingMessages(false)
      }
    }

    fetchMessages()
  }, [selectedConversationId])

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
      }, 100)
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedConversationId) return

    const messageText = messageInput.trim()
    setMessageInput("")

    // Optimistic update
    const tempMessage: Message = {
      id: `temp-${Date.now()}`,
      sender: "user",
      senderName: user?.name || "You",
      text: messageText,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      isRead: true,
    }
    setMessages((prev) => [...prev, tempMessage])

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          message: messageText,
          recipientId: selectedConversationId,
        }),
      })

      if (!res.ok) throw new Error("Failed to send message")

      // Refresh messages to get the real message from server
      const messagesRes = await fetch(`/api/chat?mode=messages&recipientId=${selectedConversationId}`, {
        credentials: "include",
      })
      if (messagesRes.ok) {
        const result = await messagesRes.json()
        setMessages(result.messages || [])
      }

      // Refresh conversations to update last message
      const convRes = await fetch("/api/chat?mode=conversations", { credentials: "include" })
      if (convRes.ok) {
        const convResult = await convRes.json()
        setConversations(convResult.conversations || [])
      }
    } catch (err) {
      console.error("Failed to send message:", err)
      // Remove optimistic message on error
      setMessages((prev) => prev.filter((m) => m.id !== tempMessage.id))
      setMessageInput(messageText) // Restore input
    }
  }

  const handleStartChat = (doctorId: string) => {
    setSelectedConversationId(doctorId)
    setMobileView("chat")
  }

  const selectedConversation = conversations.find((c) => c.participantId === selectedConversationId)
  const filteredConversations = conversations.filter(
    (c) =>
      c.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.participantRole.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.hospitalName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const SidebarComponent = user?.role === "DOCTOR" ? HospitalSidebar : PatientSidebar
  const isPatient = user?.role === "PATIENT"

  return (
    <div className="flex h-screen bg-slate-50 flex-col md:flex-row">
      <SidebarComponent />

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden pl-16 md:pl-0 pt-16 md:pt-0">
        {/* Conversations/Contacts Sidebar */}
        <div
          className={`w-full md:w-80 lg:w-96 border-r border-slate-200 bg-white flex flex-col ${
            mobileView === "conversations" || mobileView === "contacts" ? "flex" : "hidden"
          } md:flex`}
        >
          {/* Header with Search */}
          <div className="p-4 border-b border-slate-200 space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-sm"
              />
            </div>
          </div>

          {/* Tabs for Patients */}
          {isPatient && (
            <div className="flex border-b border-slate-200">
              <button
                onClick={() => setMobileView("conversations")}
                className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
                  mobileView === "conversations"
                    ? "text-primary border-b-2 border-primary bg-slate-50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Conversations
              </button>
              <button
                onClick={() => setMobileView("contacts")}
                className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
                  mobileView === "contacts"
                    ? "text-primary border-b-2 border-primary bg-slate-50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Doctors
              </button>
            </div>
          )}

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {mobileView === "conversations" ? (
              loadingConversations ? (
                <div className="p-4 text-center text-slate-500 text-sm">Loading...</div>
              ) : filteredConversations.length === 0 ? (
                <div className="p-4 text-center text-slate-500 text-sm">
                  {searchQuery ? "No conversations found" : "No conversations yet"}
                </div>
              ) : (
                filteredConversations.map((conv) => (
                  <button
                    key={conv.participantId}
                    onClick={() => {
                      setSelectedConversationId(conv.participantId)
                      setMobileView("chat")
                    }}
                    className={`w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                      selectedConversationId === conv.participantId ? "bg-slate-100" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-slate-900 text-sm truncate">{conv.participantName}</h3>
                          {conv.unreadCount > 0 && (
                            <Badge className="bg-primary text-white text-xs h-5 min-w-5 flex items-center justify-center px-1.5">
                              {conv.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mb-1">{conv.participantRole}</p>
                        <p className="text-sm text-slate-600 truncate">{conv.lastMessage}</p>
                        <p className="text-xs text-slate-400 mt-1">{conv.lastMessageTime}</p>
                      </div>
                    </div>
                  </button>
                ))
              )
            ) : (
              // Doctors Contacts List
              loadingDoctors ? (
                <div className="p-4 text-center text-slate-500 text-sm">Loading...</div>
              ) : filteredDoctors.length === 0 ? (
                <div className="p-4 text-center text-slate-500 text-sm">
                  {searchQuery ? "No doctors found" : "No doctors available"}
                </div>
              ) : (
                filteredDoctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    onClick={() => handleStartChat(doctor.id)}
                    className="w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <Stethoscope className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-900 text-sm mb-1">{doctor.name}</h3>
                        <p className="text-xs text-slate-500 mb-1">{doctor.specialization}</p>
                        <p className="text-xs text-slate-400 truncate">{doctor.hospitalName}</p>
                      </div>
                    </div>
                  </button>
                ))
              )
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col bg-white ${mobileView === "chat" ? "flex" : "hidden"} md:flex`}>
          {selectedConversationId ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-semibold text-slate-900 text-base truncate">
                      {selectedConversation?.participantName || "Unknown"}
                    </h2>
                    <p className="text-xs text-slate-500 truncate">{selectedConversation?.participantRole || "User"}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                    <Info className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 bg-slate-50">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-full text-slate-500">Loading messages...</div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-2">
                    <MessageCircle className="w-12 h-12 text-slate-300" />
                    <p className="text-sm">No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => {
                      const isUserMessage = msg.sender === "user"
                      return (
                        <div
                          key={msg.id}
                          className={`flex w-full ${isUserMessage ? "justify-end pl-8" : "justify-start pr-8"}`}
                        >
                          <div
                            className={`max-w-[75%] sm:max-w-md px-4 py-2.5 rounded-2xl shadow-sm ${
                              isUserMessage
                                ? "bg-primary text-white ml-auto"
                                : "bg-white text-slate-900 border border-slate-200 mr-auto"
                            }`}
                          >
                            {!isUserMessage && (
                              <p className="text-xs font-medium mb-1.5 opacity-90">{msg.senderName}</p>
                            )}
                            <p className="text-sm break-words whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                            <p
                              className={`text-xs mt-1.5 ${
                                isUserMessage ? "text-white/70" : "text-slate-400"
                              }`}
                            >
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-slate-200 bg-white">
                <div className="flex gap-2">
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
                    className="flex-1 h-10 text-sm"
                  />
                  <Button onClick={handleSendMessage} size="sm" className="h-10 px-4" disabled={!messageInput.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-2">
                <MessageCircle className="w-16 h-16 text-slate-300 mx-auto" />
                <p className="text-slate-500">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-slate-200 flex gap-1 p-2 pl-20 z-10">
        <Button
          variant={mobileView === "conversations" ? "default" : "ghost"}
          onClick={() => setMobileView("conversations")}
          className="flex-1 text-xs h-10"
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          Chats
        </Button>
        {isPatient && (
          <Button
            variant={mobileView === "contacts" ? "default" : "ghost"}
            onClick={() => setMobileView("contacts")}
            className="flex-1 text-xs h-10"
          >
            <Stethoscope className="w-4 h-4 mr-1" />
            Doctors
          </Button>
        )}
      </div>
    </div>
  )
}
