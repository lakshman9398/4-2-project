'use client'

import React, { useEffect, useState } from 'react';
import { Users, UserCheck, Calendar, TrendingUp } from 'lucide-react';

export default function AdminTopCards() {
    const [stats, setStats] = useState({
        totalDoctors: 0,
        totalPatients: 0,
        totalAppointments: 0,
        pendingApprovals: 0
    });

    useEffect(() => {
        fetch('/api/dashboard/admin/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error('Error fetching stats:', err));
    }, []);

    const cards = [
        {
            title: 'Total Doctors',
            value: stats.totalDoctors,
            label: 'Registered',
            icon: UserCheck,
            color: 'blue',
        },
        {
            title: 'Total Patients',
            value: stats.totalPatients,
            label: 'Active Users',
            icon: Users,
            color: 'green',
        },
        {
            title: 'Appointments',
            value: stats.totalAppointments,
            label: 'Last 30 Days',
            icon: Calendar,
            color: 'purple',
        },
        {
            title: 'Pending',
            value: stats.pendingApprovals,
            label: 'Approvals',
            icon: TrendingUp,
            color: 'orange',
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            blue: 'bg-blue-50 text-blue-600 border-blue-100',
            green: 'bg-green-50 text-green-600 border-green-100',
            purple: 'bg-purple-50 text-purple-600 border-purple-100',
            orange: 'bg-orange-50 text-orange-600 border-orange-100',
        };
        return colors[color] || colors.blue;
    };

    const getIconClasses = (color) => {
        const colors = {
            blue: 'bg-blue-500 shadow-blue-500/30',
            green: 'bg-green-500 shadow-green-500/30',
            purple: 'bg-purple-500 shadow-purple-500/30',
            orange: 'bg-orange-500 shadow-orange-500/30',
        };
        return colors[color] || colors.blue;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group cursor-default"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${getIconClasses(card.color)} group-hover:scale-110 transition-transform duration-300`}>
                            <card.icon size={24} />
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getColorClasses(card.color)}`}>
                            {card.label}
                        </span>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-800 mb-1">{card.value}</h3>
                        <p className="text-slate-500 font-medium text-sm">{card.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
