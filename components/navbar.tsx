"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Compass, LogOut } from "lucide-react"
import { useEffect, useState } from "react"

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    router.push("/")
  }

  return (
    <nav className="border-b border-[#7DA0CA]/20 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-[#5483B3]" />
          <span className="text-xl font-bold text-[#021024]">CareerPilot AI</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/about"
            className={`font-medium ${pathname === "/about" ? "text-[#021024]" : "text-[#052659] hover:text-[#021024]"}`}
          >
            About
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5483B3] text-white font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-[#021024]">{user.name}</span>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-[#7DA0CA] text-[#052659] hover:bg-[#C1E8FF]/30 bg-transparent"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button className="bg-[#5483B3] font-semibold text-white hover:bg-[#052659]">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
