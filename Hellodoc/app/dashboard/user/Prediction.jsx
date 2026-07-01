"use client";

import React, { useState, useEffect, useRef } from "react";
import { sendMessage, getHistory, startNewChat, clearChat } from "@/lib/chat";
import { Activity, Mic, Send, Bot, Paperclip, Stethoscope, Brain, Database, Shield, Clock, Thermometer, Heart, Info, Trash2 } from 'lucide-react';

export default function EnhancedAIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    getHistory().then((data) => {
      if (data && data.messages) setMessages(data.messages);
    });
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(msg = input) {
    if (!msg.trim()) return;
    setLoading(true);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);

    setTimeout(async () => {
      try {
        const res = await sendMessage(msg);
        if (res && res.response) {
          setMessages((prev) => [...prev, { role: "assistant", content: res.response, related_doctors: res.related_doctors }]);
        } else {
          setMessages((prev) => [...prev, { role: "assistant", content: "I apologize, but I am unable to connect to the server at the moment." }]);
        }
      } catch (err) {
        setMessages((prev) => [...prev, { role: "assistant", content: "An error occurred. Please try again." }]);
      } finally {
        setLoading(false);
      }
    }, 600);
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
    <div className="flex flex-col h-[85vh] bg-slate-50 relative overflow-hidden font-sans text-slate-900 rounded-[2rem] border border-slate-200">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50"></div>
        <div className="absolute top-[-100px] left-[-100px] w-[200px] h-[200px] rounded-full bg-gradient-to-br from-blue-400 to-purple-500 blur-[80px] opacity-20"></div>
      </div>

      {/* Header */}
      <div className="h-[70px] px-8 flex items-center justify-between border-b border-white/20 bg-white/40 backdrop-blur-md relative z-10 shrink-0">
        <div>
           <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">Medical AI Assistant</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-slate-500">AI Ready</span>
          </div>
          <button onClick={handleClear} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/50 hover:bg-red-50 hover:text-red-500 transition-colors border border-white/50 text-slate-500 shadow-sm" title="Clear Chat">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full animate-in fade-in duration-500 py-8">
            <div className="w-24 h-24 relative mb-6">
              <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full"></div>
              <Stethoscope size={80} className="text-blue-600 relative z-10 drop-shadow-xl" strokeWidth={1.5} />
            </div>

            <h1 className="text-3xl font-bold text-slate-800 mb-3 text-center">
              Welcome to <span className="text-blue-600">HelloDoc AI</span>
            </h1>
            <p className="text-sm text-slate-500 mb-8 text-center max-w-sm">
              Your AI-powered medical assistant is ready to help you with your health questions right from your dashboard.
            </p>

            <div className="w-full max-w-xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q.query)}
                    className="flex flex-col items-center p-4 bg-white/60 hover:bg-white border border-white/50 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <q.icon size={20} className="text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-semibold text-slate-700 text-center">{q.text}</span>
                  </button>
                ))}
              </div>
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
                              <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">
                                Book
                              </button>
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
      <div className="p-6 relative z-10 shrink-0">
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
            className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3 max-h-32 text-slate-700 placeholder:text-slate-400 text-sm outline-none"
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
        <div className="text-center mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-400">
          <Info size={12} />
          <span>AI can make mistakes. Always consult healthcare professionals.</span>
        </div>
      </div>
    </div>
  );
}