"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, CheckCircle, LogOut, ClipboardList } from "lucide-react"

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
    options: ["0-2 years (Entry Level)", "3-5 years (Mid-Level)", "6-10 years (Senior)", "10+ years (Expert)"],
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
    // Check if user is logged in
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
      // Save quiz results
      localStorage.setItem("careerpilot_quiz_completed", "true")
      localStorage.setItem("careerpilot_quiz_answers", JSON.stringify(answers))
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

  const handleLogout = () => {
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
          <h1 className="mb-4 text-3xl font-bold text-[#021024]">Assessment Complete!</h1>
          <p className="mb-8 text-lg text-[#052659]">
            Thank you for completing the Career Assessment Quiz. Your personalized career roadmap is being prepared
            based on your responses.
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
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5483B3]">
            <ClipboardList className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#021024]">Career Quiz</h2>
            <p className="text-xs text-[#7DA0CA]">Assessment</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 text-sm font-medium text-[#052659]">Progress</div>
          <div className="mb-1 h-2 w-full overflow-hidden rounded-full bg-[#C1E8FF]/30">
            <div
              className="h-full bg-gradient-to-r from-[#5483B3] to-[#052659] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-[#7DA0CA]">
            {currentQuestion + 1} of {quizQuestions.length} questions
          </p>
        </div>

        <div className="mb-6 space-y-2">
          {quizQuestions.map((q, idx) => (
            <div
              key={q.id}
              className={`rounded-lg p-3 text-sm ${
                idx === currentQuestion
                  ? "bg-[#5483B3]/10 text-[#021024] font-medium"
                  : answers[idx]
                    ? "bg-[#C1E8FF]/20 text-[#052659]"
                    : "text-[#7DA0CA]"
              }`}
            >
              Question {idx + 1}
              {answers[idx] && idx !== currentQuestion && (
                <CheckCircle className="ml-2 inline h-4 w-4 text-[#5483B3]" />
              )}
            </div>
          ))}
        </div>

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

      <div className="ml-64 flex-1 px-6 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8">
            <Button
              onClick={() => router.push("/")}
              variant="ghost"
              className="mb-6 text-[#052659] hover:bg-[#5483B3]/10 hover:text-[#052659]"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
            <h1 className="mb-2 text-3xl font-bold text-[#021024]">Career Assessment Quiz</h1>
            <p className="text-[#052659]">Answer these questions to get personalized career recommendations</p>
          </div>

          {/* Question Card */}
          <Card className="mb-8 border-[#7DA0CA]/20 bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-semibold text-[#021024]">{currentQ.question}</h2>
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                    answers[currentQuestion] === option
                      ? "border-[#5483B3] bg-[#5483B3]/10 text-[#021024]"
                      : "border-[#7DA0CA]/20 bg-white text-[#052659] hover:border-[#5483B3]/50 hover:bg-[#C1E8FF]/10"
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                        answers[currentQuestion] === option ? "border-[#5483B3] bg-[#5483B3]" : "border-[#7DA0CA]/50"
                      }`}
                    >
                      {answers[currentQuestion] === option && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="border-[#7DA0CA]/30 text-[#052659] hover:bg-[#5483B3]/10 disabled:opacity-50 bg-transparent"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!hasAnswer}
              className="bg-[#5483B3] text-white hover:bg-[#052659] disabled:opacity-50"
            >
              {currentQuestion === quizQuestions.length - 1 ? "Complete" : "Next"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
