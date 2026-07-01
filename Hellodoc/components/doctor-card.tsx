"use client"
import Link from "next/link"
import { Star, MapPin, Clock, DollarSign } from "lucide-react"

export function DoctorCard({ doctor }: { doctor: any }) {
  return (
    <div className="group bg-white rounded-3xl p-6 hover:shadow-xl hover:shadow-indigo-500/10 border border-slate-100 hover:border-indigo-100 transition-all duration-300 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-full">
          <Star size={16} fill="currentColor" />
        </div>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4 group-hover:scale-105 transition-transform duration-300">
          <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg shadow-indigo-500/20">
            <img
              src={doctor.avatarUrl || `https://ui-avatars.com/api/?name=${doctor.name?.first}+${doctor.name?.last}&background=4f46e5&color=fff&size=128`}
              alt={`Dr. ${doctor.name?.first} ${doctor.name?.last}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">
            ONLINE
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-1">
          Dr. {doctor.name?.first} {doctor.name?.last}
        </h3>
        <p className="text-indigo-600 font-medium text-sm bg-indigo-50 px-3 py-1 rounded-full mb-4">
          {doctor.doctorProfile?.specialization || 'General'}
        </p>

        <div className="w-full grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 uppercase font-semibold">Experience</p>
            <p className="font-bold text-gray-900">{doctor.doctorProfile?.yearsExperience || 0}+ Years</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 uppercase font-semibold">Rating</p>
            <div className="flex items-center justify-center gap-1 font-bold text-gray-900">
              <Star size={14} className="text-yellow-400 fill-yellow-400" /> 4.9
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 flex items-center gap-2"><DollarSign size={16} className="text-green-500" /> Consultation</span>
          <span className="font-bold text-gray-900">${doctor.doctorProfile?.consultationFee || 50}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 flex items-center gap-2"><Clock size={16} className="text-indigo-500" /> Next Available</span>
          <span className="font-bold text-green-600">Today, 4:00 PM</span>
        </div>
      </div>

      <Link
        href={`/doctors/${doctor._id}`}
        className="block w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white text-center font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 active:scale-[0.98]"
      >
        View Profile
      </Link>
    </div>
  )
}
