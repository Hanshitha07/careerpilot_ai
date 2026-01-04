import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Compass, Brain, Target, Users, Sparkles, TrendingUp, Heart, Shield, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#C1E8FF] via-white to-[#7DA0CA]/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-gradient-to-br from-[#5483B3] to-[#052659] p-6 shadow-lg">
                <Compass className="h-16 w-16 text-white" />
              </div>
            </div>
            <h1 className="mb-6 text-5xl font-bold text-[#021024] text-balance">About CareerPilot AI</h1>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-[#052659]">
              Your intelligent companion in navigating the complex world of career development. We combine cutting-edge
              AI technology with personalized guidance to help you achieve your professional dreams.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-white/80 backdrop-blur-sm p-12 shadow-xl border border-[#7DA0CA]/30">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#C1E8FF] px-4 py-2 text-sm font-semibold text-[#052659]">
                  <Target className="h-4 w-4" />
                  Our Mission
                </div>
                <h2 className="mb-6 text-4xl font-bold text-[#021024] text-balance">
                  Empowering Careers Through AI Innovation
                </h2>
                <p className="mb-4 text-lg leading-relaxed text-[#052659]">
                  At CareerPilot AI, we believe everyone deserves access to world-class career guidance. Our mission is
                  to democratize professional development by providing intelligent, personalized, and accessible career
                  support to professionals at every stage of their journey.
                </p>
                <p className="text-lg leading-relaxed text-[#052659]">
                  We leverage advanced artificial intelligence to analyze your unique skills, aspirations, and market
                  trends, delivering tailored recommendations that help you make informed career decisions with
                  confidence.
                </p>
              </div>
              <div className="grid gap-4 grid-cols-2">
                <div className="rounded-2xl bg-gradient-to-br from-[#5483B3] to-[#7DA0CA] p-6 text-white shadow-lg">
                  <Brain className="h-8 w-8 mb-3" />
                  <div className="text-3xl font-bold mb-1">6</div>
                  <div className="text-sm text-white/90">AI-Powered Tools</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#052659] to-[#5483B3] p-6 text-white shadow-lg">
                  <Zap className="h-8 w-8 mb-3" />
                  <div className="text-3xl font-bold mb-1">Real-Time</div>
                  <div className="text-sm text-white/90">AI Analysis</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#7DA0CA] to-[#C1E8FF] p-6 text-[#021024] shadow-lg">
                  <Sparkles className="h-8 w-8 mb-3" />
                  <div className="text-3xl font-bold mb-1">Smart</div>
                  <div className="text-sm text-[#052659]">Recommendations</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#021024] to-[#052659] p-6 text-white shadow-lg">
                  <Heart className="h-8 w-8 mb-3" />
                  <div className="text-3xl font-bold mb-1">24/7</div>
                  <div className="text-sm text-white/90">AI Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-[#021024]">What We Offer</h2>
            <p className="mx-auto max-w-2xl text-lg text-[#052659]">
              Comprehensive tools and resources designed to accelerate your career growth
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#5483B3] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <Brain className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">AI Career Chat</h3>
              <p className="leading-relaxed text-[#052659]">
                Get instant, personalized career advice from our advanced AI mentor available 24/7 to answer your
                questions and guide your decisions.
              </p>
            </div>

            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#052659] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <Sparkles className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">Resume Analyzer</h3>
              <p className="leading-relaxed text-[#052659]">
                Upload your resume and receive AI-powered insights on how to optimize it for your target roles and stand
                out to recruiters.
              </p>
            </div>

            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#7DA0CA] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <Target className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">Skill Roadmap</h3>
              <p className="leading-relaxed text-[#052659]">
                Get personalized learning paths tailored to your career goals with curated resources and milestones to
                track your progress.
              </p>
            </div>

            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#052659] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <Zap className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">Job Matching</h3>
              <p className="leading-relaxed text-[#052659]">
                Discover opportunities perfectly aligned with your skills, experience, and aspirations through
                intelligent job matching algorithms.
              </p>
            </div>

            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#7DA0CA] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <TrendingUp className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">Application Tracker</h3>
              <p className="leading-relaxed text-[#052659]">
                Organize and manage all your job applications in one place with status tracking and follow-up reminders.
              </p>
            </div>

            <div className="group rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-lg border-t-4 border-t-[#5483B3] hover:shadow-xl transition-all">
              <div className="mb-4 inline-flex rounded-full bg-[#C1E8FF] p-3">
                <Users className="h-6 w-6 text-[#052659]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#021024]">Network Builder</h3>
              <p className="leading-relaxed text-[#052659]">
                Expand your professional network strategically with AI-powered connection recommendations and networking
                tips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-[#021024]">Our Core Values</h2>
            <p className="mx-auto max-w-2xl text-lg text-[#052659]">The principles that guide everything we do</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-gradient-to-br from-[#5483B3] to-[#7DA0CA] p-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-[#021024]">Trust & Privacy</h3>
              <p className="leading-relaxed text-[#052659]">
                Your data is secure and confidential. We never share your information without your explicit consent.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-gradient-to-br from-[#052659] to-[#5483B3] p-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-[#021024]">User-Centric</h3>
              <p className="leading-relaxed text-[#052659]">
                Every feature is designed with your success in mind. Your goals are our priority.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-gradient-to-br from-[#7DA0CA] to-[#C1E8FF] p-4">
                  <Sparkles className="h-8 w-8 text-[#052659]" />
                </div>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-[#021024]">Innovation</h3>
              <p className="leading-relaxed text-[#052659]">
                We continuously evolve our AI technology to provide you with the most advanced career guidance tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl bg-gradient-to-br from-[#021024] to-[#052659] p-12 text-center shadow-2xl">
            <h2 className="mb-4 text-4xl font-bold text-white text-balance">Ready to Transform Your Career?</h2>
            <p className="mb-8 text-xl text-[#C1E8FF]">
              Join thousands of professionals who are already using CareerPilot AI to achieve their career goals.
            </p>
            <Link href="/login">
              <Button
                size="lg"
                className="bg-[#5483B3] text-white hover:bg-[#7DA0CA] font-semibold text-lg px-8 py-6 h-auto shadow-lg"
              >
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#7DA0CA]/20 bg-white/50 px-6 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[#052659]">© 2026 CareerPilot AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
