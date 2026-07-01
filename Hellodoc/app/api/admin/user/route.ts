import type { NextRequest } from "next/server"
import { requireAuth } from "@/lib/auth"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { error, json } from "@/app/api/_utils"

// GET /api/admin/user?page=1&pageSize=10
export async function GET(req: NextRequest) {
    const auth = await requireAuth(["admin"])
    if (!auth) return error("Unauthorized", 401)
    await connectDB()
    const { searchParams } = new URL(req.url)
    const page = Number(searchParams.get("page") || "1")
    const pageSize = Math.min(Number(searchParams.get("pageSize") || "10"), 50)
    const filter = { role: "user" }
    const [items, total] = await Promise.all([
        User.find(filter)
            .select("-passwordHash")
            .sort({ createdAt: -1 })
            .skip((page - 1) * pageSize)
            .limit(pageSize),
        User.countDocuments(filter),
    ])
    return json({ items, total, page, pageSize })
}
