"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Activity, Calendar, Users, Shield, Heart, Clock,
  ArrowRight, CheckCircle2, Star, Menu, X, BrainCircuit, ActivitySquare
} from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data && data.role) setUser(data);
        else setUser(null);
      })
      .catch(() => setUser(null));
  }, []);

  const navLinks = [
    { href: user ? "/doctors" : "/auth/login?redirect=/doctors", label: "Doctors & Booking" },
    { href: user ? "/virtual-doctor" : "/auth/login?redirect=/virtual-doctor", label: "AI Consultation" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
          ? "bg-white/80 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-b border-white/20 py-3"
          : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="absolute inset-0 bg-white/20 rounded-2xl mix-blend-overlay"></div>
            <Activity size={22} className="text-white relative z-10" />
          </div>
          <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>HelloDoc</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/60 shadow-sm">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="px-5 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 rounded-full hover:bg-white hover:shadow-sm transition-all duration-300"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 font-semibold bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm border border-slate-100">
                Hi, {user.name?.split(" ")[0] || "User"}
              </span>
              <Button asChild size="lg" className="rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-xl hover:-translate-y-1 transition-all duration-300 px-6">
                <Link href="/dashboard/user">Dashboard</Link>
              </Button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
                Sign In
              </Link>
              <Button asChild size="lg" className="rounded-full bg-slate-900 hover:bg-indigo-600 text-white shadow-xl hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all duration-300 px-8">
                <Link href="/auth/register">Get Started</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-full bg-white/80 backdrop-blur shadow-sm border border-slate-100 text-slate-700"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 p-4 animate-in slide-in-from-top-2">
          <div className="bg-white/95 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-lg font-semibold text-slate-800 hover:bg-indigo-50 rounded-2xl transition-all"
              >
                {l.label}
              </Link>
            ))}
            <div className="h-px bg-slate-100 my-2"></div>
            {user ? (
              <Button asChild className="w-full rounded-2xl bg-slate-900 h-14 text-lg">
                <Link href="/dashboard/user">My Dashboard</Link>
              </Button>
            ) : (
              <div className="flex flex-col gap-3">
                <Button variant="outline" asChild className="w-full rounded-2xl h-14 text-lg border-2">
                  <Link href="/auth/login">Log In</Link>
                </Button>
                <Button asChild className="w-full rounded-2xl bg-slate-900 h-14 text-lg shadow-xl">
                  <Link href="/auth/register">Sign Up Free</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default function HomePage() {
  return (
    <main className="bg-[#f8fafc] font-sans overflow-hidden selection:bg-indigo-500/30">
      <Navbar />

      {/* Hero Section - Full Screen */}
      <section className="relative min-h-[100svh] flex items-center justify-center pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-200/40 mix-blend-multiply filter blur-[100px] animate-blob"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-purple-200/40 mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-[10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-pink-200/40 mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left pt-10 lg:pt-0">
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white/80 rounded-full px-5 py-2 mb-8 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
                </span>
                <span className="text-sm font-bold tracking-wide text-slate-800 uppercase">Next-Gen Healthcare</span>
              </div>

              <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-black tracking-tight text-slate-900 leading-[1.05] mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-150">
                Health, <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">Intelligently</span> <br />
                Managed.
              </h1>

              <p className="text-xl sm:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                Experience healthcare that revolves around you. Instant AI diagnostics, seamless bookings, and your complete health history—all in one secure place.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                <Button asChild size="lg" className="h-16 px-10 text-lg rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto">
                  <Link href="/auth/register">
                    Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" asChild size="lg" className="h-16 px-10 text-lg rounded-full border-2 border-slate-200 hover:border-slate-900 hover:bg-transparent text-slate-900 transition-all duration-300 w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                  <Link href="/virtual-doctor">Try AI Doctor</Link>
                </Button>
              </div>
            </div>

            <div className="flex-1 w-full lg:w-auto relative animate-in zoom-in fade-in duration-1000 delay-700">
              <div className="relative w-full aspect-square max-w-[600px] mx-auto">
                {/* Floating Elements UI */}
                <div className="absolute top-10 -left-10 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 animate-float-slow z-20">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Appointment Confirmed</p>
                      <p className="text-xs text-slate-500 font-medium">Dr. Sarah Jenkins • 10:00 AM</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-20 -right-10 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 animate-float-medium z-20">
                  <div className="flex flex-col gap-3">
                    <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <ActivitySquare className="text-indigo-600" size={18} /> Normal Vitals
                    </p>
                    <div className="w-40 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Main Graphic - Abstract UI representation */}
                <div className="absolute inset-4 bg-gradient-to-tr from-slate-900 to-slate-800 rounded-[3rem] shadow-2xl overflow-hidden border-8 border-white/40 backdrop-blur-3xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <div className="p-8 h-full flex flex-col justify-between relative z-10">
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                      </div>
                      <div className="w-20 h-8 bg-white/10 rounded-full backdrop-blur-md"></div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-1">
                          <div className="w-full h-full bg-slate-900 rounded-full border-2 border-slate-900"></div>
                        </div>
                        <div>
                          <div className="w-32 h-4 bg-white/20 rounded-full mb-2"></div>
                          <div className="w-24 h-3 bg-white/10 rounded-full"></div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-24 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10"></div>
                        <div className="h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20"></div>
                      </div>
                      
                      <div className="h-32 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 w-full relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-500/30 to-transparent"></div>
                        <svg className="absolute bottom-0 w-full h-full text-indigo-400 opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
                          <path d="M0,100 C20,80 40,120 60,60 C80,0 100,80 100,80 L100,100 L0,100 Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Full Screen */}
      <section className="relative min-h-screen flex items-center py-32 bg-white z-10 rounded-[4rem] -mx-4 sm:mx-0 shadow-[0_-20px_50px_rgba(0,0,0,0.03)] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">The Future of Care is Here</h2>
            <p className="text-xl text-slate-600 font-medium">HelloDoc combines advanced artificial intelligence with a premium user experience to put your health back in your hands.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-slate-50 p-10 rounded-[2.5rem] hover:bg-slate-900 transition-colors duration-500 border border-slate-100 hover:border-slate-900 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-150">
                <BrainCircuit size={150} className="text-white" />
              </div>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <BrainCircuit className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors duration-500">AI Diagnostics</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 group-hover:text-slate-300 transition-colors duration-500">
                Describe your symptoms to our medical AI. Receive instant insights, potential causes, and immediate recommendations for the right specialist.
              </p>
              <Link href="/virtual-doctor" className="inline-flex items-center text-indigo-600 font-bold text-lg group-hover:text-white transition-colors">
                Try it now <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-slate-50 p-10 rounded-[2.5rem] hover:bg-indigo-600 transition-colors duration-500 border border-slate-100 hover:border-indigo-600 overflow-hidden mt-0 md:mt-12">
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-150">
                <Calendar size={150} className="text-white" />
              </div>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Calendar className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors duration-500">Instant Booking</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 group-hover:text-indigo-100 transition-colors duration-500">
                Skip the waiting room. Browse top-rated doctors, view real-time availability, and secure your appointment with a single tap.
              </p>
              <Link href="/doctors" className="inline-flex items-center text-indigo-600 font-bold text-lg group-hover:text-white transition-colors">
                Find a doctor <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-slate-50 p-10 rounded-[2.5rem] hover:bg-slate-900 transition-colors duration-500 border border-slate-100 hover:border-slate-900 overflow-hidden mt-0 md:mt-24">
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-150">
                <Activity size={150} className="text-white" />
              </div>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Activity className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors duration-500">Health Hub</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 group-hover:text-slate-300 transition-colors duration-500">
                Your medical history, live vitals tracking, prescriptions, and lab reports securely consolidated into one beautiful dashboard.
              </p>
              <Link href="/auth/register" className="inline-flex items-center text-indigo-600 font-bold text-lg group-hover:text-white transition-colors">
                Create account <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Full Screen styling */}
      <section className="relative py-32 bg-slate-900 text-white overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-900/50 to-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">Ready to elevate <br/>your health journey?</h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto font-medium">Join thousands of patients experiencing the standard of modern healthcare.</p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="h-16 px-12 text-xl font-bold rounded-full bg-white text-slate-900 hover:bg-slate-100 hover:scale-105 transition-all duration-300">
              <Link href="/auth/register">Start for Free</Link>
            </Button>
          </div>
          
          <div className="mt-20 flex justify-center gap-12 text-slate-400 font-semibold tracking-wide uppercase text-sm">
            <div className="flex items-center gap-2"><Shield size={18}/> Bank-grade Security</div>
            <div className="flex items-center gap-2"><Clock size={18}/> 24/7 AI Availability</div>
            <div className="flex items-center gap-2"><Heart size={18}/> Patient-first Design</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-slate-400 py-16 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <Link href="/" className="flex items-center gap-3">
              <Activity size={28} className="text-indigo-500" />
              <span className="text-2xl font-bold text-white tracking-tight">HelloDoc</span>
            </Link>
            <div className="flex flex-wrap justify-center gap-8 font-medium">
              <Link href="/doctors" className="hover:text-white transition-colors">Doctors</Link>
              <Link href="/virtual-doctor" className="hover:text-white transition-colors">AI Assistant</Link>
              <Link href="/auth/login" className="hover:text-white transition-colors">Sign In</Link>
              <Link href="/auth/register" className="hover:text-white transition-colors">Sign Up</Link>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p>© 2026 HelloDoc Inc. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}