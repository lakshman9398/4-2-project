'use client'

import React, { useState, useEffect } from 'react'
import { Activity, Heart, Weight } from 'lucide-react'

export default function HealthMetrics() {
    const [stats, setStats] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch("/api/auth/me", { credentials: "include" })
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data) {
                    setStats(data.healthStats || null);
                    setProfile(data.profile || null);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-pulse">
                <div className="h-6 w-32 bg-slate-200 rounded-md mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-16 bg-slate-100 rounded-xl"></div>
                    ))}
                </div>
            </div>
        )
    }

    const healthMetrics = [
        { label: 'Blood Pressure', value: stats?.bloodPressure ? `${stats.bloodPressure.systolic}/${stats.bloodPressure.diastolic}` : '--/--', icon: Activity, color: 'text-red-500', bg: 'bg-red-100' },
        { label: 'Heart Rate', value: stats?.heartRate?.value ? `${stats.heartRate.value} BPM` : '-- BPM', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-100' },
        { label: 'BMI', value: stats?.bmi?.value || '--', icon: Weight, color: 'text-purple-500', bg: 'bg-purple-100' },
        { label: 'Blood Group', value: profile?.bloodGroup || '--', icon: Activity, color: 'text-teal-500', bg: 'bg-teal-100' }
    ]

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
                <span className="w-2 h-6 bg-teal-500 rounded-full"></span>
                Health Metrics
            </h3>
            <div className="space-y-4">
                {healthMetrics.map((metric, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center space-x-4">
                            <div className={`p-2 rounded-xl ${metric.bg}`}>
                                <metric.icon size={18} className={metric.color} />
                            </div>
                            <span className="text-sm font-bold text-slate-600">{metric.label}</span>
                        </div>
                        <span className="font-black text-slate-900">{metric.value}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}