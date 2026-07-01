import type { NextRequest } from "next/server"
import { error, json } from "@/app/api/_utils"

const PYTHON_URL = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"

// GET /api/virtual-doctor/sessions/[id]
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const res = await fetch(`${PYTHON_URL}/api/session/${params.id}`, { credentials: "omit" })
    if (!res.ok) throw new Error(`${res.status}`)
    return json(await res.json())
  } catch (e: any) {
    return error("Session not found", 404)
  }
}

// DELETE /api/virtual-doctor/sessions/[id]
export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const res = await fetch(`${PYTHON_URL}/api/session/${params.id}`, {
      method: "DELETE",
      credentials: "omit",
    })
    if (!res.ok) throw new Error(`${res.status}`)
    return json(await res.json())
  } catch (e: any) {
    return error("Could not delete session", 502)
  }
}
