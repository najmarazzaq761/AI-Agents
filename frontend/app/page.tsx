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
  { icon: "🧹", label: "Cleaner" },
  { icon: "🎨", label: "Painter" },
  { icon: "📚", label: "Tutor" },
];

const STEPS = [
  { n: "01", title: "Tell the AI", sub: "Type what you need in any language" },
  { n: "02", title: "Agents Work", sub: "6 AI agents find & rank providers" },
  { n: "03", title: "Confirmed", sub: "Your booking is done automatically" },
];

export default function Landing() {
  const { user } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  return (
    <main className="min-h-screen overflow-x-hidden select-none">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 min-h-[92vh]">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10 max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-semibold mb-8 tracking-wider uppercase">
            <div className="pulse-dot" />
            Antigravity Agentic AI
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl font-black mb-5 leading-[1.1] tracking-tight">
            Book Services<br />
            <span className="gradient-text">With One Message</span>
          </h1>

          <p className="text-slate-400 text-base mb-10 max-w-sm mx-auto leading-relaxed">
            AI agents find, rank & book the best local providers — in seconds.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
            <Link href="/signup"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-base glow-blue hover:opacity-90 transition-all">
              Get Started Free
            </Link>
            <Link href="/login"
              className="px-8 py-4 rounded-2xl glass border border-slate-700 text-white font-medium text-base hover:border-indigo-500/60 transition-all">
              Sign In
            </Link>
          </div>

          {/* Animated chat preview */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.5 }}
            className="glass rounded-3xl p-5 text-left max-w-xs mx-auto border border-indigo-500/20 glow-blue">
            <p className="text-slate-400 text-xs mb-3">User says:</p>
            <p className="text-white font-semibold text-sm mb-4">"mujhe kal plumber chahiye DHA Lahore"</p>
            <div className="space-y-1.5">
              {["Intent Detected ✓", "2 Providers Found ✓", "Best Ranked ✓", "Booking Confirmed ✓"].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.25 }}
                  className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Services ──────────────────────────────────────────────────────── */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {SERVICES.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-4 flex flex-col items-center gap-2 border border-slate-700/40 hover:border-indigo-500/40 transition-all cursor-pointer group">
              <span className="text-2xl">{s.icon}</span>
              <span className="text-[11px] text-slate-400 group-hover:text-white transition-colors font-medium">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────────── */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STEPS.map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6 border border-slate-700/30 hover:border-indigo-500/30 transition-all">
              <p className="text-4xl font-black gradient-text mb-3">{s.n}</p>
              <p className="font-bold text-white mb-1">{s.title}</p>
              <p className="text-sm text-slate-500 leading-relaxed">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section className="px-6 py-20 text-center">
        <div className="glass max-w-lg mx-auto p-10 rounded-3xl border-animated">
          <p className="text-4xl font-black mb-3">Ready?</p>
          <p className="text-slate-400 text-sm mb-8">Join thousands who book smarter.</p>
          <Link href="/signup"
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold inline-block hover:opacity-90 transition-all">
            Start Now
          </Link>
        </div>
      </section>
    </main>
  );
}
