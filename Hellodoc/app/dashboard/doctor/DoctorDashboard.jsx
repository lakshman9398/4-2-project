'use client'

import React, { useState } from 'react';
import DoctorTopCards from '@/components/Dashboard/Doctor/TopCards';
import TodayAppointments from '@/components/Dashboard/Doctor/TodayAppointments';
import RecentPatients from '@/components/Dashboard/Doctor/RecentPatients';
import UpcomingAppointments from '@/components/Dashboard/Doctor/UpcomingAppointments';
import ScheduleOverview from '@/components/Dashboard/Doctor/ScheduleOverview';
import QuickActions from '@/components/Dashboard/Doctor/QuickActions';
import DoctorSchedule from './DoctorSchedule';
import { Calendar, X } from 'lucide-react';

export default function CompleteDoctorDashboard() {
  const [showSchedulePanel, setShowSchedulePanel] = useState(false);

  return (
    <div className="relative font-sans text-slate-900">
      {/* Schedule Panel Toggle Button */}
      <div className="fixed right-8 bottom-8 z-40">
        <button
          onClick={() => setShowSchedulePanel(!showSchedulePanel)}
          className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-4 rounded-full shadow-lg shadow-blue-500/40 hover:shadow-xl hover:scale-110 transition-all duration-300"
          title="Manage Schedule"
        >
          {showSchedulePanel ? <X size={24} /> : <Calendar size={24} />}
        </button>
      </div>

      {/* Schedule Side Panel */}
      {showSchedulePanel && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 animate-in fade-in duration-300"
            onClick={() => setShowSchedulePanel(false)}
          />

          {/* Panel */}
          <div className="fixed right-0 top-0 h-screen w-full md:w-2/3 xl:w-1/2 bg-white shadow-2xl z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Manage Schedule</h2>
                  <p className="text-slate-500">Set your availability and working hours</p>
                </div>
                <button
                  onClick={() => setShowSchedulePanel(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-900"
                >
                  <X size={24} />
                </button>
              </div>
              <DoctorSchedule />
            </div>
          </div>
        </>
      )}

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Doctor Dashboard</h1>
            <p className="text-slate-500 mt-1">Overview of your appointments and patients</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Top Stats Cards */}
        <DoctorTopCards />

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column - 8/12 width */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <div className="bg-white rounded-3xl p-1 shadow-sm border border-slate-100">
              <TodayAppointments />
            </div>
            <UpcomingAppointments />
          </div>

          {/* Right Column - 4/12 width */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <ScheduleOverview onManageClick={() => setShowSchedulePanel(true)} />
            <QuickActions />
            <RecentPatients />
          </div>
        </div>
      </div>
    </div>
  );
}
