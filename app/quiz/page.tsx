"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  LogOut,
  ClipboardList,
} from "lucide-react"

const quizQuestions = [
  {
    id: 1,
    question: "What is your primary career goal?",
    options: [
      "Advance to a leadership position",
      "Switch to a different industry",
      "Develop new technical skills",
      "Achieve better work-life balance",
    ],
  },
  {
    id: 2,
    question: "How many years of professional experience do you have?",
    options: [
      "0-2 years (Entry Level)",
      "3-5 years (Mid-Level)",
      "6-10 years (Senior)",
      "10+ years (Expert)",
    ],
  },
  {
    id: 3,
    question: "What is your preferred learning style?",
    options: [
      "Hands-on practical projects",
      "Structured courses and certifications",
      "Mentorship and guidance",
      "Self-paced research and reading",
    ],
  },
  {
    id: 4,
    question: "Which area do you want to focus on most?",
    options: [
      "Technical skills development",
      "Soft skills and leadership",
      "Industry knowledge",
      "Networking and personal brand",
    ],
  },
  {
    id: 5,
    question: "What is your timeline for achieving your next career milestone?",
    options: ["Within 3 months", "3-6 months", "6-12 months", "1-2 years"],
  },
  {
    id: 6,
    question: "What motivates you most in your career?",
    options: [
      "Financial growth and stability",
      "Making a meaningful impact",
      "Creative freedom and innovation",
      "Recognition and status",
    ],
  },
]

export default function CareerQuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const existingUser = localStorage.getItem("careerpilot_user")
    if (!existingUser) {
      router.push("/login")
      return
    }
    setIsCheckingAuth(false)
  }, [router])

  const handleAnswerSelect = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: answer,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      localStorage.setItem("careerpilot_quiz_completed", "true")
      localStorage.setItem(
        "careerpilot_quiz_answers",
        JSON.stringify(answers)
      )
      setIsCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleFinish = () => {
    router.push("/dashboard/home")
  }

  // ✅ FIXED LOGOUT (USER-BASED CHAT CLEAR)
  const handleLogout = () => {
    const userData = localStorage.getItem("careerpilot_user")

    if (userData) {
      const user = JSON.parse(userData)
      localStorage.removeItem(`careerforge_chat_${user.email}`)
    }

    localStorage.removeItem("careerpilot_user")
    localStorage.removeItem("careerpilot_quiz_completed")
    localStorage.removeItem("careerpilot_quiz_answers")

    router.push("/")
  }

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#C1E8FF]/30 to-white">
        <div className="text-[#052659]">Loading...</div>
      </div>
    )
  }

  if (isCompleted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#C1E8FF]/30 to-white px-6">
        <Card className="max-w-2xl border-[#7DA0CA]/20 bg-white p-12 text-center shadow-xl">
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#5483B3]/10">
              <CheckCircle className="h-12 w-12 text-[#5483B3]" />
            </div>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-[#021024]">
            Assessment Complete!
          </h1>
          <p className="mb-8 text-lg text-[#052659]">
            Thank you for completing the Career Assessment Quiz.
          </p>
          <Button
            onClick={handleFinish}
            className="h-12 bg-[#5483B3] px-8 text-base font-semibold text-white hover:bg-[#052659]"
          >
            View Your Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Card>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100
  const currentQ = quizQuestions[currentQuestion]
  const hasAnswer = answers[currentQuestion] !== undefined

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#C1E8FF]/30 to-white">
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-[#7DA0CA]/20 bg-white p-6 shadow-lg">
        <div className="absolute bottom-6 left-6 right-6">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 bg-transparent"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>
    </div>
  )
}
