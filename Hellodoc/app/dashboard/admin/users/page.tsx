'use client'

import { useState, useEffect } from 'react'
import AdminSidebar from '@/components/Dashboard/Admin/Sidebar'
import { Users, Search, Loader2, UserX, Mail, Phone, Calendar, Droplets, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminUsersPage() {
    const [patients, setPatients] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [removing, setRemoving] = useState<string | null>(null)
    const pageSize = 10

    const fetchPatients = () => {
        setLoading(true)
        fetch(`/api/admin/user?page=${page}&pageSize=${pageSize}`)
            .then(r => r.json())
            .then(data => {
                setPatients(data.items || [])
                setTotal(data.total || 0)
            })
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchPatients()
    }, [page])

    const handleRemove = async (patientId: string) => {
        if (!confirm("Are you sure you want to permanently delete this user account?")) return
        setRemoving(patientId)
        await fetch(`/api/admin/user/${patientId}`, { method: 'DELETE' })
        setRemoving(null)
        fetchPatients()
    }



    const filtered = patients.filter(p => {
        const name = `${p.name?.first} ${p.name?.last}`.toLowerCase()
        const email = (p.email || '').toLowerCase()
        const q = search.toLowerCase()
        return name.includes(q) || email.includes(q)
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
                                <Users size={24} className="text-blue-600" /> Manage Patients
                            </h1>
                            <p className="text-slate-500 mt-1">View and manage all registered patients</p>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search by name or email…"
                                className="pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-72 shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Total Patients', value: total, color: 'blue' },
                            { label: 'Verified', value: patients.filter(p => p.isVerified).length, color: 'green' },
                            { label: 'This Page', value: filtered.length, color: 'purple' },
                        ].map((s, i) => (
                            <div key={i} className={`bg-${s.color}-50 border border-${s.color}-100 rounded-2xl p-4`}>
                                <p className={`text-2xl font-bold text-${s.color}-700`}>{s.value}</p>
                                <p className={`text-sm text-${s.color}-600`}>{s.label}</p>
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
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Patient</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Contact</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Health Info</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Status</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Joined</th>
                                            <th className="px-6 py-4 text-left font-semibold text-slate-500">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filtered.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="text-center py-16 text-slate-400">
                                                    <Users size={32} className="mx-auto mb-3 opacity-30" />
                                                    No patients found
                                                </td>
                                            </tr>
                                        ) : (
                                            filtered.map((p, i) => (
                                                <tr key={p._id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/50'}`}>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                                {p.name?.first?.[0]}{p.name?.last?.[0]}
                                                            </div>
                                                            <div>
                                                                <p className="font-semibold text-slate-900">{p.name?.first} {p.name?.last}</p>
                                                                <p className="text-slate-400 text-xs">{p.profile?.gender || 'N/A'} · Age {p.profile?.age || '?'}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="flex items-center gap-1.5 text-slate-600"><Mail size={12} className="text-slate-400" />{p.email}</p>
                                                        {p.phone && <p className="flex items-center gap-1.5 text-slate-400 text-xs mt-0.5"><Phone size={11} />{p.phone}</p>}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <Droplets size={12} className="text-red-400" />
                                                            <span className="text-slate-600">{p.profile?.bloodGroup || 'N/A'}</span>
                                                        </div>
                                                        {p.profile?.medicalHistory?.length > 0 && (
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {p.profile.medicalHistory.slice(0, 2).map((h: string) => (
                                                                    <span key={h} className="text-xs bg-orange-50 text-orange-700 border border-orange-100 px-1.5 py-0.5 rounded-full">{h}</span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${p.isVerified
                                                                ? 'bg-green-50 text-green-700 border border-green-100'
                                                                : 'bg-amber-50 text-amber-700 border border-amber-100'
                                                            }`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${p.isVerified ? 'bg-green-500' : 'bg-amber-500'}`} />
                                                            {p.isVerified ? 'Verified' : 'Unverified'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="flex items-center gap-1.5 text-slate-500 text-xs">
                                                            <Calendar size={12} />
                                                            {p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '—'}
                                                        </p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => handleRemove(p._id)}
                                                            disabled={removing === p._id}
                                                            className="rounded-lg bg-red-100 text-red-600 hover:bg-red-200 border-none px-2 h-8"
                                                        >
                                                            {removing === p._id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}</p>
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
