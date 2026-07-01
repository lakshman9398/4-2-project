import React, { useState, useEffect } from 'react';
import { jsonFetch } from '@/lib/fetcher';
import { Activity, Calendar, FileText, User, LogOut, ChevronDown, Settings, Brain } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
    const [user, setUser] = useState(null);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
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

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            window.location.href = '/';
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Activity },
        { id: 'prediction', label: 'AI Prediction', icon: Brain },
        { id: 'appointments', label: 'Book Appointment', icon: Calendar },
        { id: 'my-appointments', label: 'My Appointments', icon: FileText },
        { id: 'reports', label: 'Medical Reports', icon: FileText },
    ];

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const getRoleBadge = (role) => {
        const badges = {
            admin: { label: 'Admin', color: 'bg-purple-100 text-purple-700' },
            doctor: { label: 'Doctor', color: 'bg-blue-100 text-blue-700' },
            user: { label: 'Patient', color: 'bg-green-100 text-green-700' }
        };
        return badges[role] || badges.user;
    };

    if (loading) {
        return (
            <div className="w-64 bg-white shadow-lg flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    return (
        <div className="w-64 bg-white shadow-xl flex flex-col h-full border-r border-gray-100 font-sans">
            {/* Logo Section */}
            <div className="p-6">
                <div className="flex items-center space-x-3 bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-2xl border border-blue-100">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                        <Activity className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">HelloDoc</h1>
                        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Patient Portal</p>
                    </div>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-all rounded-xl group ${activeTab === item.id
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200'
                            : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'
                            }`}
                    >
                        <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-blue-600'} />
                        <span className="font-medium">{item.label}</span>
                        {activeTab === item.id && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full opacity-50" />}
                    </button>
                ))}
            </nav>

            {/* Profile Section */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                {user && (
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="relative">
                                {user.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
                                        alt={user.name}
                                        className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                                    />
                                ) : (
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                                        <span className="text-white font-bold text-xs">
                                            {getInitials(user.name)}
                                        </span>
                                    </div>
                                )}
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-gray-800 truncate">
                                    {user.name}
                                </p>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${getRoleBadge(user.role).color}`}>
                                    {getRoleBadge(user.role).label}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className="flex flex-col items-center justify-center p-2 text-xs text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-gray-200"
                            >
                                <Settings size={16} className="mb-1" />
                                <span>Settings</span>
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex flex-col items-center justify-center p-2 text-xs text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors border border-transparent hover:border-red-100"
                            >
                                <LogOut size={16} className="mb-1" />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}