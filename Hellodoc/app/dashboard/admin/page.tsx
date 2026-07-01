'use client'

import React from 'react'
import AdminTopCards from '@/components/Dashboard/Admin/TopCards'
import PendingApprovals from '@/components/Dashboard/Admin/PendingApprovals'
import RecentDoctors from '@/components/Dashboard/Admin/RecentDoctors'
import RecentPatients from '@/components/Dashboard/Admin/RecentPatients'
import RecentAppointments from '@/components/Dashboard/Admin/RecentAppointments'
import QuickActions from '@/components/Dashboard/Admin/QuickActions'
import AdminSidebar from '@/components/Dashboard/Admin/Sidebar'

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8 lg:p-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-500 mt-1">Overview of system performance and activities</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                Last updated: Today, 12:00 PM
              </span>
            </div>
          </div>

          {/* Top Stats Cards */}
          <AdminTopCards />

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* Left Column - Main Activity */}
            <div className="col-span-12 lg:col-span-8 space-y-8">
              <div className="bg-white rounded-3xl p-1 shadow-sm border border-slate-100">
                <PendingApprovals />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <RecentDoctors />
                <RecentPatients />
              </div>
            </div>

            {/* Right Column - Side Widgets */}
            <div className="col-span-12 lg:col-span-4 space-y-8">
              <QuickActions />
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <RecentAppointments />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
