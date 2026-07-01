/**
 * lib/chat.js
 *
 * All calls go through Next.js API routes (/api/virtual-doctor/*).
 * The Next.js server is the only thing that talks to the Python chatbot
 * at localhost:8000. The browser never calls the Python server directly.
 */

// ──────────────────────────────────────────────
// Chat
// ──────────────────────────────────────────────

export async function sendMessage(message) {
  const res = await fetch("/api/virtual-doctor/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
    credentials: "include",
  })
  return res.json()
}

export async function getHistory() {
  const res = await fetch("/api/virtual-doctor/history", { credentials: "include" })
  return res.json()
}

export async function getSessions() {
  const res = await fetch("/api/virtual-doctor/sessions", { credentials: "include" })
  return res.json()
}

export async function startNewChat() {
  const res = await fetch("/api/virtual-doctor/sessions", {
    method: "POST",
    credentials: "include",
  })
  return res.json()
}

export async function clearChat() {
  // Re-uses startNewChat — effectively resets the session
  return startNewChat()
}

export async function loadSession(sessionId) {
  const res = await fetch(`/api/virtual-doctor/sessions/${sessionId}`, {
    credentials: "include",
  })
  return res.json()
}

export async function deleteSession(sessionId) {
  const res = await fetch(`/api/virtual-doctor/sessions/${sessionId}`, {
    method: "DELETE",
    credentials: "include",
  })
  return res.json()
}

// ──────────────────────────────────────────────
// Disease Prediction (AI virtual doctor)
// ──────────────────────────────────────────────

export async function predictDisease(userId, symptoms) {
  const res = await fetch("/api/virtual-doctor/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, symptoms }),
    credentials: "include",
  })
  return res.json()
}

export async function getRecentPredictions() {
  const res = await fetch("/api/dashboard/recent-predictions", { credentials: "include" })
  return res.json()
}

// ──────────────────────────────────────────────
// Doctors
// ──────────────────────────────────────────────

export async function getDoctors() {
  const res = await fetch("/api/doctors", { credentials: "include" })
  return res.json()
}

export async function getRelatedDoctors(symptoms) {
  const res = await fetch("/api/virtual-doctor/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms }),
    credentials: "include",
  })
  const data = await res.json()
  return data.related_doctors || []
}

// ──────────────────────────────────────────────
// User / Auth
// ──────────────────────────────────────────────

export async function getCurrentUser() {
  const res = await fetch("/api/auth/me", { credentials: "include" })
  return res.json()
}

// ──────────────────────────────────────────────
// Appointments
// ──────────────────────────────────────────────

export async function bookAppointment(appointmentData) {
  const res = await fetch("/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointmentData),
    credentials: "include",
  })
  return res.json()
}

export async function getAppointments() {
  const res = await fetch("/api/appointments", { credentials: "include" })
  return res.json()
}

// ──────────────────────────────────────────────
// Health Check
// ──────────────────────────────────────────────

export async function checkHealth() {
  const res = await fetch("/api/virtual-doctor/health")
  return res.json()
}