'use client'

import React, { useState, useEffect } from 'react'
import { Search, Calendar, Clock, DollarSign, Star, Briefcase } from 'lucide-react'
import dayjs from 'dayjs'

export default function Appointments() {
  const [doctors, setDoctors] = useState([])
  const [filteredDoctors, setFilteredDoctors] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [loading, setLoading] = useState(true)
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [bookingNotes, setBookingNotes] = useState('')
  const [booking, setBooking] = useState(false)

  const specialties = ['all', 'Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'Orthopedic', 'General']

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data)
        setFilteredDoctors(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching doctors:', err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    let filtered = doctors

    if (selectedSpecialty !== 'all') {
      filtered = filtered.filter(d => d.doctorProfile?.specialization === selectedSpecialty)
    }

    if (searchTerm) {
      filtered = filtered.filter(d =>
        `${d.name?.first} ${d.name?.last}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.doctorProfile?.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredDoctors(filtered)
  }, [searchTerm, selectedSpecialty, doctors])

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      alert('Please select date and time')
      return
    }

    setBooking(true)

    const startDateTime = dayjs(`${selectedDate} ${selectedTime}`).toISOString()
    const endDateTime = dayjs(`${selectedDate} ${selectedTime}`).add(30, 'minute').toISOString()

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          doctorId: selectedDoctor._id,
          start: startDateTime,
          end: endDateTime,
          notes: bookingNotes
        })
      })

      if (response.ok) {
        alert('Appointment booked successfully!')
        setSelectedDoctor(null)
        setSelectedDate('')
        setSelectedTime('')
        setBookingNotes('')
      } else {
        const error = await response.json()
        alert(error.message || 'Failed to book appointment')
      }
    } catch (err) {
      console.error('Error booking appointment:', err)
      alert('Failed to book appointment')
    } finally {
      setBooking(false)
    }
  }

  const generateTimeSlots = () => {
    const slots = []
    for (let hour = 9; hour < 18; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`)
      slots.push(`${hour.toString().padStart(2, '0')}:30`)
    }
    return slots
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm border p-8">
          <p className="text-gray-500">Loading doctors...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Find Your Doctor</h2>
          <p className="text-gray-500 mt-1">Book appointments with top healthcare specialists</p>
        </div>
        <div className="hidden md:block">
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-gray-50 transition-colors">
            Need Help?
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg shadow-blue-500/5 border border-white/20 p-6 mb-8 sticky top-4 z-30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-transparent focus:bg-white border focus:border-blue-500 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
            />
          </div>
          <div className="md:col-span-4 relative">
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full px-4 py-3.5 bg-gray-50 border-transparent focus:bg-white border focus:border-blue-500 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all appearance-none font-medium cursor-pointer"
            >
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>
                  {specialty === 'all' ? 'All Specialties' : specialty}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Doctors List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map(doctor => (
          <div key={doctor._id} className="group bg-white rounded-3xl p-6 hover:shadow-xl hover:shadow-blue-500/10 border border-transparent hover:border-blue-100 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-full">
                <Star size={16} fill="currentColor" />
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4 group-hover:scale-105 transition-transform duration-300">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg shadow-blue-500/20">
                  <img
                    src={doctor.avatarUrl || `https://ui-avatars.com/api/?name=${doctor.name?.first}+${doctor.name?.last}&background=3b82f6&color=fff&size=128`}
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
              <p className="text-blue-600 font-medium text-sm bg-blue-50 px-3 py-1 rounded-full mb-4">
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
                <span className="text-gray-500 flex items-center gap-2"><Clock size={16} className="text-blue-500" /> Next Available</span>
                <span className="font-bold text-green-600">Today, 4:00 PM</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedDoctor(doctor)
                setSelectedDate('')
                setSelectedTime('')
                setBookingNotes('')
              }}
              className="w-full mt-6 bg-gray-900 hover:bg-blue-600 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-gray-900/10 hover:shadow-blue-600/20 active:scale-[0.98]"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No doctors found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto overflow-x-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Book Appointment</h3>
                <p className="text-sm text-gray-500">with Dr. {selectedDoctor.name?.first} {selectedDoctor.name?.last}</p>
              </div>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Doctor Summary */}
              <div className="flex items-center gap-4 bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                <img
                  src={selectedDoctor.avatarUrl || `https://ui-avatars.com/api/?name=${selectedDoctor.name?.first}+${selectedDoctor.name?.last}&background=3b82f6&color=fff&size=64`}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-900">Dr. {selectedDoctor.name?.first} {selectedDoctor.name?.last}</p>
                  <p className="text-sm text-blue-600 font-medium">{selectedDoctor.doctorProfile?.specialization}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Select Date</label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={dayjs().format('YYYY-MM-DD')}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white border focus:border-blue-500 rounded-xl focus:outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Select Time</label>
                  <div className="relative">
                    <Clock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white border focus:border-blue-500 rounded-xl focus:outline-none transition-all appearance-none font-medium cursor-pointer"
                    >
                      <option value="">Choose time</option>
                      {generateTimeSlots().map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Notes (Optional)</label>
                <textarea
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border-transparent focus:bg-white border focus:border-blue-500 rounded-xl focus:outline-none transition-all resize-none"
                  rows={3}
                  placeholder="Describe your symptoms or reason for visit..."
                />
              </div>

              <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Consultation Fee</span>
                <span className="text-lg font-bold text-gray-900">${selectedDoctor.doctorProfile?.consultationFee || 50}</span>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50/30 flex gap-3">
              <button
                onClick={() => setSelectedDoctor(null)}
                className="flex-1 px-4 py-3 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleBookAppointment}
                disabled={booking || !selectedDate || !selectedTime}
                className="flex-[2] px-4 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:shadow-none"
              >
                {booking ? 'Confirming...' : 'Confirm Appointment'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}