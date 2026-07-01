'use client'

import React, { useEffect, useState } from 'react';
import { UserCheck, Mail, Phone, MoreHorizontal, CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function RecentDoctors() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/dashboard/admin/recent-doctors')
            .then(res => res.json())
            .then(data => {
                setDoctors(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching doctors:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 h-full min-h-[400px] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-slate-500 font-medium">Loading doctors...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">New Registrations</h3>
                    <p className="text-sm text-slate-500">Recently joined doctors requiring review</p>
                </div>
                <Link href="/dashboard/admin/doctors" className="text-blue-600 text-sm font-bold hover:underline bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                    View All
                </Link>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {doctors.length > 0 ? (
                    doctors.map((doctor) => (
                        <div key={doctor._id} className="group flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md hover:bg-white transition-all duration-300">
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                                        <UserCheck size={20} className="text-blue-600" />
                                    </div>
                                    {!doctor.verified && (
                                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-white"></div>
                                    )}
                                </div>

                                <div>
                                    <p className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{doctor.name}</p>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
                                        <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
                                            <Mail size={12} />
                                            <span>{doctor.email}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="text-right hidden sm:block">
                                    {doctor.specialization ? (
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                                            {doctor.specialization}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">No specialization</span>
                                    )}
                                </div>
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                                    <MoreHorizontal size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                            <UserCheck size={32} className="text-slate-300" />
                        </div>
                        <p className="text-slate-500 font-medium">No new registrations</p>
                    </div>
                )}
            </div>
        </div>
    );
}
