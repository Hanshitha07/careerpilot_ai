"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Compass, MessageSquare, FileText, Map, Briefcase, ClipboardList, Users, Home } from "lucide-react"

interface UserData {
  fullName: string
  email: string
  careerField: string
}

const sidebarModules = [
  { id: "home", name: "Home", icon: Home, color: "text-[#052659]", href: "/dashboard/home" },
  { id: "chat", name: "AI Career Chat", icon: MessageSquare, color: "text-[#052659]", href: "/dashboard/chat" },
  { id: "resume", name: "Resume Analyzer", icon: FileText, color: "text-[#052659]", href: "/dashboard/resume" },
  { id: "roadmap", name: "Skill Roadmap", icon: Map, color: "text-[#052659]", href: "/dashboard/roadmap" },
  { id: "jobs", name: "Job Matching", icon: Briefcase, color: "text-[#052659]", href: "/dashboard/jobs" },
  {
    id: "tracker",
    name: "Application Tracker",
    icon: ClipboardList,
    color: "text-[#052659]",
    href: "/dashboard/tracker",
  },
  { id: "network", name: "Network Builder", icon: Users, color: "text-[#052659]", href: "/dashboard/network" },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [userData, setUserData] = useState<UserData | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("careerpilot_user")
    if (!stored) {
      router.push("/login")
      return
    }
    setUserData(JSON.parse(stored))
  }, [router])

  if (!userData) {
    return null
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#C1E8FF]/20 to-white">
      {/* Fixed Left Sidebar */}
      <aside className="w-64 border-r border-[#7DA0CA]/20 bg-white/90 backdrop-blur-sm">
        <div className="flex h-full flex-col">
          <Link
            href="/"
            className="flex items-center gap-2 border-b border-[#7DA0CA]/20 px-6 py-4 hover:bg-[#C1E8FF]/10 transition-colors"
          >
            <Compass className="h-6 w-6 text-[#5483B3]" />
            <span className="text-lg font-bold text-[#021024]">CareerPilot AI</span>
          </Link>

          {/* Sidebar Modules */}
          <nav className="flex-1 space-y-1 p-4">
            {sidebarModules.map((module) => {
              const Icon = module.icon
              const isActive = pathname === module.href
              return (
                <Link
                  key={module.id}
                  href={module.href}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                    isActive
                      ? "bg-[#5483B3]/10 text-[#021024] font-semibold"
                      : "text-[#052659] hover:bg-[#C1E8FF]/20 hover:text-[#021024]"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-[#5483B3]" : module.color}`} />
                  <span className="text-sm">{module.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="border-b border-[#7DA0CA]/20 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2 md:hidden">
              <Compass className="h-5 w-5 text-[#5483B3]" />
              <span className="text-lg font-bold text-[#021024]">CareerPilot</span>
            </div>

            <div></div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-[#5483B3] text-sm font-semibold text-white">
                  {getInitials(userData.fullName)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium text-[#021024] md:block">{userData.fullName}</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}
