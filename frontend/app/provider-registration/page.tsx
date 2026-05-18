"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";

const CATEGORIES = ["Plumber", "Electrician", "AC Technician", "Cleaner", "Painter", "Tutor", "Physiotherapist", "Other"];
const AVAILABILITY = ["Full Time", "Weekends Only", "Evenings Only", "Flexible"];
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad"];

export default function ProviderRegistration() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "", age: "", email: "", phone: "",
    city: "", area: "", category: "", experience: "",
    skills: "", hourly_rate: "", availability: "",
  });

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/api/providers/register", {
        ...form,
        age: parseInt(form.age),
        experience: parseInt(form.experience),
        hourly_rate: parseFloat(form.hourly_rate),
      });
      setSuccess(true);
    } catch {
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="glass max-w-sm w-full p-8 rounded-3xl border border-green-500/30 text-center glow-green">
        <div className="w-16 h-16 rounded-2xl bg-green-500/15 border border-green-500/30 text-3xl flex items-center justify-center mx-auto mb-4">✓</div>
        <p className="text-xl font-bold mb-2">You're In!</p>
        <p className="text-slate-400 text-sm mb-6">You're now part of the Antigravity provider network.</p>
        <button onClick={() => router.push("/")}
          className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-500 text-white font-semibold text-sm transition-all">
          Go Home
        </button>
      </motion.div>
    </div>
  );

  const steps = [
    {
      title: "Personal Info",
      content: (
        <div className="space-y-3">
          {[
            { key: "name", label: "Full Name", type: "text", placeholder: "Ali Hassan" },
            { key: "email", label: "Email", type: "email", placeholder: "ali@example.com" },
            { key: "phone", label: "Phone", type: "text", placeholder: "+92 300 0000000" },
            { key: "age", label: "Age", type: "number", placeholder: "25" },
          ].map((f) => (
            <div key={f.key} className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{f.label}</p>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key as keyof typeof form]}
                onChange={(e) => set(f.key, e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Location",
      content: (
        <div className="space-y-3">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">City</p>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map((c) => (
                <button key={c} onClick={() => set("city", c)}
                  className={`py-3 rounded-xl text-sm font-medium border transition-all ${form.city === c
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "glass border-slate-700 text-slate-300 hover:border-indigo-500/50"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Area / Neighborhood</p>
            <input type="text" placeholder="DHA Phase 5, Gulberg, etc." value={form.area}
              onChange={(e) => set("area", e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
          </div>
        </div>
      ),
    },
    {
      title: "Service Details",
      content: (
        <div className="space-y-4">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Category</p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => set("category", c)}
                  className={`py-3 rounded-xl text-sm font-medium border transition-all ${form.category === c
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "glass border-slate-700 text-slate-300 hover:border-indigo-500/50"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Experience (yrs)</p>
              <input type="number" placeholder="3" value={form.experience} onChange={(e) => set("experience", e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
            </div>
            <div className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Rate (PKR/hr)</p>
              <input type="number" placeholder="500" value={form.hourly_rate} onChange={(e) => set("hourly_rate", e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
            </div>
          </div>
          <div className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-indigo-500 transition-all">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Skills (comma separated)</p>
            <input type="text" placeholder="pipe fitting, leak repair, drainage" value={form.skills}
              onChange={(e) => set("skills", e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Availability</p>
            <div className="grid grid-cols-2 gap-2">
              {AVAILABILITY.map((a) => (
                <button key={a} onClick={() => set("availability", a)}
                  className={`py-2.5 rounded-xl text-xs font-medium border transition-all ${form.availability === a
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "glass border-slate-700 text-slate-300 hover:border-indigo-500/50"}`}>
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  const isStepValid = () => {
    if (step === 0) return form.name && form.email && form.phone && form.age;
    if (step === 1) return form.city && form.area;
    if (step === 2) return form.category && form.experience && form.hourly_rate && form.skills && form.availability;
    return false;
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-600/8 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-lg">🔧</div>
          <div>
            <h1 className="text-lg font-bold">Join the Network</h1>
            <p className="text-xs text-slate-500">Step {step + 1} of {steps.length} — {steps[step].title}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex gap-1 mb-6">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? "bg-indigo-500" : "bg-slate-800"}`} />
          ))}
        </div>

        {/* Step content */}
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
          className="mb-6">
          {steps[step].content}
        </motion.div>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)}
              className="flex-1 py-3.5 rounded-2xl glass border border-slate-700 text-sm font-semibold hover:border-slate-500 transition-all">
              Back
            </button>
          )}
          {step < steps.length - 1 ? (
            <button onClick={() => setStep(step + 1)} disabled={!isStepValid()}
              className="flex-1 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white text-sm font-bold transition-all">
              Continue
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={loading || !isStepValid()}
              className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 disabled:opacity-30 text-white text-sm font-bold transition-all glow-blue">
              {loading ? "Registering…" : "Join Network"}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
