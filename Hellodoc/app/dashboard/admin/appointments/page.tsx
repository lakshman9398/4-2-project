'use client'

import { useState, useEffect } from 'react'
import AdminSidebar from '@/components/Dashboard/Admin/Sidebar'
import { Calendar, Search, Loader2, CheckCircle2, Clock, XCircle, AlertCircle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const STATUS_STYLES: Record<string, string> = {
    confirmed: 'bg-blue-50 text-blue-700 border-blue-100',
    completed: 'bg-green-50 text-green-700 border-green-100',
    pending: 'bg-amber-50 text-amber-700 border-amber-100',
    cancelled: 'bg-red-50 text-red-700 border-red-100',
    no_show: 'bg-slate-100 text-slate-600 border-slate-200',
}

const STATUS_ICONS: Record<string, any> = {
    confirmed: CheckCircle2,
    completed: CheckCircle2,
    pending: Clock,
    cancelled: XCircle,
    no_show: AlertCircle,
}

function formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
function formatTime(d: string) {
    return new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

export default function AdminAppointmentsPage() {
    const [appointments, setAppointments] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [updating, setUpdating] = useState<string | null>(null)
    const pageSize = 15

    const fetchAppointments = () => {
        setLoading(true)
        const statusQ = statusFilter ? `&status=${statusFilter}` : ''
        fetch(`/api/appointments?page=${page}&pageSize=${pageSize}${statusQ}`)
            .then(r => r.json())
            .then(data => {
                setAppointments(data.items || [])
                setTotal(data.total || 0)
            })
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchAppointments()
    }, [page, statusFilter])

    const handleUpdateStatus = async (id: string, newStatus: string) => {
        setUpdating(id)
        await fetch(`/api/appointments/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        })
        setUpdating(null)
        fetchAppointments()
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to permanently delete this appointment?")) return
        setUpdating(id)
        await fetch(`/api/appointments/${id}`, { method: 'DELETE' })
        setUpdating(null)
        fetchAppointments()
    }

    const totalPages = Math.ceil(total / pageSize)

    const filtered = appointments.filter(a => {
        const q = search.toLowerCase()
        return !q || (a.notes || '').toLowerCase().includes(q)
    })

    const statuses = ['', 'confirmed', 'completed', 'pending', 'cancelled', 'no_show']

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            <AdminSidebar />
            <main className="flex-1 ml-64 p-8 lg:p-10">
                <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Calendar size={24} className="text-blue-600" /> Manage Appointments
                            </h1>
                            <p className="text-slate-500 mt-1">View all appointments across the platform</p>
                        </div>
                        <div className="flex gap-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search notes…"
                                    className="pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-52 shadow-sm"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
                                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-slate-600"
                            >
                                <option value="">All Statuses</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="pending">Pending</option>
                                <option value="cancelled">Cancelled</option>
                                <option value="no_show">No-Show</option>
                            </select>
                        </div>
                    </div>

                    {/* Summary cards */}
                    <div className="grid grid-cols-5 gap-3">
                        {[
                            { label: 'Total', count: total, color: 'slate' },
                            { label: 'Confirmed', count: appointments.filter(a => a.status === 'confirmed').length, color: 'blue' },
                            { label: 'Completed', count: appointments.filter(a => a.status === 'completed').length, color: 'green' },
                            { label: 'Pending', count: appointments.filter(a => a.status === 'pending').length, color: 'amber' },
                            { label: 'Cancelled', count: appointments.filter(a => a.status === 'cancelled').length, color: 'red' },
                        ].map((s, i) => (
                            <div key={i} className={`bg-${s.color}-50 border border-${s.color}-100 rounded-xl p-4 text-center`}>
                                <p className={`text-xl font-bold text-${s.color}-700`}>{s.count}</p>
                                <p className={`text-xs text-${s.color}-600 font-medium`}>{s.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        {loading ? (
                            <div className="flex items-center justify-center py-20">
                                <Loader2 className="animate-spin text-blue-500" size={32} />
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-100 bg-slate-50">
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Date & Time</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Duration</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Notes</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Status</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filtered.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="text-center py-16 text-slate-400">
                                                    <Calendar size={32} className="mx-auto mb-3 opacity-30" />
                                                    No appointments found
                                                </td>
                                            </tr>
                                        ) : filtered.map((a, i) => {
                                            const Icon = STATUS_ICONS[a.status] || Clock
                                            const durMins = a.start && a.end
                                                ? Math.round((new Date(a.end).getTime() - new Date(a.start).getTime()) / 60000)
                                                : null
                                            return (
                                                <tr key={a._id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/30'}`}>
                                                    <td className="px-6 py-4">
                                                        <p className="font-semibold text-slate-900">{a.start ? formatDate(a.start) : '—'}</p>
                                                        <p className="text-slate-400 text-xs">{a.start ? formatTime(a.start) : ''}</p>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600">
                                                        {durMins !== null ? `${durMins} min` : '—'}
                                                    </td>
                                                    <td className="px-6 py-4 max-w-xs">
                                                        <p className="text-slate-600 truncate">{a.notes || '—'}</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <select
                                                            value={a.status}
                                                            onChange={(e) => handleUpdateStatus(a._id, e.target.value)}
                                                            disabled={updating === a._id}
                                                            className={`text-xs font-semibold px-2 py-1.5 rounded outline-none border focus:ring-1 focus:ring-blue-500 ${STATUS_STYLES[a.status] || 'bg-slate-50 text-slate-600 border-slate-200'}`}
                                                        >
                                                            <option value="pending">Pending</option>
                                                            <option value="confirmed">Confirmed</option>
                                                            <option value="completed">Completed</option>
                                                            <option value="no_show">No-Show</option>
                                                            <option value="cancelled">Cancelled</option>
                                                        </select>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => handleDelete(a._id)}
                                                            disabled={updating === a._id}
                                                            className="rounded-lg bg-red-100 text-red-600 hover:bg-red-200 border-none px-2 h-8"
                                                        >
                                                            {updating === a._id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                                        </Button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">Page {page} of {totalPages} · {total} total</p>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</Button>
                                <Button variant="outline" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</Button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
