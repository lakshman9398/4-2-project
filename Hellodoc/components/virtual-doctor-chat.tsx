"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

type Msg = { from: "user" | "bot"; text: string; relatedDoctors?: any[] }

export function VirtualDoctorChat() {
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: "Hi! Describe your symptoms to begin." }])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function runPrediction() {
    if (!input.trim()) return
    const userMsg: Msg = { from: "user", text: input }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setLoading(true)
    try {
      const res = await fetch("/api/virtual-doctor/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: userMsg.text }),
      })

      if (!res.ok) throw new Error(res.statusText)

      const data = await res.json()

      // Simulate streaming for the main text response
      const fullText = data.response
      let acc = ""
      const step = Math.max(1, Math.floor(fullText.length / 50))

      for (let i = 0; i < fullText.length; i += step) {
        acc = fullText.slice(0, i + step)
        await new Promise((r) => setTimeout(r, 10))
        setMessages((m) => {
          const last = m[m.length - 1]
          if (last.from === "bot" && last.text !== "Sorry, something went wrong.") {
            return [...m.slice(0, -1), { from: "bot", text: acc }]
          }
          return [...m, { from: "bot", text: acc }]
        })
      }

      // Final update with related doctors
      setMessages((m) => {
        return [...m.slice(0, -1), { from: "bot", text: fullText, relatedDoctors: data.related_doctors }]
      })

    } catch (e: any) {
      console.error(e)
      setMessages((m) => [...m, { from: "bot", text: "Sorry, something went wrong." }])
    } finally {
      setLoading(false)
    }
  }


  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-pretty">Virtual Doctor</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div
          className="border rounded-md p-3 h-64 overflow-auto bg-background"
          role="log"
          aria-live="polite"
          aria-label="Chat transcript"
        >
          {messages.map((m, i) => (
            <div key={i} className={m.from === "user" ? "text-right" : "text-left"}>
              <span className={`inline-block px-3 py-2 my-1 rounded-md ${m.from === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
                {m.text}
              </span>
              {m.relatedDoctors && m.relatedDoctors.length > 0 && (
                <div className="mt-2 text-left">
                  <p className="text-xs text-muted-foreground mb-1">Recommended Doctors:</p>
                  <div className="flex flex-wrap gap-2">
                    {m.relatedDoctors.map((doc: any, j: number) => (
                      <div key={j} className="border p-2 rounded text-xs bg-background">
                        <div className="font-semibold">{doc.name}</div>
                        <div className="text-muted-foreground">{doc.specialization}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          {loading ? <div className="text-sm text-muted-foreground">Thinking...</div> : null}
        </div>
        <Textarea
          aria-label="Symptom input"
          placeholder="Describe your symptoms..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex items-center gap-2">
          <Button onClick={runPrediction} disabled={loading || !input.trim()}>
            Run prediction
          </Button>
          <Button variant="secondary" asChild>
            <a href="/doctors">Book a doctor</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
