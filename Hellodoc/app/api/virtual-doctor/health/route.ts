import { json, error } from "@/app/api/_utils"

const PYTHON_URL = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"

// GET /api/virtual-doctor/health
export async function GET() {
  try {
    const res = await fetch(`${PYTHON_URL}/api/health`)
    if (!res.ok) throw new Error(`${res.status}`)
    const data = await res.json()
    return json({ status: "ok", python: data })
  } catch {
    return json({ status: "python_unavailable" }, { status: 503 })
  }
}
