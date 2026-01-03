"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Users, TrendingUp, Sparkles, ClipboardCheck } from "lucide-react"

export default function AboutPage() {
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const existingUser = localStorage.getItem("careerpilot_user")
    setIsLoggedIn(!!existingUser)
    setIsCheckingAuth(false)
  }, [])

  const handleGetStarted = () => {
    const existingUser = localStorage.getItem("careerpilot_user")
    if (existingUser) {
      router.push("/dashboard/home")
    } else {
      router.push("/login")
    }
  }

  const handleQuizClick = () => {
    const existingUser = localStorage.getItem("careerpilot_user")
    if (existingUser) {
      router.push("/quiz")
    } else {
      router.push("/login")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#C1E8FF]/30 to-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* Hero Section */}
        <section className="mb-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#5483B3]/10 px-4 py-2 text-sm font-medium text-[#052659]">
            <Sparkles className="h-4 w-4" />
            AI-Powered Career Guidance
          </div>
          <h1 className="mb-6 text-5xl font-bold text-[#021024] text-balance">Your Personal AI Career Mentor</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-[#052659] text-pretty">
            CareerPilot AI is an intelligent agentic AI system designed to guide professionals through every stage of
            their career journey with personalized insights and actionable strategies.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={handleGetStarted}
              disabled={isCheckingAuth}
              className="h-12 bg-[#5483B3] px-8 text-base font-semibold text-white hover:bg-[#052659]"
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={handleQuizClick}
              disabled={isCheckingAuth}
              variant="outline"
              className="h-12 border-2 border-[#052659] px-8 text-base font-semibold text-[#052659] hover:bg-[#052659] hover:text-white bg-transparent"
            >
              <ClipboardCheck className="mr-2 h-5 w-5" />
              Career Assessment Quiz
            </Button>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-[#021024]">What Makes CareerPilot AI Different</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-[#7DA0CA]/20 bg-white p-8 shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#5483B3]/10">
                <Target className="h-6 w-6 text-[#5483B3]" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[#021024]">Personalized Strategy</h3>
              <p className="text-[#052659] text-pretty">
                Receive tailored career advice based on your unique background, goals, and industry trends. Our AI
                adapts to your specific situation.
              </p>
            </div>

            <div className="rounded-xl border border-[#7DA0CA]/20 bg-white p-8 shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#5483B3]/10">
                <Users className="h-6 w-6 text-[#5483B3]" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[#021024]">Expert-Level Guidance</h3>
              <p className="text-[#052659] text-pretty">
                Access insights from thousands of successful career paths. Get recommendations that have been proven to
                work in real-world scenarios.
              </p>
            </div>

            <div className="rounded-xl border border-[#7DA0CA]/20 bg-white p-8 shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#5483B3]/10">
                <TrendingUp className="h-6 w-6 text-[#5483B3]" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[#021024]">Continuous Growth</h3>
              <p className="text-[#052659] text-pretty">
                Track your progress, set milestones, and receive ongoing support as you advance. Your AI mentor grows
                with you.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-[#021024]">How It Works</h2>
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="flex gap-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#5483B3] text-lg font-bold text-white">
                1
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#021024]">Create Your Profile</h3>
                <p className="text-[#052659]">
                  Tell us about your background, skills, and career aspirations. The more we know, the better we can
                  help.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#5483B3] text-lg font-bold text-white">
                2
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#021024]">Get AI-Powered Insights</h3>
                <p className="text-[#052659]">
                  Our agentic AI analyzes your profile and creates a personalized career roadmap tailored to your goals.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#5483B3] text-lg font-bold text-white">
                3
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#021024]">Take Action & Grow</h3>
                <p className="text-[#052659]">
                  Follow personalized recommendations, track your progress, and achieve your career milestones with
                  confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="rounded-2xl bg-gradient-to-br from-[#052659] to-[#021024] p-12 text-center shadow-xl">
          <h2 className="mb-4 text-3xl font-bold text-white text-balance">Ready to Transform Your Career?</h2>
          <p className="mb-8 text-lg text-[#C1E8FF] text-pretty">
            Join thousands of professionals who are taking control of their career path with AI-powered guidance.
          </p>
          <Button
            onClick={handleGetStarted}
            disabled={isCheckingAuth}
            className="h-12 bg-[#5483B3] px-8 text-base font-semibold text-white hover:bg-[#7DA0CA]"
          >
            Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </section>
      </main>
    </div>
  )
}
