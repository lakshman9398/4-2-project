'use client'

import React, { useState, useEffect } from 'react';
import { jsonFetch } from '@/lib/fetcher';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    UserCheck,
    Users,
    Calendar,
    BarChart3,
    Settings,
    LogOut,
    Shield,
    Activity
} from 'lucide-react';

export default function AdminSidebar() {
    const pathname = usePathname();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        jsonFetch('/api/auth/me')
            .then(data => {
                setUser(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching user:', err);
                setLoading(false);
            });
    }, []);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard, exact: true },
        { name: 'Manage Doctors', href: '/dashboard/admin/doctors', icon: UserCheck, exact: false },
        { name: 'Manage Patients', href: '/dashboard/admin/users', icon: Users, exact: false },
        { name: 'Manage Appointments', href: '/dashboard/admin/appointments', icon: Calendar, exact: false },
    ];

    const getInitials = (name) => {
        if (!name) return 'AD';
        const fullName = typeof name === 'string' ? name : `${name.first || ''} ${name.last || ''}`;
        return fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const getUserName = (user) => {
        if (!user) return 'Admin';
        if (typeof user.name === 'string') return user.name;
        return `${user.name?.first || ''} ${user.name?.last || ''}`.trim() || 'Admin';
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            window.location.href = '/';
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white/90 backdrop-blur-xl border-r border-slate-200 flex flex-col shadow-2xl shadow-slate-200/50 z-50 transition-all duration-300">
            {/* Logo Section */}
            <div className="p-6">
                <div className="flex items-center space-x-3 bg-gradient-to-r from-slate-900 to-slate-800 p-3 rounded-2xl shadow-lg shadow-slate-900/20">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Activity className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-wide">HelloDoc</h1>
                        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Admin Portal</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
                <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Main Menu</p>
                {navigation.map((item) => {
                    const isActive = item.exact
                        ? pathname === item.href
                        : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/30'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                                }`}
                        >
                            <item.icon size={20} className={`transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'}`} />
                            <span className="font-medium relative z-10">{item.name}</span>
                            {isActive && <div className="absolute inset-0 bg-white/10 animate-pulse"></div>}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile Section */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                {loading ? (
                    <div className="p-4 text-center">
                        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        <p className="text-xs text-slate-500">Loading profile...</p>
                    </div>
                ) : user ? (
                    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-all duration-500"></div>

                        <div className="flex items-center space-x-3 mb-3 relative z-10">
                            <div className="relative">
                                {user.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
                                        alt={getUserName(user)}
                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                                    />
                                ) : (
                                    <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center shadow-md">
                                        <span className="text-white font-bold text-xs">
                                            {getInitials(user.name)}
                                        </span>
                                    </div>
                                )}
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-800 truncate">
                                    {getUserName(user)}
                                </p>
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-slate-100 text-slate-600">
                                    Admin
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-100 group-hover:border-red-200"
                        >
                            <LogOut size={14} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                ) : null}
            </div>
        </aside>
    );
}
