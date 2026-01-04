"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { FileText, Upload, Send, Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function ResumePage() {
  const [file, setFile] = useState<File | null>(null)
  const [resumeText, setResumeText] = useState<string>("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string, resumeContent: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("analyze") || messages.length === 1) {
      return `I've analyzed your resume! Here's my comprehensive feedback:

**Strengths:**
• Clear and professional structure
• Good use of action verbs and quantifiable achievements
• Relevant technical skills and competencies listed

**Areas for Improvement:**
1. **Summary Section**: Consider adding a compelling professional summary at the top that highlights your unique value proposition
2. **Keywords**: Ensure industry-specific keywords are included for ATS optimization
3. **Metrics**: Add more quantifiable results (percentages, numbers, dollar amounts) to demonstrate impact
4. **Formatting**: Use consistent formatting throughout for a polished look

**Recommendations:**
• Tailor your resume for each job application
• Keep it concise (1-2 pages for most professionals)
• Use bullet points for easy scanning
• Include relevant certifications and projects

Would you like me to elaborate on any specific section?`
    }

    if (lowerMessage.includes("strength") || lowerMessage.includes("good")) {
      return `Your resume shows several strong points:

• **Professional Experience**: You've clearly outlined your responsibilities and achievements
• **Skills Section**: Well-organized technical and soft skills
• **Achievement-Oriented**: Good use of metrics and results

These elements make your resume stand out to both ATS systems and hiring managers.`
    }

    if (lowerMessage.includes("weakness") || lowerMessage.includes("improve") || lowerMessage.includes("better")) {
      return `Here are key areas where you can enhance your resume:

1. **Professional Summary**: Add a 2-3 line summary highlighting your expertise and career goals
2. **Action Verbs**: Use stronger action verbs like "spearheaded," "orchestrated," "pioneered"
3. **Quantification**: Include more numbers - revenue impact, team size, efficiency gains
4. **Keywords**: Research job descriptions and incorporate industry-specific terms
5. **White Space**: Ensure adequate spacing for better readability

Focus on these improvements to significantly boost your resume's effectiveness!`
    }

    if (lowerMessage.includes("ats") || lowerMessage.includes("system")) {
      return `To optimize your resume for ATS (Applicant Tracking Systems):

**Essential Tips:**
• Use standard section headings (Experience, Education, Skills)
• Include relevant keywords from the job description
• Avoid complex formatting, tables, or graphics
• Use common fonts (Arial, Calibri, Times New Roman)
• Save as .docx or .pdf format
• Spell out acronyms at least once
• Use standard bullet points

Your resume should pass ATS screening while remaining visually appealing to human recruiters.`
    }

    if (lowerMessage.includes("skill") || lowerMessage.includes("technical")) {
      return `Your skills section analysis:

**Technical Skills**: List both hard and soft skills relevant to your target role. Group them logically (e.g., Programming Languages, Tools, Frameworks).

**Recommendations:**
• Prioritize in-demand skills for your industry
• Include proficiency levels if relevant
• Add emerging technologies you're learning
• Balance technical and interpersonal skills
• Remove outdated or irrelevant skills

Make sure your skills align with the job requirements you're targeting!`
    }

    if (lowerMessage.includes("format") || lowerMessage.includes("design")) {
      return `Resume formatting best practices:

**Structure:**
• Use clear section headings
• Maintain consistent spacing and margins
• Choose a professional, readable font (10-12pt)
• Use bullet points for easy scanning
• Keep to 1-2 pages maximum

**Visual Hierarchy:**
• Bold section headers
• Use subtle color accents (like your navy theme)
• Ensure adequate white space
• Align text consistently

A well-formatted resume shows attention to detail and professionalism!`
    }

    return `That's a great question! Based on your resume, I'd recommend focusing on:

• Highlighting measurable achievements with specific metrics
• Tailoring your content to match job descriptions
• Ensuring ATS compatibility with proper formatting
• Including relevant keywords for your target industry
• Keeping information current and removing outdated items

Feel free to ask about specific sections like experience, education, or skills for more detailed feedback!`
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0]
    if (!uploadedFile) return

    setFile(uploadedFile)
    setIsAnalyzing(true)

    try {
      const text = await uploadedFile.text()
      setResumeText(text)

      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content:
          "I've uploaded my resume. Please analyze it and provide feedback on strengths, weaknesses, and suggestions for improvement.",
      }
      setMessages([userMessage])

      // Simulate AI processing
      setTimeout(() => {
        setIsTyping(true)
        setIsAnalyzing(false)

        // Generate AI response after delay
        setTimeout(() => {
          const aiResponse: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: generateAIResponse(userMessage.content, text),
          }
          setMessages((prev) => [...prev, aiResponse])
          setIsTyping(false)
        }, 1500)
      }, 1000)
    } catch (error) {
      console.error("Error reading file:", error)
      setIsAnalyzing(false)
    }
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(input, resumeText),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleRemoveFile = () => {
    setFile(null)
    setResumeText("")
    setMessages([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-[#C1E8FF]/20 to-white">
      {/* Header */}
      <div className="border-b border-[#7DA0CA]/20 bg-white/80 p-6 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-2 text-3xl font-bold text-[#021024] text-balance">Resume Analyzer</h1>
          <p className="text-[#5483B3]">Upload your resume and get AI-powered insights to improve your job prospects</p>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Upload Section */}
        <div className="w-80 border-r border-[#7DA0CA]/20 bg-white p-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[#021024]">Upload Resume</h2>

            {!file ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-lg border-2 border-dashed border-[#5483B3] bg-[#C1E8FF]/10 p-8 text-center transition-all hover:border-[#052659] hover:bg-[#C1E8FF]/20"
              >
                <Upload className="mx-auto mb-3 h-12 w-12 text-[#5483B3]" />
                <p className="mb-1 text-sm font-medium text-[#021024]">Click to upload</p>
                <p className="text-xs text-[#7DA0CA]">PDF, DOC, DOCX, or TXT</p>
              </div>
            ) : (
              <div className="rounded-lg border border-[#7DA0CA]/30 bg-[#C1E8FF]/10 p-4">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <FileText className="mt-1 h-5 w-5 text-[#052659]" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#021024]">{file.name}</p>
                      <p className="text-xs text-[#7DA0CA]">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <button onClick={handleRemoveFile} className="text-[#7DA0CA] hover:text-[#052659]">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="w-full border-[#5483B3] text-[#052659] hover:bg-[#C1E8FF]/20"
                  size="sm"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Replace File
                </Button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />

            {isAnalyzing && (
              <div className="flex items-center gap-2 rounded-lg bg-[#C1E8FF]/20 p-3">
                <Loader2 className="h-4 w-4 animate-spin text-[#052659]" />
                <span className="text-sm text-[#021024]">Analyzing resume...</span>
              </div>
            )}

            <div className="rounded-lg border border-[#7DA0CA]/30 bg-[#C1E8FF]/5 p-4">
              <h3 className="mb-2 text-sm font-semibold text-[#021024]">Tips</h3>
              <ul className="space-y-1 text-xs text-[#5483B3]">
                <li>• Upload a recent version of your resume</li>
                <li>• Ensure the file is properly formatted</li>
                <li>• Ask specific questions for better insights</li>
                <li>• Update based on AI recommendations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <div className="flex flex-1 flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <FileText className="mx-auto mb-4 h-16 w-16 text-[#7DA0CA]" />
                    <h3 className="mb-2 text-xl font-semibold text-[#021024]">No Resume Uploaded</h3>
                    <p className="text-sm text-[#5483B3]">
                      Upload your resume to start receiving AI-powered feedback and insights
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.role === "user"
                            ? "bg-[#052659] text-white"
                            : "border border-[#7DA0CA]/30 bg-white text-[#021024]"
                        }`}
                      >
                        <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl border border-[#7DA0CA]/30 bg-white px-4 py-3">
                    <Loader2 className="h-4 w-4 animate-spin text-[#5483B3]" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-[#7DA0CA]/20 bg-white p-4">
            <form onSubmit={handleSendMessage} className="mx-auto max-w-3xl">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={file ? "Ask questions about your resume..." : "Upload a resume to start chatting..."}
                  disabled={!file || isTyping}
                  className="flex-1 rounded-lg border border-[#7DA0CA]/30 bg-white px-4 py-3 text-sm text-[#021024] placeholder:text-[#7DA0CA] focus:border-[#5483B3] focus:outline-none focus:ring-2 focus:ring-[#5483B3]/20 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || !file || isTyping}
                  className="bg-[#052659] px-6 hover:bg-[#021024]"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
