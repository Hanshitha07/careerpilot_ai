"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  MessageSquare,
  Send,
  FileText,
  Briefcase,
  Target,
  TrendingUp,
  Paperclip,
} from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useSearchParams } from "next/navigation"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

// 🔹 USER-BASED STORAGE KEY
const getChatStorageKey = (email: string) =>
  `careerforge_chat_${email}`

export default function ChatPage() {
  const searchParams = useSearchParams()
  const intent = searchParams.get("intent")

  // 🔹 GET LOGGED-IN USER
  const userData =
    typeof window !== "undefined"
      ? localStorage.getItem("careerpilot_user")
      : null

  const user = userData ? JSON.parse(userData) : null

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [resumeContent, setResumeContent] = useState("")
  const [isLoadingResume, setIsLoadingResume] = useState(true)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // ---------------- LOAD CHAT (PER USER) ----------------
  useEffect(() => {
    if (!user?.email) return

    const stored = localStorage.getItem(
      getChatStorageKey(user.email)
    )

    if (stored) {
      setMessages(JSON.parse(stored))
    } else {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content:
            "Hi! I’m your AI Career Mentor 👋\n\nUpload your resume or ask me anything about your career journey.",
        },
      ])
    }
  }, [user?.email])

  // ---------------- SAVE CHAT (PER USER) ----------------
  useEffect(() => {
    if (!user?.email || messages.length === 0) return

    localStorage.setItem(
      getChatStorageKey(user.email),
      JSON.stringify(messages)
    )
  }, [messages, user?.email])

  // ---------------- SCROLL ----------------
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // ---------------- HANDLE INTENT ----------------
  useEffect(() => {
    if (!intent) return

    if (intent === "resume") {
      handleSubmitMessage("Please analyze my resume")
    }
    if (intent === "roadmap") {
      handleSubmitMessage("Create a personalized skill roadmap for my career")
    }
    if (intent === "jobs") {
      handleSubmitMessage("Suggest job roles and opportunities for me")
    }
  }, [intent])

  // ---------------- LOAD RESUME ----------------
  useEffect(() => {
    const loadResume = async () => {
      try {
        if (!user?.email) return

        const supabase = createClient()
        const { data } = await supabase
          .from("user_resumes")
          .select("*")
          .eq("user_id", user.email)
          .order("uploaded_at", { ascending: false })
          .limit(1)
          .single()

        if (data) setResumeContent(data.file_content)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoadingResume(false)
      }
    }

    loadResume()
  }, [user?.email])

  // ---------------- FILE UPLOAD ----------------
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setResumeFile(file)

    const reader = new FileReader()
    reader.onload = () => {
      const text = reader.result as string
      setResumeContent(text)

      setMessages((prev) => [
        ...prev,
        {
          id: `upload-${Date.now()}`,
          role: "user",
          content: `📄 Uploaded resume: ${file.name}`,
        },
        {
          id: `ack-${Date.now()}`,
          role: "assistant",
          content: "Resume received! I’ll use it for personalized guidance.",
        },
      ])
    }
    reader.readAsText(file)
  }

  // ---------------- SEND MESSAGE ----------------
  const handleSubmitMessage = async (msg?: string) => {
    const userText = msg || input
    if (!userText.trim()) return

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: "user", content: userText },
    ])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/main-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      })

      const data = await response.json()

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.response,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "error",
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  // ---------------- UI ----------------
  return (
    <div className="h-full p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-[#021024]">AI Career Chat</h1>
        <p className="mb-6 text-[#5483B3]">Your agentic career mentor</p>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Career Mentor
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-[500px] overflow-y-auto space-y-4 mb-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`rounded-lg px-4 py-2 max-w-[75%] ${
                      m.role === "user"
                        ? "bg-[#052659] text-white"
                        : "bg-white border"
                    }`}
                  >
                    <p className="whitespace-pre-line text-sm">{m.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <Paperclip />
              </Button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about your career..."
                className="flex-1 border rounded px-3 py-2"
              />

              <Button onClick={() => handleSubmitMessage()}>
                <Send />
              </Button>
            </div>
          </CardContent>
        </Card>

        {resumeFile && (
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Button onClick={() => handleSubmitMessage("Suggest jobs for me")}>
              <Briefcase /> Jobs
            </Button>
            <Button onClick={() => handleSubmitMessage("Create a roadmap for me")}>
              <Target /> Roadmap
            </Button>
            <Button onClick={() => handleSubmitMessage("Analyze my skills gap")}>
              <TrendingUp /> Skills
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
