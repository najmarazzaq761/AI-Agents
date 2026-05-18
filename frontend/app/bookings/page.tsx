"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "../../store/useAppStore";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";

const STATUS_COLOR: Record<string, string> = {
  CONFIRMED: "bg-green-500/15 text-green-400 border-green-500/30",
  PENDING: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  CANCELLED: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function Bookings() {
  const { user, token } = useAppStore();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { router.replace("/login"); return; }
    axios.get("http://localhost:8000/api/bookings/history", {
      headers: { Authorization: `Bearer ${token}` }
    }).then((r) => setBookings(r.data)).catch(console.error).finally(() => setLoading(false));
  }, [user, token, router]);

  if (!user) return null;

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-lg">📋</div>
        <div>
          <h1 className="text-lg font-bold">My Bookings</h1>
          <p className="text-xs text-slate-500">Live from Google Sheets</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center border border-slate-700/40">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-slate-400 text-sm mb-6">No bookings yet</p>
          <button onClick={() => router.push("/dashboard")}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all">
            Book a Service
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b, i) => {
            const status = (b.bookingStatus || b.Status || "CONFIRMED").toUpperCase();
            const statusClass = STATUS_COLOR[status] || STATUS_COLOR.CONFIRMED;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass p-5 rounded-2xl border border-slate-700/40 hover:border-indigo-500/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold capitalize text-white">{b.serviceType || b["Service Type"] || "Service"}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{b.location || b.Location || "—"}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusClass}`}>
                    {status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Scheduled", value: b.scheduledTime || b["Scheduled At"] || "ASAP" },
                    { label: "Booking ID", value: (b.bookingId || "—").substring(0, 8).toUpperCase() },
                  ].map((s) => (
                    <div key={s.label} className="bg-slate-800/50 rounded-xl p-2.5">
                      <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-0.5">{s.label}</p>
                      <p className="text-xs font-semibold text-white font-mono">{s.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </main>
  );
}
