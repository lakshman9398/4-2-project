import type { NextRequest } from "next/server"
import { error, json } from "@/app/api/_utils"

const PYTHON_URL = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"

async function proxyToPython(path: string, method: string, body?: object) {
  const res = await fetch(`${PYTHON_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  if (!res.ok) throw new Error(`Python backend error: ${res.status}`)
  return res.json()
}

// POST /api/virtual-doctor/chat  { message }
export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()
    if (!message) return error("message is required", 400)
    const data = await proxyToPython("/api/chat", "POST", { message })
    return json(data)
  } catch (e: any) {
    console.error("[VD chat]", e.message)
    return error("Virtual doctor unavailable", 502)
  }
}
