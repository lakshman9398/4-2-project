'use client'

import React, { useState, useEffect } from 'react';
import { Activity, Heart, Droplet, Scaling, ArrowUp, Zap } from 'lucide-react';

export default function HealthAnalytics() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/auth/me", { credentials: "include" })
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data && data.healthStats) {
                    setStats(data.healthStats);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 animate-pulse">
                <div className="h-48 bg-slate-100 rounded-2xl"></div>
            </div>
        )
    }

    const currentHR = stats?.heartRate?.value || '--';
    const currentBMI = stats?.bmi?.value || '--';
    const bpSys = stats?.bloodPressure?.systolic || '--';
    const bpDia = stats?.bloodPressure?.diastolic || '--';

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 animate-in fade-in duration-500">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-8">
                <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                Health Overview
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {/* Heart Rate */}
                <div className="bg-rose-50 rounded-3xl p-6 border border-rose-100 flex flex-col hover:bg-white hover:border-rose-200 transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-rose-500">
                            <Heart size={20} className="fill-rose-100" />
                        </div>
                    </div>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Heart Rate</p>
                    <h4 className="text-3xl font-black text-slate-800 flex items-end gap-2">
                        {currentHR} <span className="text-sm text-slate-500 font-bold mb-1">BPM</span>
                    </h4>
                </div>

                {/* Blood Pressure */}
                <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 flex flex-col hover:bg-white hover:border-indigo-200 transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-500">
                            <Droplet size={20} className="fill-indigo-100" />
                        </div>
                    </div>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Blood Pressure</p>
                    <h4 className="text-3xl font-black text-slate-800 flex items-end gap-1">
                        {bpSys}<span className="text-xl text-slate-400 font-medium">/</span>{bpDia}
                        <span className="text-sm text-slate-500 font-bold mb-1 ml-1">mmHg</span>
                    </h4>
                </div>

                 {/* BMI */}
                 <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100 flex flex-col hover:bg-white hover:border-teal-200 transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-teal-500">
                            <Scaling size={20} />
                        </div>
                    </div>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">BMI</p>
                    <h4 className="text-3xl font-black text-slate-800 flex items-end gap-2">
                        {currentBMI !== '--' ? parseFloat(currentBMI).toFixed(1) : '--'}
                    </h4>
                </div>

                 {/* Activity Score */}
                 <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100 flex flex-col hover:bg-white hover:border-amber-200 transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-500">
                            <Zap size={20} className="fill-amber-100" />
                        </div>
                    </div>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Activity Goal</p>
                    <h4 className="text-3xl font-black text-slate-800 flex items-end gap-2">
                        -- <span className="text-sm text-slate-500 font-bold mb-1">%</span>
                    </h4>
                </div>
            </div>
        </div>
    );
}