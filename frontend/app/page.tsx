"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../store/useAppStore";
import Link from "next/link";
import { motion } from "framer-motion";

const SERVICES = [
  { icon: "🔧", label: "Plumber" },
  { icon: "⚡", label: "Electrician" },
  { icon: "❄️", label: "AC Repair" },
  { icon: "🧹", label: "Cleaning" },
  { icon: "🎨", label: "Painter" },
  { icon: "🚚", label: "Movers" },
];

export default function Landing() {
  const { user } = useAppStore();
  const router = useRouter();

  return (
    <main className="min-h-[100dvh] overflow-x-hidden relative bg-[#05050A]">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[100px]"></div>
        <div className="absolute top-[40%] left-[50%] translate-x-[-50%] w-[80vw] h-[20vh] rounded-full bg-cyan-600/5 blur-[120px]"></div>
      </div>



      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-16 min-h-[85vh]">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl flex flex-col items-center"
        >
          {/* Version Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[11px] font-bold tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            Antigravity Engine 2.0
          </div>

          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl font-black mb-6 leading-[1.05] tracking-tight text-white">
            Book Services <br className="hidden sm:block" />
            <span className="gradient-text">Intelligently.</span>
          </h1>

          <p className="text-slate-400 text-[15px] sm:text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            Stop searching. Tell our autonomous AI agents what you need, and they will find, negotiate, and book the perfect professional in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href={user ? "/dashboard" : "/signup"}
              className="px-8 py-4 rounded-full bg-white text-black font-bold text-[15px] hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              {user ? "Open Dashboard" : "Get Started Free"}
            </Link>
          </div>
        </motion.div>

        {/* Floating Chat UI Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 w-full max-w-sm"
        >
          <div className="glass-panel rounded-[2rem] p-4 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/5 before:to-transparent before:rounded-[2rem] before:-z-10">
            <div className="flex justify-end mb-4">
              <div className="chat-bubble-user px-4 py-3 rounded-2xl rounded-br-sm text-[13px] shadow-lg inline-block text-left max-w-[85%]">
                Mujhe kal subha AC theek karwana hai
              </div>
            </div>
            
            <div className="flex justify-start mb-4">
              <div className="bg-slate-800/80 border border-white/5 rounded-2xl rounded-bl-sm p-3 text-left w-[85%]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                  </div>
                  <span className="text-[10px] text-indigo-300 font-mono tracking-widest uppercase">Agent Scanning</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 w-3/4 bg-white/10 rounded-full"></div>
                  <div className="h-2 w-1/2 bg-white/10 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex justify-start">
              <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-2xl rounded-bl-sm p-3 text-left w-[85%]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">✓ Booked</span>
                </div>
                <p className="text-white text-[13px] font-medium">AC Technician Ali is confirmed for tomorrow 10 AM.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="relative z-10 px-6 py-12 max-w-4xl mx-auto">
        <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Supported Categories</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {SERVICES.map((s, i) => (
            <motion.div 
              key={s.label} 
              initial={{ opacity: 0, scale: 0.9 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/10 hover:border-white/10 transition-colors cursor-pointer"
            >
              <span className="text-2xl mb-1">{s.icon}</span>
              <span className="text-[10px] text-slate-300 font-medium">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>
      
      <div className="h-20"></div>
    </main>
  );
}
