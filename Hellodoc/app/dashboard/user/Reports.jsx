'use client'

import React, { useState, useEffect } from 'react';
import { FileText, Download, Activity, AlertCircle, CheckCircle2, Search } from 'lucide-react';

export default function Reports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch real reports from backend once the API is available.
        // For now, this will return empty as the MongoDB schema doesn't currently seed lab reports.
        setTimeout(() => setLoading(false), 500);
    }, []);

    if (loading) {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="h-16 w-64 bg-slate-200 rounded-xl mb-8"></div>
                <div className="h-64 bg-slate-100 rounded-[2rem] border border-slate-200"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Medical Reports</h2>
                    <p className="text-slate-500 mt-2 font-medium">View and download your official lab results and imaging.</p>
                </div>
                <div className="bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 flex items-center gap-3">
                    <Activity className="text-indigo-600" size={20} />
                    <span className="text-sm font-bold text-indigo-900">{reports.length} Total Reports</span>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden min-h-[300px] flex items-center justify-center">
                {reports.length > 0 ? (
                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-100">
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Report Name</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:table-cell">Laboratory</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:table-cell">Date</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {/* Report rows would go here */}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center p-12">
                        <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center mb-6">
                            <FileText size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No Reports Available</h3>
                        <p className="text-slate-500 max-w-sm mb-6 font-medium">There are currently no lab results or medical reports synced to your account.</p>
                        <button className="bg-indigo-600 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:bg-indigo-700 transition-colors">
                            Request Sync
                        </button>
                    </div>
                )}
            </div>
            
            {/* Report Highlights Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-lg shadow-indigo-500/20">
                    <div className="absolute -right-8 -top-8 opacity-20 transform rotate-12">
                        <Activity size={150} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 relative z-10">AI Summary Unavailable</h3>
                    <p className="text-indigo-100 leading-relaxed max-w-sm mb-6 relative z-10 font-medium">
                        Upload your recent test reports to let the AI summarize your health markers safely and securely.
                    </p>
                </div>
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4 border border-slate-100">
                        <FileText size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Upload External Report</h3>
                    <p className="text-slate-500 text-sm mb-6 font-medium max-w-xs">Securely upload PDFs from other clinics to keep your health data centralized.</p>
                    <label className="w-full max-w-xs bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors shadow-lg cursor-pointer text-center relative overflow-hidden">
                        <span>Browse Files</span>
                        <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            onChange={(e) => {
                                if (e.target.files && e.target.files.length > 0) {
                                    alert(`File selected: ${e.target.files[0].name}. (Upload functionality to be integrated)`);
                                }
                            }}
                            accept=".pdf,.png,.jpg,.jpeg"
                        />
                    </label>
                </div>
            </div>
        </div>
    );
}
