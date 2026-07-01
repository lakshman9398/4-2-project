"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import {
  Star, MapPin, Clock, DollarSign, Award, ArrowLeft,
  Calendar, CheckCircle2, User, Activity, LogIn
} from "lucide-react"
import dayjs from "dayjs"

export default function DoctorDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const router = useRouter()

  const [doctor, setDoctor] = useState<any>(null)
  const [me, setMe] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // Modal state
  const [showModal, setShowModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [notes, setNotes] = useState("")
  const [booking, setBooking] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const timeSlots = []
  for (let h = 9; h < 18; h++) {
    timeSlots.push(`${String(h).padStart(2, "0")}:00`)
    timeSlots.push(`${String(h).padStart(2, "0")}:30`)
  }

  useEffect(() => {
    // Fetch doctor info (public, no auth needed)
    fetch(`/api/doctors/${id}`)
      .then(r => {
        if (!r.ok) { setNotFound(true); setLoading(false); return null }
        return r.json()
      })
      .then(data => {
        if (data) setDoctor(data)
        setLoading(false)
      })
      .catch(() => { setNotFound(true); setLoading(false) })

    // Fetch current user silently (don't redirect on 401)
    fetch("/api/auth/me", { credentials: "include" })
      .then(r => r.ok ? r.json() : null)
      .then(data => setMe(data))
      .catch(() => setMe(null))
  }, [id])

  async function handleBook() {
    if (!me) {
      router.push(`/auth/login?redirect=/doctors/${id}`)
      return
    }
    if (!selectedDate || !selectedTime) return
    setBooking(true)
    const start = dayjs(`${selectedDate}T${selectedTime}:00`).toISOString()
    const end = dayjs(`${selectedDate}T${selectedTime}:00`).add(30, "minute").toISOString()

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ doctorId: id, start, end, notes }),
      })
      if (res.ok) {
        setBookingSuccess(true)
        setTimeout(() => {
          setShowModal(false)
          setBookingSuccess(false)
          setSelectedDate("")
          setSelectedTime("")
          setNotes("")
        }, 2000)
      } else {
        const errText = await res.text()
        try {
          const err = JSON.parse(errText)
          alert(err.error || err.message || "Failed to book appointment")
        } catch {
          alert("Failed to book appointment. Doctor may not be available on this date.")
        }
      }
    } catch (e) {
      console.error("Booking Error:", e)
      alert("Network error: Something went wrong. Please try again.")
    } finally {
      setBooking(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <Activity className="text-white" size={32} />
          </div>
          <p className="text-slate-500 font-medium">Loading doctor profile...</p>
        </div>
      </div>
    )
  }

  if (notFound || !doctor) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
          <User size={40} className="text-red-300" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800">Doctor Not Found</h1>
        <p className="text-slate-500">This doctor profile doesn't exist or has been removed.</p>
        <Link href="/doctors" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
          Back to Doctors
        </Link>
      </div>
    )
  }

  const firstName = doctor.name?.first || ""
  const lastName = doctor.name?.last || ""
  const fullName = `Dr. ${firstName} ${lastName}`
  const spec = doctor.doctorProfile?.specialization || "General"
  const exp = doctor.doctorProfile?.yearsExperience || 0
  const fee = doctor.doctorProfile?.consultationFee || 50
  const avatar = doctor.avatarUrl ||
    `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=3b82f6&color=fff&size=200`

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Back Bar */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            <ArrowLeft size={18} />
            Back to Doctors
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left — Doctor Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative shrink-0">
                <div className="relative shrink-0">
                  <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-xl shadow-indigo-500/20">
                    <img src={avatar} alt={fullName} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">
                    ONLINE
                  </div>
                </div>

                <div className="text-center sm:text-left flex-1">
                  <h1 className="text-2xl font-bold text-slate-900 mb-1">{fullName}</h1>
                  <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                    {spec}
                  </span>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Award size={16} className="text-indigo-500" />
                      {exp}+ Years Experience
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star size={16} className="text-yellow-400 fill-yellow-400" />
                      4.9 Rating
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-green-500" />
                      Verified Doctor
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Consultation Fee", value: `₹${fee}`, icon: DollarSign, color: "green" },
                { label: "Experience", value: `${exp} Yrs`, icon: Award, color: "indigo" },
                { label: "Rating", value: "4.9 / 5", icon: Star, color: "yellow" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
                  <div className={`w-10 h-10 bg-${s.color}-50 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <s.icon size={20} className={`text-${s.color}-500`} />
                  </div>
                  <p className="text-lg font-bold text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4">About the Doctor</h2>
              <p className="text-slate-600 leading-relaxed">
                {fullName} is a highly experienced {spec} with over {exp} years of clinical practice.
                Known for patient-first care, evidence-based treatment approaches, and clear communication.
                Available for both in-person and digital consultations.
              </p>
            </div>
          </div>

          {/* Right — Booking */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 sticky top-20">
              <h2 className="text-lg font-bold text-slate-900 mb-2">Book an Appointment</h2>
              <p className="text-sm text-slate-500 mb-6">Next available: <span className="text-green-600 font-semibold">Today</span></p>

              {me ? (
                <button
                  onClick={() => setShowModal(true)}
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-500/30 hover:from-indigo-700 hover:to-purple-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar size={20} />
                  Book Appointment
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-slate-500 text-center">Sign in to book an appointment</p>
                  <Link
                    href={`/auth/login?redirect=/doctors/${id}`}
                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-500/30 hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
                  >
                    <LogIn size={20} />
                    Sign In to Book
                  </Link>
                  <Link
                    href="/auth/register"
                    className="w-full py-3 border border-slate-200 text-slate-700 rounded-2xl font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    Create Account — Free
                  </Link>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-indigo-500" />
                  <span>30-minute sessions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Instant confirmation</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-green-500" />
                  <span>Fee: ₹{fee} per session</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Book Appointment</h3>
                <p className="text-sm text-slate-500">with {fullName}</p>
              </div>
              <button
                onClick={() => { setShowModal(false); setBookingSuccess(false) }}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
              >
                ✕
              </button>
            </div>

            {bookingSuccess ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Appointment Booked!</h4>
                <p className="text-slate-500">Your appointment has been confirmed.</p>
              </div>
            ) : (
              <>
                <div className="p-6 space-y-5">
                  {/* Doctor summary */}
                  <div className="flex items-center gap-4 bg-indigo-50 p-4 rounded-2xl">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                      <img src={avatar} alt={fullName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{fullName}</h4>
                      <p className="text-xs font-semibold text-indigo-700 uppercase tracking-widest">{spec}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-slate-700 block mb-2">Select Date</label>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={e => setSelectedDate(e.target.value)}
                          min={dayjs().format("YYYY-MM-DD")}
                          className="w-full pl-9 pr-3 py-3 bg-slate-50 border border-transparent focus:border-indigo-400 focus:bg-white rounded-xl outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700 block mb-2">Select Time</label>
                      <div className="relative">
                        <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select
                          value={selectedTime}
                          onChange={e => setSelectedTime(e.target.value)}
                          className="w-full pl-9 pr-3 py-3 bg-slate-50 border border-transparent focus:border-indigo-400 focus:bg-white rounded-xl outline-none transition-all appearance-none text-sm font-medium cursor-pointer"
                        >
                          <option value="">Choose time</option>
                          {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Notes (Optional)</label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      placeholder="Describe your symptoms or reason for visit..."
                      className="w-full px-4 py-3 bg-slate-50 border border-transparent focus:border-indigo-400 focus:bg-white rounded-xl outline-none transition-all resize-none text-sm"
                      rows={3}
                    />
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600">Consultation Fee</span>
                    <span className="font-bold text-slate-900">₹{fee}</span>
                  </div>
                </div>

                <div className="p-6 border-t border-slate-100 flex gap-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBook}
                    disabled={booking || !selectedDate || !selectedTime}
                    className="flex-[2] py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:shadow-none"
                  >
                    {booking ? "Confirming..." : "Confirm Appointment"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
