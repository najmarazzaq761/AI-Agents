"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const CAT_ICON: Record<string, string> = {
  plumber: "🔧", electrician: "⚡", "ac technician": "❄️",
  cleaner: "🧹", painter: "🎨", tutor: "📚",
};

function getCatIcon(cat: string = "") {
  return CAT_ICON[cat.toLowerCase()] ?? "🛠️";
}

export default function ProviderDirectory() {
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8000/api/providers")
      .then((r) => setProviders(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter
    ? providers.filter((p) =>
        (p.category || p.Category || "").toLowerCase().includes(filter.toLowerCase()) ||
        (p.city || p.City || "").toLowerCase().includes(filter.toLowerCase())
      )
    : providers;

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-lg">👥</div>
        <div>
          <h1 className="text-lg font-bold">Providers</h1>
          <p className="text-xs text-slate-500">{providers.length} registered</p>
        </div>
      </div>

      {/* Search */}
      <div className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all mb-6 flex items-center gap-2">
        <svg width="16" height="16" className="text-slate-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input value={filter} onChange={(e) => setFilter(e.target.value)}
          placeholder="Search by service or city…"
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500" />
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p, i) => {
            const cat = p.category || p.Category || "";
            const online = (p.onlineStatus || p.Status || "ONLINE") === "ONLINE";
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="glass p-4 rounded-2xl border border-slate-700/40 hover:border-cyan-500/30 transition-all flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl flex-shrink-0">
                  {getCatIcon(cat)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-bold text-sm text-white truncate">{p.fullName || p.Name}</p>
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${online ? "bg-green-400" : "bg-slate-600"}`} />
                  </div>
                  <p className="text-xs text-slate-400">{cat} · {p.city || p.City}</p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-white">PKR {p.hourlyRate || p["Hourly Rate"] || "—"}/hr</p>
                  <p className="text-xs text-yellow-400">★ {p.rating || p.Rating || "5.0"}</p>
                </div>
              </motion.div>
            );
          })}

          {filtered.length === 0 && !loading && (
            <div className="text-center py-12 text-slate-500 text-sm">No providers found</div>
          )}
        </div>
      )}
    </main>
  );
}
