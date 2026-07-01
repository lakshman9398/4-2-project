import { jsonFetch } from "@/lib/fetcher"
import { DoctorCard } from "@/components/doctor-card"
import { Search, MapPin, Filter } from "lucide-react"

export default async function DoctorsListPage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  let doctors: any[] = []

  try {
    doctors = await jsonFetch<any[]>(`${baseUrl}/api/doctors`, { cache: "no-store" as any })
  } catch (e) {
    console.error("Failed to fetch doctors", e)
  }

  return (
    <main className="min-h-screen bg-[#f8fafc] font-sans selection:bg-indigo-500/30">
      {/* Hero Header */}
      <section className="relative pt-24 pb-20 overflow-hidden bg-slate-900 border-b border-indigo-500/20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-50%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-600/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/20 blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 mt-8">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Specialist</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium mb-12">
            Browse our list of verified top-tier doctors. Real-time availability, instant bookings, and trusted patient reviews.
          </p>

          {/* Search Bar - Visual only for styling */}
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl">
            <div className="flex-1 flex items-center bg-white/10 rounded-xl px-4 py-3 border border-white/5 focus-within:bg-white/20 transition-colors">
              <Search className="text-indigo-300 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Search doctors, conditions, or specialties..." 
                className="bg-transparent border-none text-white w-full focus:outline-none placeholder:text-indigo-200 shadow-none focus:ring-0" 
              />
            </div>
            <div className="hidden md:flex flex-1 items-center bg-white/10 rounded-xl px-4 py-3 border border-white/5">
              <MapPin className="text-indigo-300 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Current location" 
                className="bg-transparent border-none text-white w-full focus:outline-none placeholder:text-indigo-200" 
              />
            </div>
            <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg self-stretch md:self-auto flex items-center justify-center gap-2">
              <Filter size={18} /> Find
            </button>
          </div>
        </div>
      </section>

      {/* List */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Available Doctors <span className="text-slate-400 text-lg font-medium ml-2">({doctors.length} found)</span></h2>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-500">Sort by:</span>
            <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2 font-medium shadow-sm outline-none">
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Available Today</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {doctors.map((d) => (
            <div key={d._id} className="animate-in fade-in zoom-in-95 duration-500">
              <DoctorCard doctor={d} />
            </div>
          ))}
          {doctors.length === 0 && (
            <div className="col-span-full py-24 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-200 border-dashed">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Search className="text-slate-300" size={32} />
              </div>
              <p className="text-xl font-bold text-slate-700">No doctors found.</p>
              <p className="text-slate-500 mt-2 font-medium">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
