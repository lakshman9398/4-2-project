import { error, json } from "@/app/api/_utils"
import type { NextRequest } from "next/server"

const PYTHON_URL = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"

// GET /api/virtual-doctor/sessions
export async function GET() {
  try {
    const res = await fetch(`${PYTHON_URL}/api/sessions`, { credentials: "omit" })
    if (!res.ok) throw new Error(`${res.status}`)
    return json(await res.json())
  } catch (e: any) {
    return error("Could not fetch sessions", 502)
  }
}

// POST /api/virtual-doctor/sessions  → new chat
export async function POST() {
  try {
    const res = await fetch(`${PYTHON_URL}/api/new-chat`, { method: "POST", credentials: "omit" })
    if (!res.ok) throw new Error(`${res.status}`)
    return json(await res.json())
  } catch (e: any) {
    return error("Could not start new chat", 502)
  }
}
