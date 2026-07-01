"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { sendMessage, getHistory, startNewChat, clearChat } from "@/lib/chat";
import { Activity, Plus, Trash2, Moon, Paperclip, Mic, Send, Info, Stethoscope, Thermometer, Brain, Database, Shield, Clock, Heart, Menu, ChevronLeft } from 'lucide-react';

interface Message {
  role: "user" | "assistant";
  content: string;
  related_doctors?: any[];
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      // If history hasn't loaded after 4 seconds, silently start fresh
      setMessages([]);
    }, 4000);

    getHistory()
      .then((data) => {
        clearTimeout(timeout);
        if (data && data.messages) setMessages(data.messages);
        else setMessages([]);
      })
      .catch(() => {
        clearTimeout(timeout);
        setMessages([]);
      });

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(msg = input) {
    if (!msg.trim()) return;
    setLoading(true);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);

    // Simulate thinking delay for realism
    setTimeout(async () => {
      const res = await sendMessage(msg);
      if (res && res.response) {
        setMessages((prev) => [...prev, { role: "assistant", content: res.response, related_doctors: res.related_doctors }]);
      }
      setLoading(false);
    }, 600);
  }

  async function handleNewChat() {
    await startNewChat();
    setMessages([]);
    setInput("");
  }

  async function handleClear() {
    await clearChat();
    setMessages([]);
  }

  const quickQuestions = [
    { icon: Thermometer, text: "Fever Symptoms", query: "What are the symptoms of fever?" },
    { icon: Brain, text: "Headache Treat...", query: "How to treat a headache?" },
    { icon: Heart, text: "High Blood Pre...", query: "What causes high blood pressure?" },
    { icon: Activity, text: "Diabetes Mana...", query: "Tell me about diabetes management" },
  ];

  return (
    <div className="flex h-screen bg-slate-50 relative overflow-hidden font-sans text-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50 animate-gradient-slow"></div>
        <div className="absolute top-[-150px] left-[-150px] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-400 to-purple-500 blur-[80px] opacity-20 animate-float-slow"></div>
        <div className="absolute top-[20%] right-[-100px] w-[250px] h-[250px] rounded-full bg-gradient-to-br from-pink-400 to-red-400 blur-[80px] opacity-20 animate-float-medium delay-1000"></div>
        <div className="absolute bottom-[-150px] left-[30%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 blur-[80px] opacity-20 animate-float-fast delay-2000"></div>
      </div>

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-5 left-5 z-50 w-10 h-10 flex items-center justify-center bg-white/40 backdrop-blur-md border border-white/30 rounded-xl shadow-lg hover:bg-white/60 hover:scale-105 transition-all duration-300"
      >
        {sidebarOpen ? <ChevronLeft size={20} className="text-slate-700" /> : <Menu size={20} className="text-slate-700" />}
      </button>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-[280px] bg-white/70 backdrop-blur-xl border-r border-white/20 shadow-2xl transition-transform duration-300 ease-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 pt-20 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                <Activity className="text-white" size={24} />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">HelloDoc</h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">AI Assistant v3.0</p>
            </div>
          </div>

          {/* New Chat Button */}
          <button
            onClick={handleNewChat}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group mb-8"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>New Chat</span>
          </button>

          {/* History Section */}
          <div className="flex-1 overflow-y-auto -mx-2 px-2">
            <div className="flex items-center gap-2 mb-4 px-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chat History</span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>
            {messages.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-xs text-slate-400">No chat history yet.</p>
                <p className="text-xs text-slate-300 mt-1">Start a conversation below.</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-xs text-slate-400">{messages.length} message(s) in session.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-6 border-t border-slate-200/50">
            <div className="bg-white/50 rounded-xl p-4 border border-white/50 shadow-sm mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600">
                  <Menu size={14} />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Developer</span>
              </div>
              <p className="text-sm font-semibold text-slate-800 mb-2">Yaswanth Godavarthi</p>
              <div className="flex gap-2">
                {[1, 2, 3].map((_, i) => (
                  <button key={i} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-blue-50 hover:text-blue-600 transition-colors text-slate-400">
                    <div className="w-4 h-4 rounded-full bg-current opacity-20"></div>
                  </button>
                ))}
              </div>
            </div>
            <button className="w-full py-2.5 flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600 text-sm font-medium">
              <Moon size={16} /> Dark Mode
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col h-full relative z-10 transition-all duration-300 ${sidebarOpen ? 'ml-[280px]' : 'ml-0'}`}>
        {/* Header */}
        <header className="h-[70px] px-8 flex items-center justify-between border-b border-white/20 bg-white/40 backdrop-blur-md">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-gradient-flow">Medical AI Assistant</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-slate-500">AI Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleClear} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/50 hover:bg-red-50 hover:text-red-500 transition-colors border border-white/50 text-slate-500 shadow-sm" title="Clear Chat">
              <Trash2 size={18} />
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth" ref={endRef}>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in zoom-in duration-500">
              <div className="w-32 h-32 relative mb-8 animate-float-slow">
                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full"></div>
                <Stethoscope size={100} className="text-blue-600 relative z-10 drop-shadow-xl" strokeWidth={1.5} />
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
                Welcome to <span className="text-blue-600">HelloDoc</span>
              </h1>
              <p className="text-lg text-slate-500 mb-12 text-center max-w-lg">
                Your AI-powered medical assistant is ready to help you with your health questions.
              </p>

              <div className="w-full max-w-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 text-center">Quick Questions</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {quickQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q.query)}
                      className="flex flex-col items-center p-4 bg-white/60 hover:bg-white border border-white/50 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                    >
                      <q.icon size={24} className="text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-semibold text-slate-700">{q.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-6 mt-12 max-w-2xl w-full">
                {[
                  { icon: Brain, label: "AI-Powered" },
                  { icon: Database, label: "Medical DB" },
                  { icon: Shield, label: "Reliable" },
                  { icon: Clock, label: "24/7 Support" }
                ].map((f, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      <f.icon size={18} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`group flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'}`}>
                    {msg.role === 'user' ? <div className="text-sm font-bold">U</div> : <Activity size={20} />}
                  </div>
                  <div className={`flex flex-col gap-1 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] uppercase font-bold text-slate-400 ml-1">{msg.role === 'user' ? 'You' : 'HelloDoc AI'}</span>
                    <div className={`p-4 rounded-2xl shadow-sm leading-relaxed ${msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                      }`}>
                      {msg.content}
                      {msg.related_doctors && msg.related_doctors.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Recommended Specialists</p>
                          <div className="flex flex-col gap-2">
                            {msg.related_doctors.map((doc, dIdx) => (
                              <div key={dIdx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
                                    👨‍⚕️
                                  </div>
                                  <div>
                                    <p className="font-bold text-slate-800 text-sm">{doc.name || "Doctor"}</p>
                                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{doc.specialization || doc.speciality || "Specialist"}</p>
                                  </div>
                                </div>
                                <Link 
                                  href={`/doctors/${doc.id || doc._id}`} 
                                  className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors"
                                >
                                  Book
                                </Link>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-4 animate-in slide-in-from-bottom-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Activity size={20} className="animate-pulse" />
                  </div>
                  <div className="p-4 bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6">
          <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg p-2 flex items-center px-4 gap-2">
            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
              <Paperclip size={20} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask your medical question..."
              className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3 max-h-32 text-slate-700 placeholder:text-slate-400 text-sm"
              rows={1}
            />
            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
              <Mic size={20} />
            </button>
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() && !loading}
              className="p-3 bg-blue-600 text-white rounded-xl shadow-md disabled:opacity-50 disabled:shadow-none hover:bg-blue-700 transition-all active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="text-center mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Info size={12} />
            <span>AI can make mistakes. Always consult healthcare professionals.</span>
          </div>
        </div>
      </main>
    </div>
  );
};


