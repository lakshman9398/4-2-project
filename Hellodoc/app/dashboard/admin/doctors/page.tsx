'use client'

import { useState, useEffect } from 'react'
import AdminSidebar from '@/components/Dashboard/Admin/Sidebar'
import { Stethoscope, Search, Loader2, CheckCircle2, XCircle, Star, Clock, DollarSign, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminDoctorsPage() {
    const [doctors, setDoctors] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [approving, setApproving] = useState<string | null>(null)
    const [removing, setRemoving] = useState<string | null>(null)
    const pageSize = 10

    const fetchDoctors = () => {
        setLoading(true)
        const isApproved = filter === 'approved' ? '&isApproved=true' : filter === 'pending' ? '&isApproved=false' : ''
        fetch(`/api/admin/doctors?page=${page}&pageSize=${pageSize}${isApproved}`)
            .then(r => r.json())
            .then(data => {
                setDoctors(data.items || [])
                setTotal(data.total || 0)
            })
            .finally(() => setLoading(false))
    }

    useEffect(() => { fetchDoctors() }, [page, filter])

    const handleApprove = async (doctorId: string) => {
        setApproving(doctorId)
        await fetch(`/api/admin/approve-doctor/${doctorId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ approved: true }) })
        setApproving(null)
        fetchDoctors()
    }

    const handleRemove = async (doctorId: string) => {
        if (!confirm("Are you sure you want to permanently delete this doctor profile?")) return
        setRemoving(doctorId)
        await fetch(`/api/admin/user/${doctorId}`, { method: 'DELETE' })
        setRemoving(null)
        fetchDoctors()
    }

    const filtered = doctors.filter(d => {
        const name = `${d.name?.first} ${d.name?.last}`.toLowerCase()
        const spec = (d.doctorProfile?.specialization || '').toLowerCase()
        const q = search.toLowerCase()
        return name.includes(q) || spec.includes(q)
    })

    const totalPages = Math.ceil(total / pageSize)

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            <AdminSidebar />
            <main className="flex-1 ml-64 p-8 lg:p-10">
                <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Stethoscope size={24} className="text-blue-600" /> Manage Doctors
                            </h1>
                            <p className="text-slate-500 mt-1">Approve, reject, and manage doctor accounts</p>
                        </div>
                        <div className="flex gap-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search doctors…"
                                    className="pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 shadow-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex gap-2">
                        {(['all', 'approved', 'pending'] as const).map(f => (
                            <button
                                key={f}
                                onClick={() => { setFilter(f); setPage(1) }}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all capitalize ${filter === f
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                                        : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-200 hover:text-blue-600'
                                    }`}
                            >
                                {f === 'pending' ? 'Pending Approval' : f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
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
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Doctor</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Specialization</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Experience</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Fee</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Status</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filtered.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="text-center py-16 text-slate-400">
                                                    <Stethoscope size={32} className="mx-auto mb-3 opacity-30" />
                                                    No doctors found
                                                </td>
                                            </tr>
                                        ) : filtered.map((d, i) => (
                                            <tr key={d._id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/30'}`}>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                            {d.name?.first?.[0]}{d.name?.last?.[0]}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-slate-900">Dr. {d.name?.first} {d.name?.last}</p>
                                                            <p className="text-slate-400 text-xs">{d.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 rounded-full text-xs font-semibold">
                                                        {d.doctorProfile?.specialization || '—'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-1.5 text-slate-600">
                                                        <Clock size={12} className="text-slate-400" />
                                                        {d.doctorProfile?.yearsExperience || 0} yrs
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                                                        ₹{d.doctorProfile?.consultationFee || '—'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {d.doctorProfile?.isApproved ? (
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
                                                            <CheckCircle2 size={11} /> Approved
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
                                                            <Clock size={11} /> Pending
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        {!d.doctorProfile?.isApproved && (
                                                            <Button
                                                                size="sm"
                                                                onClick={() => handleApprove(d._id)}
                                                                disabled={approving === d._id}
                                                                className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs h-8"
                                                            >
                                                                {approving === d._id ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle2 size={12} />}
                                                                <span className="ml-1">Approve</span>
                                                            </Button>
                                                        )}
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => handleRemove(d._id)}
                                                            disabled={removing === d._id}
                                                            className="rounded-lg bg-red-100 text-red-600 hover:bg-red-200 border-none px-2 h-8"
                                                        >
                                                            {removing === d._id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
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
