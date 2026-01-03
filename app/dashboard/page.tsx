"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI Career Mentor. How can I help you advance your career today?",
    },
  ])
  const [input, setInput] = useState("")
  const router = useRouter()

  useEffect(() => {
    router.replace("/dashboard/home")
  }, [router])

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

  return null
}
