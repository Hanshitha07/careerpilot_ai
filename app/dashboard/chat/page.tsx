"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Send } from "lucide-react"
import { useState } from "react"

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI Career Mentor. How can I help you advance your career today?",
    },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { role: "user", content: input }])
    setInput("")
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "That's a great question! Based on your profile, I'd recommend focusing on developing skills in your chosen field. Would you like me to create a personalized learning plan?",
        },
      ])
    }, 1000)
  }

  return (
    <div className="h-full p-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-2 text-3xl font-bold text-[#23314A] text-balance">AI Career Chat</h1>
          <p className="text-[#8FA1B1]">Get personalized career guidance powered by AI</p>
        </div>

        {/* Chat Interface */}
        <Card className="border-[#8FA1B1]/20">
          <CardHeader className="border-b border-[#8FA1B1]/20">
            <CardTitle className="flex items-center gap-2 text-lg text-[#23314A]">
              <MessageSquare className="h-5 w-5 text-[#DB8084]" />
              Chat with your AI Career Mentor
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages */}
            <div className="h-[500px] space-y-4 overflow-y-auto p-6">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                      message.role === "user" ? "bg-[#DB8084] text-white" : "bg-[#F8F9FA] text-[#23314A]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-[#8FA1B1]/20 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything about your career..."
                  className="flex-1 rounded-lg border border-[#8FA1B1]/30 bg-white px-4 py-2 text-sm text-[#23314A] placeholder:text-[#8FA1B1] focus:border-[#DB8084] focus:outline-none focus:ring-1 focus:ring-[#DB8084]"
                />
                <Button onClick={handleSend} className="bg-[#DB8084] text-white hover:bg-[#DB8084]/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
