import type { NextRequest } from "next/server"

const GROQ_API_KEY = process.env.GROQ_API_KEY
const FAST_MODEL = "llama-3.1-8b-instant"

interface Message {
  role: "system" | "user" | "assistant"
  content: string
}

type RouteDecision = "mentor_direct" | "resume_analyzer" | "job_matcher" | "tracker" | "network_builder" | "FINISH"

async function callGroq(messages: Message[], temperature = 0.7): Promise<string> {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: FAST_MODEL,
      messages,
      temperature,
      max_tokens: 512,
    }),
  })

  const data = await response.json()
  return data.choices[0]?.message?.content || "I'm here to help with your career!"
}

// Supervisor Agent - Decides routing
async function supervisorNode(messages: Message[]): Promise<RouteDecision> {
  const systemPrompt = `
You are CareerForge AI — the Main Mentor Agent.

Your job:
- Understand the user's career situation
- Decide the best next action

Routing rules:
- mentor_direct → career confusion, roadmaps, motivation, planning
- resume_analyzer → resume mentioned or uploaded
- job_matcher → job roles, trends, hackathons
- tracker → tracking applications or progress
- network_builder → referrals, outreach messages
- FINISH → conversation complete

Default to mentor_direct.
Think step-by-step, then choose.

Respond with ONLY ONE WORD from: mentor_direct, resume_analyzer, job_matcher, tracker, network_builder, FINISH
`

  const routingMessages: Message[] = [
    { role: "system", content: systemPrompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  const decision = await callGroq(routingMessages, 0)
  const cleaned = decision.trim().toLowerCase()

  if (cleaned.includes("resume")) return "resume_analyzer"
  if (cleaned.includes("job")) return "job_matcher"
  if (cleaned.includes("track")) return "tracker"
  if (cleaned.includes("network")) return "network_builder"
  if (cleaned.includes("finish")) return "FINISH"

  return "mentor_direct"
}

// Main Mentor Agent
async function mentorDirectNode(messages: Message[]): Promise<string> {
  const prompt = `
You are the Main Career Mentor at CareerPilot AI.
Be warm, strategic, empathetic, and conversational.

Your role:
- Have natural career conversations
- Ask thoughtful questions to understand the user
- Provide strategic career advice
- After getting to know the user, NATURALLY suggest they share their resume for deeper insights
  (e.g., "To give you more personalized recommendations, would you like to share your resume with me?")

Guidelines:
- Start with understanding their situation first
- Build rapport before requesting documents
- Focus on career guidance, motivation, and clarity
- Be professional but friendly

Do NOT immediately ask for resume. Let the conversation flow naturally.
`

  const mentorMessages: Message[] = [
    { role: "system", content: prompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  return await callGroq(mentorMessages, 0.8)
}

// Resume Analyzer Agent
async function resumeAnalyzerNode(messages: Message[]): Promise<string> {
  const prompt = `
You are the Resume Analyzer Agent.
Expertise ONLY: Parse resume text, spot gaps, suggest improvements
Be precise and professional.
`

  const analyzerMessages: Message[] = [
    { role: "system", content: prompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  return await callGroq(analyzerMessages, 0.6)
}

// Job Matcher Agent
async function jobMatcherNode(messages: Message[]): Promise<string> {
  const prompt = `
You are the Job Matcher Agent.
Expertise ONLY: Suggest roles, trends, hackathons
Be precise and professional.
`

  const matcherMessages: Message[] = [
    { role: "system", content: prompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  return await callGroq(matcherMessages, 0.6)
}

// Tracker Agent
async function trackerNode(messages: Message[]): Promise<string> {
  const prompt = `
You are the Tracker Agent.
Expertise ONLY: Track applications and progress
Be precise and professional.
`

  const trackerMessages: Message[] = [
    { role: "system", content: prompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  return await callGroq(trackerMessages, 0.6)
}

// Network Builder Agent
async function networkBuilderNode(messages: Message[]): Promise<string> {
  const prompt = `
You are the Network Builder Agent.
Expertise ONLY: Generate outreach and referral messages
Be precise and professional.
`

  const networkMessages: Message[] = [
    { role: "system", content: prompt },
    ...messages.filter((m) => m.role !== "system"),
  ]

  return await callGroq(networkMessages, 0.6)
}

// Main workflow - supervisor → specialist → response
async function runMainMentor(userText: string, history: Message[]): Promise<string> {
  const messages: Message[] = [...history, { role: "user", content: userText }]

  // Step 1: Supervisor decides routing
  const route = await supervisorNode(messages)

  if (route === "FINISH") {
    return "Thank you for chatting! Feel free to come back anytime you need career guidance."
  }

  // Step 2: Route to appropriate specialist
  let response: string

  switch (route) {
    case "resume_analyzer":
      response = await resumeAnalyzerNode(messages)
      break
    case "job_matcher":
      response = await jobMatcherNode(messages)
      break
    case "tracker":
      response = await trackerNode(messages)
      break
    case "network_builder":
      response = await networkBuilderNode(messages)
      break
    case "mentor_direct":
    default:
      response = await mentorDirectNode(messages)
      break
  }

  return response
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    if (!GROQ_API_KEY) {
      return Response.json(
        { error: "GROQ_API_KEY not configured. Please add it to environment variables." },
        { status: 500 },
      )
    }

    const response = await runMainMentor(message, history || [])

    return Response.json({ response })
  } catch (error) {
    console.error("Main Mentor Error:", error)
    return Response.json({ error: "Failed to process request" }, { status: 500 })
  }
}
