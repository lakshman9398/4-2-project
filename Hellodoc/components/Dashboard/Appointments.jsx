'use client'

import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function Appointments({ setActiveTab }) {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/appointments?when=upcoming&pageSize=4", { credentials: "include" })
            .then(res => res.ok ? res.json() : null)
            .then(async data => {
                if (data && data.items) {
                    // Try to resolve doctor names since simple appointments API might just return IDs
                    // Usually we might want to populate this on the backend, depending on implementation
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
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const formatApptDate = (dateString) => {
        const d = new Date(dateString);
        return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const formatApptTime = (dateString) => {
        const d = new Date(dateString);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) {
        return (
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col animate-pulse">
                <div className="h-6 w-32 bg-slate-200 rounded-md mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-20 bg-slate-100 rounded-2xl"></div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-2 h-6 bg-purple-500 rounded-full"></span>
                    Appointments
                </h3>
                <button onClick={() => setActiveTab && setActiveTab('my-appointments')} className="text-indigo-600 text-xs font-bold hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">View All</button>
            </div>
            <div className="space-y-4 flex-1">
                {appointments.length > 0 ? (
                    appointments.map((apt) => (
                        <div key={apt._id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-indigo-50/50 hover:border-indigo-100 transition-all group">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm border border-slate-200 group-hover:scale-105 transition-transform">
                                    👨‍⚕️
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors">{apt.doctorName || "Doctor"}</p>
                                    <p className="text-xs text-indigo-500 font-bold tracking-wide uppercase">{apt.specialty || "Specialist"}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-xs text-slate-700 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-100">{formatApptDate(apt.start)}</p>
                                <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{formatApptTime(apt.start)}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-2">
                            <Calendar className="text-slate-400" size={24} />
                        </div>
                        <p className="text-slate-500 text-sm font-semibold">No appointments</p>
                    </div>
                )}
            </div>
        </div>
    );
}