import type { NextRequest } from "next/server"
import { connectDB } from "@/lib/db"
import { VirtualDoctorInteraction } from "@/models/VirtualDoctorInteraction"


import { error, json } from "@/app/api/_utils"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { symptoms } = body

    if (!symptoms) {
      return error("Symptoms are required", 400)
    }

    // Forward request to Python backend
    const backendUrl = process.env.PYTHON_BACKEND_URL || "http://localhost:8000"
    const response = await fetch(`${backendUrl}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: symptoms }),
    })

    if (!response.ok) {
      console.error("Backend error:", response.status, await response.text())
      return error("Failed to get response from virtual doctor", 502)
    }

    const data = await response.json()

    // Save interaction log (optional, but good for history)
    // Note: The python backend also saves history if configured with Mongo
    await connectDB()
    // We might want to adjust the model to match the new data structure or make fields optional
    // For now, let's try to save what we can or skip if schema doesn't match
    try {
      await VirtualDoctorInteraction.create({
        userId: body.userId || "anonymous", // Handle missing userId
        inputSymptoms: symptoms,
        predictedDiseases: [], // Python backend doesn't return this format anymore
        explanation: data.response,
        modelUsed: "hellodoc-ai",
        modelVersion: "1.0",
      })
    } catch (e) {
      console.warn("Failed to save interaction log:", e)
    }

    return json({
      response: data.response,
      related_doctors: data.related_doctors || []
    })
  } catch (e) {
    console.error(e)
    return error("Internal Server Error", 500)
  }
}
