import { error, json } from "@/app/api/_utils"

const PYTHON_URL = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"

// GET /api/virtual-doctor/history
export async function GET() {
  try {
    const res = await fetch(`${PYTHON_URL}/api/history`, { credentials: "omit" })
    if (!res.ok) throw new Error(`${res.status}`)
    const data = await res.json()
    return json(data)
  } catch (e: any) {
    return error("Could not fetch history", 502)
  }
}
