'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Dashboard/Sidebar';
import MainDashboard from './Dashboard'
import Prediction from './Prediction'
import Appointments from './Appointments';
import MyAppointments from './MyAppointments';
import Reports from './Reports'
import Profile from './Profile'
import { Activity } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // TEMPORARY PRESENTATION BYPASS
    setIsAuthenticated(true);
    setAuthChecked(true);
  }, [router]);

  if (!authChecked) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <Activity className="text-white" size={32} />
          </div>
          <p className="text-gray-500 font-medium">Checking your session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {activeTab === 'dashboard' && <MainDashboard setActiveTab={setActiveTab} />}
          {activeTab === 'prediction' && <Prediction />}
          {activeTab === 'appointments' && <Appointments />}
          {activeTab === 'my-appointments' && <MyAppointments />}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'profile' && <Profile />}
        </div>
      </div>
    </div>
  );
}