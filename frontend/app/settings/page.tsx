"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { icon: "📋", label: "My Bookings", href: "/bookings" },
  { icon: "🔧", label: "Become a Provider", href: "/provider-registration" },
  { icon: "👥", label: "Browse Providers", href: "/provider" },
  { icon: "💬", label: "Book a Service", href: "/dashboard" },
];

export default function Settings() {
  const { user, logout } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);

  if (!user) return null;

  return (
    <main className="min-h-screen max-w-sm mx-auto px-4 py-8">
      {/* Profile card */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 border border-slate-700/40 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-black glow-blue">
          {user.fullName?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="text-lg font-bold">{user.fullName}</p>
          <p className="text-slate-400 text-xs">{user.email}</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="pulse-dot" style={{ width: 6, height: 6 }} />
            <span className="text-[11px] text-green-400 font-medium">Active</span>
          </div>
        </div>
      </motion.div>

      {/* Menu */}
      <div className="space-y-2 mb-8">
        {NAV_ITEMS.map((item, i) => (
          <motion.button key={item.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
            onClick={() => router.push(item.href)}
            className="w-full glass p-4 rounded-2xl border border-slate-700/30 hover:border-indigo-500/40 flex items-center gap-4 transition-all group text-left">
            <span className="text-xl w-8 text-center">{item.icon}</span>
            <span className="font-medium text-sm text-slate-300 group-hover:text-white">{item.label}</span>
            <span className="ml-auto text-slate-600 text-lg">›</span>
          </motion.button>
        ))}
      </div>

      {/* Powered by badge */}
      <div className="glass rounded-2xl p-4 border border-slate-700/20 text-center mb-4">
        <p className="text-[10px] text-slate-600 uppercase tracking-widest mb-1">Powered by</p>
        <p className="text-sm font-bold gradient-text">Antigravity Orchestration</p>
        <p className="text-[10px] text-slate-600 mt-0.5">Groq · LLaMA 3.3 · Google Sheets</p>
      </div>

      {/* Logout */}
      <button onClick={() => { logout(); router.push("/"); }}
        className="w-full py-3.5 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/15 font-semibold text-sm transition-all">
        Sign Out
      </button>
    </main>
  );
}
