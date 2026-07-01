'use client'

import React, { useState, useEffect } from 'react'
import { Calendar, MapPin, Search } from 'lucide-react'

export default function MyAppointments() {
  const [filter, setFilter] = useState('all') // all, upcoming, past, cancelled
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let url = "/api/appointments"
    if (filter === 'upcoming') url += "?when=upcoming"
    if (filter === 'past') url += "?when=past"
    if (filter === 'cancelled') url += "?status=cancelled"

    fetch(url, { credentials: "include" })
      .then(res => res.ok ? res.json() : null)
      .then(async data => {
        if (data && data.items) {
           try {
              const itemsWithDocs = await Promise.all(data.items.map(async (apt) => {
                  if (apt.doctorId) {
                      const doctorRes = await fetch(`/api/doctors/${apt.doctorId}`);
                      if (doctorRes.ok) {
                          const docData = await doctorRes.json();
                          return {
                              ...apt,
                              doctorName: docData?.name ? `Dr. ${docData.name.first} ${docData.name.last}` : "Doctor",
                              specialty: docData?.doctorProfile?.specialization || "Specialist"
                          };
                      }
                  }
                  return { ...apt, doctorName: "Doctor", specialty: "Specialist" };
              }));
              setAppointments(itemsWithDocs);
          } catch {
              setAppointments(data.items);
          }
        } else {
            setAppointments([])
        }
        setLoading(false)
      })
      .catch(() => {
          setAppointments([])
          setLoading(false)
      })
  }, [filter])

  const getStatusBadge = (status) => {
    const statusMap = {
      'pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'confirmed': 'bg-emerald-100 text-emerald-700 border-emerald-200',
      'completed': 'bg-blue-100 text-blue-700 border-blue-200',
      'cancelled': 'bg-red-100 text-red-700 border-red-200',
      'no_show': 'bg-gray-100 text-gray-700 border-gray-200',
    }
    return statusMap[status?.toLowerCase()] || statusMap['pending']
  }

  const formatApptDate = (dateString) => {
      const d = new Date(dateString);
      return d.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatApptTime = (dateString, endString) => {
      const s = new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const e = new Date(endString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `${s} - ${e}`
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Appointments</h2>
          <p className="text-slate-500 font-medium mt-1 mb-2">Manage your upcoming and past consultations.</p>
        </div>

        {/* Filters */}
        <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
          {['all', 'upcoming', 'past', 'cancelled'].map(f => (
            <button
              key={f}
              onClick={() => { setLoading(true); setFilter(f) }}
              className={`px-5 py-2 rounded-lg capitalize text-sm font-bold transition-all duration-300 ${
                filter === f
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
            {[1,2,3,4].map(i => (
                <div key={i} className="bg-white rounded-[2rem] border border-slate-100 p-6 h-48"></div>
            ))}
        </div>
      ) : appointments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appointments.map(appointment => {
            const isUpcoming = ["confirmed", "pending"].includes(appointment.status?.toLowerCase()) && new Date(appointment.start) >= new Date()
            
            return (
              <div key={appointment._id} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 hover:shadow-md transition-all group overflow-hidden relative">
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${isUpcoming ? 'bg-emerald-500' : 'bg-blue-500 opacity-50'}`}></div>
                
                <div className="flex justify-between items-start mb-6 pl-2">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-indigo-100 group-hover:scale-105 transition-transform">
                      👨‍⚕️
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        {appointment.doctorName}
                      </h3>
                      <p className="text-indigo-600 text-sm font-bold uppercase tracking-widest mt-0.5">
                        {appointment.specialty}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold border capitalize ${getStatusBadge(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>

                <div className="pl-2">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <Calendar size={18} className="text-slate-400" />
                        <span className="font-bold text-sm">{formatApptDate(appointment.start)}</span>
                      </div>
                      <span className="font-bold text-sm bg-white px-2 py-1 rounded border border-slate-200">{formatApptTime(appointment.start, appointment.end)}</span>
                    </div>

                    <div className="flex items-center gap-3 text-slate-500 text-sm p-2">
                      <MapPin size={18} className="text-slate-400" />
                      <span className="font-medium">Video Consultation</span>
                    </div>
                  </div>
                </div>

                {isUpcoming && (
                  <div className="mt-6 pt-6 border-t border-slate-100 flex gap-3 pl-2">
                    <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95 text-sm">
                      Join Call
                    </button>
                    <button className="flex-1 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all active:scale-95 text-sm">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center mb-6">
            <Search size={32} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No appointments found</h3>
          <p className="text-slate-500 max-w-sm mb-6 font-medium">You don't have any {filter === 'all' ? '' : filter} appointments matching your filters right now.</p>
          <a href="/doctors" className="bg-slate-900 text-white inline-block font-bold px-6 py-3 rounded-xl shadow-lg hover:bg-slate-800 transition-colors">
            Book New Appointment
          </a>
        </div>
      )}
    </div>
  )
}
