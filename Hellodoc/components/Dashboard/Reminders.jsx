'use client'

import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function Reminders() {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/reminders", { credentials: "include" })
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data && Array.isArray(data)) {
                    setReminders(data);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const formatTime = (dateString) => {
        const d = new Date(dateString);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-pulse">
                <div className="h-6 w-32 bg-slate-200 rounded-md mb-6"></div>
                <div className="space-y-4">
                    {[1, 2].map(i => (
                        <div key={i} className="h-16 bg-slate-100 rounded-xl"></div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
                <span className="w-2 h-6 bg-pink-500 rounded-full"></span>
                Reminders
            </h3>
            <div className="space-y-4">
                {reminders.length > 0 ? (
                    reminders.map((reminder) => (
                        <div key={reminder._id} className={`flex items-center space-x-4 p-4 rounded-2xl border ${reminder.active ? 'bg-orange-50 border-orange-100' : 'bg-slate-50 border-slate-100'} transition-colors`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm ${reminder.active ? 'bg-white' : 'bg-slate-100 opacity-60'}`}>
                                {reminder.medicineName?.toLowerCase().includes('water') ? '💧' : '💊'}
                            </div>
                            <div className="flex-1">
                                <p className={`font-bold text-sm ${reminder.active ? 'text-slate-900 flex items-center gap-2' : 'text-slate-500'}`}>
                                    {reminder.medicineName}
                                    {reminder.active && <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>}
                                </p>
                                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">
                                    {reminder.schedule && reminder.schedule[0] ? formatTime(reminder.schedule[0]) : "Anytime"}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                        <Calendar className="text-slate-300 mb-2" size={24} />
                        <p className="text-slate-500 text-sm font-semibold">No active reminders</p>
                    </div>
                )}
            </div>
        </div>
    );
}