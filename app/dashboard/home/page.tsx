"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  MessageSquare,
  FileText,
  Map,
  Briefcase,
  ClipboardList,
  Users,
  CheckCircle,
  Target,
  Rocket,
  ArrowRight,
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
      <section className="bg-gradient-to-br from-[#052659] to-[#021024] px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-3 text-4xl font-bold text-balance">Welcome back, {getFirstName(userData.fullName)}! 👋</h1>
          <p className="mb-8 text-lg text-white/90">Let's continue building your career journey together</p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5 text-[#C1E8FF]" />
                <span className="text-sm font-medium text-white/80">Active Tools</span>
              </div>
              <p className="text-3xl font-bold">6 Modules</p>
            </div>

            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-[#C1E8FF]" />
                <span className="text-sm font-medium text-white/80">Tasks Completed</span>
              </div>
              <p className="text-3xl font-bold">0 / 10</p>
            </div>

            <div className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-[#C1E8FF]" />
                <span className="text-sm font-medium text-white/80">Career Goals</span>
              </div>
              <p className="text-3xl font-bold">3 Active</p>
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
                <Link href={feature.href} key={feature.id} className="block group">
                  <Card
                    className={`h-full border-2 border-transparent ${feature.borderColor} border-t-4 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-[#5483B3]/30 overflow-hidden relative`}
                  >
                    <div
                      className={`absolute inset-0 ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    <CardHeader className="relative z-10 pb-3">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`flex-shrink-0 rounded-xl ${feature.bgColor} p-3 ${feature.color} shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg font-bold text-[#021024] group-hover:text-[#052659] transition-colors">
                          {feature.title}
                        </CardTitle>
                      </div>
                      <CardDescription className="text-sm leading-relaxed text-[#052659]/80 group-hover:text-[#052659] transition-colors">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="relative z-10 pt-0">
                      <div className="flex items-center gap-2 text-[#5483B3] font-semibold group-hover:text-[#052659] transition-colors">
                        <span>Explore Tool</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
