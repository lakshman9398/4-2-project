'use client'

import React, { useState, useEffect } from 'react';
import { Activity, Calendar, FileText } from 'lucide-react';

export default function TopCards() {
    const [stats, setStats] = useState({
        totalPredictions: 0,
        upcomingAppointments: 0,
        activeReminders: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/dashboard/stats", { credentials: "include" })
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data) setStats(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const cards = [
        {
            title: 'AI Disease Prediction',
            description: `${loading ? '...' : stats.totalPredictions} predictions made`,
            icon: Activity,
            gradient: 'from-indigo-50 to-indigo-100',
            border: 'border-indigo-200',
            textColor: 'text-indigo-700',
            bgColor: 'bg-indigo-500'
        },
        {
            title: 'Book Appointment',
            description: `${loading ? '...' : stats.upcomingAppointments} upcoming`,
            icon: Calendar,
            gradient: 'from-purple-50 to-purple-100',
            border: 'border-purple-200',
            textColor: 'text-purple-700',
            bgColor: 'bg-purple-500'
        },
        {
            title: 'My Reminders',
            description: `${loading ? '...' : stats.activeReminders} active reminders`,
            icon: FileText,
            gradient: 'from-pink-50 to-pink-100',
            border: 'border-pink-200',
            textColor: 'text-pink-700',
            bgColor: 'bg-pink-500'
        }
    ];

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-pulse">
                {[1, 2, 3].map(i => (
                    <div key={i} className="bg-slate-100 rounded-2xl h-24 border border-slate-200"></div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className={`bg-gradient-to-br ${card.gradient} p-6 rounded-2xl border ${card.border} hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1`}
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className={`${card.textColor} font-bold mb-1 text-lg`}>{card.title}</p>
                            <p className={`text-sm font-semibold ${card.textColor.replace('700', '600')}`}>{card.description}</p>
                        </div>
                        <div className={`w-12 h-12 ${card.bgColor} rounded-2xl flex items-center justify-center shadow-sm`}>
                            <card.icon className="text-white" size={24} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}