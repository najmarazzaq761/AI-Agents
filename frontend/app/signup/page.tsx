"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import Link from "next/link";
import axios from "axios";
import { motion } from "framer-motion";

const fields = [
  { name: "fullName", label: "Full Name", type: "text", placeholder: "John Doe" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
  { name: "phone", label: "Phone", type: "text", placeholder: "+92 300 1234567" },
  { name: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
];

export default function Signup() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/auth/signup", form);
      setUser(res.data.user, res.data.access_token);
      router.replace("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-sm relative z-10">

        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-black mb-4 glow-purple">AG</div>
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-slate-500 text-sm mt-1">Join the AI marketplace</p>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {fields.map((f) => (
            <div key={f.name} className="glass rounded-2xl px-4 py-3 border border-slate-700 focus-within:border-purple-500 transition-all">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{f.label}</p>
              <input type={f.type} required placeholder={f.placeholder} minLength={f.name === "password" ? 6 : undefined}
                value={form[f.name as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-600" />
            </div>
          ))}

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm disabled:opacity-50 hover:opacity-90 transition-all mt-2 glow-purple">
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Have an account?{" "}
          <Link href="/login" className="text-purple-400 font-semibold hover:text-purple-300">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
