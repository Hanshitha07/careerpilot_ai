"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Compass } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    careerField: "",
    password: "",
  })

  useEffect(() => {
    const existingUser = localStorage.getItem("careerpilot_user")
    if (existingUser) {
      router.push("/dashboard")
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    localStorage.setItem("careerpilot_user", JSON.stringify(formData))

    router.push("/dashboard/home")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#052659] to-[#021024] flex items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5483B3]/10">
            <Compass className="h-6 w-6 text-[#5483B3]" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-[#021024]">Welcome to CareerPilot AI</CardTitle>
            <CardDescription className="mt-2 text-[#052659]">
              Enter your details to start your career journey
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-[#021024] font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#021024] font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="careerField" className="text-[#021024] font-medium">
                Career Field
              </Label>
              <Select
                value={formData.careerField}
                onValueChange={(value) => setFormData({ ...formData, careerField: value })}
                required
              >
                <SelectTrigger className="border-[#7DA0CA]/30 focus:border-[#5483B3]">
                  <SelectValue placeholder="Select your field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#021024] font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="border-[#7DA0CA]/30 focus:border-[#5483B3]"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-[#5483B3] font-semibold text-white hover:bg-[#052659]"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-[#052659]">
            Don't have an account?{" "}
            <Link href="/" className="font-medium text-[#5483B3] hover:underline">
              Learn more
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
