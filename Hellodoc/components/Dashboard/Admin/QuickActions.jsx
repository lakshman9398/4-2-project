'use client'

import React, { useState } from 'react';
import { BarChart, Users, Calendar, Settings, Database, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function QuickActions() {
    const [seeding, setSeeding] = useState(false);

    const handleSeed = async () => {
        if (!confirm("Are you sure you want to seed fake data? This will generate test appointments.")) return;
        setSeeding(true);
        try {
            const res = await fetch('/api/admin/seed', { method: 'POST' });
            if (res.ok) {
                alert("Database seeded successfully! Please refresh.");
            } else {
                const text = await res.text();
                alert("Failed to seed database: " + text);
            }
        } catch (e) {
            console.error(e);
            alert("Error seeding database: " + e.message);
        } finally {
            setSeeding(false);
        }
    };

    const actions = [
        {
            title: 'Manage Doctors',
            description: 'Review pending applications',
            icon: UserCheck,
            color: 'text-blue-500',
            bgColor: 'bg-blue-50',
            href: '/dashboard/admin/doctors'
        },
        {
            title: 'Manage Patients',
            description: 'View registered users',
            icon: Users,
            color: 'text-green-500',
            bgColor: 'bg-green-50',
            href: '/dashboard/admin/users'
        },
        {
            title: 'All Appointments',
            description: 'Manage all bookings',
            icon: Calendar,
            color: 'text-purple-500',
            bgColor: 'bg-purple-50',
            href: '/dashboard/admin/appointments'
        },
        {
            title: 'Seed Test Data',
            description: seeding ? 'Seeding...' : 'Inject dummy patients/appts',
            icon: Database,
            color: 'text-orange-500',
            bgColor: 'bg-orange-50',
            onClick: handleSeed
        }
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
                {actions.map((action, idx) => {
                    const content = (
                        <>
                            <action.icon size={24} className={`transition-transform duration-300 ${action.color} group-hover:scale-110`} />
                            <p className="font-semibold text-gray-800 text-sm mt-3 text-center">{action.title}</p>
                            <p className="text-[11px] text-gray-500 mt-1 text-center font-medium leading-tight">{action.description}</p>
                        </>
                    );

                    const classes = `group flex flex-col items-center justify-center p-4 ${action.bgColor} rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer border border-transparent hover:border-${action.color.split('-')[1]}-200 h-full w-full`;

                    return action.onClick ? (
                        <button key={idx} onClick={action.onClick} disabled={seeding} className={`${classes} ${seeding ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            {content}
                        </button>
                    ) : (
                        <Link key={idx} href={action.href} className={classes}>
                            {content}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
