"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  MessageSquare,
  FileText,
  Map,
  Briefcase,
  ClipboardList,
  Users,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

interface UserData {
  fullName: string
  email: string
  careerField: string
}

const features = [
  {
    id: "chat",
    title: "AI Career Chat",
    description: "Get personalized career guidance and mentorship powered by advanced AI technology.",
    icon: MessageSquare,
    color: "text-[#5483B3]",
    bgColor: "bg-[#5483B3]/10",
    borderColor: "border-t-[#5483B3]",
    href: "/dashboard/chat",
  },
  {
    id: "resume",
    title: "Resume Analyzer",
    description: "Upload your resume for AI-powered analysis and improvement recommendations.",
    icon: FileText,
    color: "text-[#052659]",
    bgColor: "bg-[#052659]/10",
    borderColor: "border-t-[#052659]",
    href: "/dashboard/resume",
  },
  {
    id: "roadmap",
    title: "Skill Roadmap",
    description: "Create a personalized learning path to develop the skills you need for your dream career.",
    icon: Map,
    color: "text-[#7DA0CA]",
    bgColor: "bg-[#7DA0CA]/10",
    borderColor: "border-t-[#7DA0CA]",
    href: "/dashboard/roadmap",
  },
  {
    id: "jobs",
    title: "Job Matching",
    description: "Find the perfect job opportunities that match your skills, experience, and career goals.",
    icon: Briefcase,
    color: "text-[#052659]",
    bgColor: "bg-[#052659]/10",
    borderColor: "border-t-[#052659]",
    href: "/dashboard/jobs",
  },
  {
    id: "tracker",
    title: "Application Tracker",
    description: "Keep track of all your job applications in one place with status updates and reminders.",
    icon: ClipboardList,
    color: "text-[#7DA0CA]",
    bgColor: "bg-[#7DA0CA]/10",
    borderColor: "border-t-[#7DA0CA]",
    href: "/dashboard/tracker",
  },
  {
    id: "network",
    title: "Network Builder",
    description: "Connect with industry professionals and expand your professional network strategically.",
    icon: Users,
    color: "text-[#5483B3]",
    bgColor: "bg-[#5483B3]/10",
    borderColor: "border-t-[#5483B3]",
    href: "/dashboard/network",
  },
]

export default function DashboardHomePage() {
  const [userData, setUserData] = useState<UserData | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("careerpilot_user")
    if (stored) {
      setUserData(JSON.parse(stored))
    }
  }, [])

  if (!userData) {
    return null
  }

  const getFirstName = (fullName: string) => {
    return fullName.split(" ")[0]
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#23314A] to-[#23314A]/90 px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-3 text-4xl font-bold text-balance">Welcome back, {getFirstName(userData.fullName)}! 👋</h1>
          <p className="mb-8 text-lg text-white/90">
            Your career in <span className="font-semibold text-[#DB8084]">{userData.careerField}</span> is looking
            bright
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#DB8084]" />
                <span className="text-sm font-medium text-white/80">Career Readiness</span>
              </div>
              <p className="text-3xl font-bold">95%</p>
            </div>

            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#DB8084]" />
                <span className="text-sm font-medium text-white/80">AI Support</span>
              </div>
              <p className="text-3xl font-bold">24/7</p>
            </div>

            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#DB8084]" />
                <span className="text-sm font-medium text-white/80">Opportunities</span>
              </div>
              <p className="text-3xl font-bold">1000+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-[#021024]">Your Career Tools</h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.id}
                  className={`group border border-[#7DA0CA]/20 ${feature.borderColor} border-t-4 shadow-md transition-all hover:shadow-lg`}
                >
                  <CardHeader>
                    <div className={`mb-3 inline-flex rounded-lg ${feature.bgColor} p-3 ${feature.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg text-[#021024]">{feature.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-[#052659]">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={feature.href}>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-[#5483B3] hover:bg-[#5483B3]/10 hover:text-[#052659]"
                      >
                        Learn More →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
