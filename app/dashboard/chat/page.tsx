"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Send, FileText, Briefcase, Target, TrendingUp, Paperclip, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm your AI Career Mentor at CareerPilot AI. I'm here to guide you through your career journey with personalized advice and strategic insights.\n\nWhether you're exploring career paths, making a transition, or aiming for your next big role, I'm here to help you navigate with confidence.\n\nWhat's on your mind today? 🎯",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [resumeContent, setResumeContent] = useState("")
  const [isLoadingResume, setIsLoadingResume] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const loadResumeFromDatabase = async () => {
      try {
        const userData = localStorage.getItem("userData")
        if (!userData) {
          setIsLoadingResume(false)
          return
        }

        const user = JSON.parse(userData)
        const supabase = createClient()

        const { data, error } = await supabase
          .from("user_resumes")
          .select("*")
          .eq("user_id", user.email)
          .order("uploaded_at", { ascending: false })
          .limit(1)
          .single()

        if (error) {
          setIsLoadingResume(false)
          return
        }

        if (data) {
          const blob = new Blob([data.file_content], { type: "text/plain" })
          const file = new File([blob], data.file_name, { type: "text/plain" })

          setResumeFile(file)
          setResumeContent(data.file_content)

          setMessages((prev) => [
            ...prev,
            {
              id: `loaded-${Date.now()}`,
              role: "assistant",
              content: `I see you've previously shared your resume with me. That's great! I can reference it during our conversation if needed. 📄`,
            },
          ])
        }
      } catch (error) {
        console.error("Error loading resume:", error)
      } finally {
        setIsLoadingResume(false)
      }
    }

    loadResumeFromDatabase()
  }, [])

  const saveResumeToDatabase = async (file: File, content: string) => {
    try {
      const userData = localStorage.getItem("userData")
      if (!userData) return

      const user = JSON.parse(userData)
      const supabase = createClient()

      const { data: existingResume } = await supabase
        .from("user_resumes")
        .select("id")
        .eq("user_id", user.email)
        .single()

      if (existingResume) {
        await supabase
          .from("user_resumes")
          .update({
            file_name: file.name,
            file_content: content,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", user.email)
      } else {
        await supabase.from("user_resumes").insert({
          user_id: user.email,
          user_name: user.name,
          user_email: user.email,
          file_name: file.name,
          file_content: content,
        })
      }
    } catch (error) {
      console.error("Error saving resume:", error)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (
      file &&
      (file.type === "application/pdf" ||
        file.name.endsWith(".pdf") ||
        file.name.endsWith(".txt") ||
        file.name.endsWith(".doc") ||
        file.name.endsWith(".docx"))
    ) {
      setResumeFile(file)

      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        const resumeText =
          content || "Sample resume content with skills: React, JavaScript, Node.js, Python, problem solving"
        setResumeContent(resumeText)

        saveResumeToDatabase(file, resumeText)

        setMessages((prev) => [
          ...prev,
          {
            id: `upload-${Date.now()}`,
            role: "user",
            content: `📄 Uploaded resume: ${file.name}`,
          },
          {
            id: `analyze-${Date.now()}`,
            role: "assistant",
            content: `Thank you for sharing your resume! I've received **${file.name}** and I'm reviewing it now. This will help me provide more personalized career guidance. Let me take a look...`,
          },
        ])

        setTimeout(() => {
          handleSubmitMessage("Please analyze my resume and provide insights")
        }, 1000)
      }
      reader.readAsText(file)
    }
  }

  const handleSubmitMessage = async (messageText?: string) => {
    const userMessage = messageText || input
    if (!userMessage.trim() || isLoading) return

    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userMessage,
    }

    setMessages((prev) => [...prev, newUserMessage])
    if (!messageText) setInput("")
    setIsLoading(true)

    try {
      // Prepare conversation history for the agent
      const history = messages
        .filter((m) => m.id !== "welcome" && m.id !== "loaded")
        .map((m) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        }))

      // Add resume context if available
      let contextualMessage = userMessage
      if (resumeContent) {
        contextualMessage = `[Resume Context: ${resumeContent.substring(0, 500)}...]\n\nUser Query: ${userMessage}`
      }

      // Call Main Mentor Agent
      const response = await fetch("/api/main-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: contextualMessage,
          history: history,
        }),
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.response,
        },
      ])
    } catch (error) {
      console.error("Error calling Main Mentor:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            "I apologize, but I'm having trouble connecting right now. Please make sure the GROQ_API_KEY is configured in your environment variables.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    handleSubmitMessage()
  }

  return (
    <div className="h-full p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <h1 className="mb-2 text-3xl font-bold text-[#021024] text-balance">AI Career Chat</h1>
          <p className="text-[#5483B3]">Your intelligent career assistant powered by CareerForge AI</p>
        </div>

        <Card className="border-[#7DA0CA]/30 shadow-lg">
          <CardHeader className="border-b border-[#7DA0CA]/20 bg-gradient-to-r from-[#C1E8FF]/10 to-transparent">
            <CardTitle className="flex items-center justify-between text-lg text-[#021024]">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#052659]" />
                Chat with your AI Career Assistant
              </div>
              {resumeFile && (
                <div className="flex items-center gap-2 text-sm font-normal text-[#5483B3]">
                  <FileText className="h-4 w-4" />
                  {resumeFile.name}
                </div>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[500px] space-y-4 overflow-y-auto p-6 bg-[#F8F9FA]/30">
              {isLoadingResume ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#052659] border-r-transparent mb-2"></div>
                    <p className="text-sm text-[#5483B3]">Loading your data...</p>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                          message.role === "user"
                            ? "bg-[#052659] text-white"
                            : "bg-white text-[#021024] border border-[#7DA0CA]/20"
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white text-[#021024] border border-[#7DA0CA]/20 rounded-2xl px-4 py-3 shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 bg-[#052659] rounded-full animate-bounce"></div>
                          <div className="h-2 w-2 bg-[#052659] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                          <div className="h-2 w-2 bg-[#052659] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-[#7DA0CA]/20 bg-white p-4">
              {resumeFile && (
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#C1E8FF]/20 px-3 py-2 border border-[#7DA0CA]/30">
                  <FileText className="h-4 w-4 text-[#052659]" />
                  <span className="flex-1 text-sm text-[#021024]">{resumeFile.name}</span>
                  <button
                    onClick={() => setResumeFile(null)}
                    className="text-[#5483B3] hover:text-[#021024] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <form onSubmit={onSubmit} className="flex gap-2 items-end">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 shrink-0 rounded-full border-[#7DA0CA]/30 text-[#052659] hover:bg-[#052659] hover:text-white transition-colors"
                  title="Attach resume (optional)"
                >
                  <Paperclip className="h-5 w-5" />
                </Button>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about career paths, skills, goals, or anything else..."
                  className="flex-1 rounded-lg border border-[#7DA0CA]/30 bg-white px-4 py-3 text-sm text-[#021024] placeholder:text-[#8FA1B1] focus:border-[#052659] focus:outline-none focus:ring-2 focus:ring-[#052659]/20"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#052659] text-white hover:bg-[#021024] transition-colors px-6 h-11 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {resumeFile && (
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Button
              onClick={() => {
                handleSubmitMessage("Show me job recommendations based on my resume")
              }}
              variant="outline"
              className="border-[#052659]/30 text-[#052659] hover:bg-[#052659]/5"
            >
              <Briefcase className="mr-2 h-4 w-4" />
              Find Jobs
            </Button>
            <Button
              onClick={() => {
                handleSubmitMessage("I want to be a Senior Software Engineer. Am I ready?")
              }}
              variant="outline"
              className="border-[#052659]/30 text-[#052659] hover:bg-[#052659]/5"
            >
              <Target className="mr-2 h-4 w-4" />
              Set Career Goal
            </Button>
            <Button
              onClick={() => {
                handleSubmitMessage("Create a personalized learning roadmap for my career goals")
              }}
              variant="outline"
              className="border-[#052659]/30 text-[#052659] hover:bg-[#052659]/5"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Learning Path
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
