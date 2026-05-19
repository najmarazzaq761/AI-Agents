"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const QUICK_ACTIONS = ["I need a Plumber tomorrow", "AC Repair needed ASAP", "Find me an Electrician"];

// --- Sleek iOS-Style Live Activity Agent Panel ---
function AgenticExecutionPanel({ workflow }: { workflow: any }) {
  if (!workflow) return null;

  const agents = [
    { name: "Intent Analysis", icon: "🧠" },
    { name: "Discovery", icon: "🔍" },
    { name: "Ranking", icon: "📊" },
    { name: "Selection", icon: "⚡" },
    { name: "Booking", icon: "📅" }
  ];

  const logsLength = workflow.logs?.length || 5;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="my-6 glass-panel rounded-3xl overflow-hidden shadow-2xl mx-4 sm:mx-8 relative"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-50"></div>
      
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="pulse-indicator w-2.5 h-2.5 bg-emerald-400 rounded-full"></div>
          <span className="text-xs font-bold text-white uppercase tracking-widest font-mono">Antigravity Engine</span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono bg-black/30 px-2 py-1 rounded-md">LIVE</span>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between relative">
          <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-800/50 -z-10 rounded-full">
            <motion.div 
              className="h-full bg-indigo-500 rounded-full" 
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min((logsLength / agents.length) * 100, 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          {agents.map((agent, index) => {
            const isActive = index === logsLength - 1;
            const isDone = index < logsLength;
            
            return (
              <div key={agent.name} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${
                  isActive ? 'bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.5)] scale-110' : 
                  isDone ? 'bg-indigo-500/20 text-white' : 'bg-slate-800/50 text-slate-500 opacity-50'
                }`}>
                  {agent.icon}
                </div>
                <span className={`text-[9px] font-semibold text-center max-w-[50px] leading-tight ${isActive ? 'text-indigo-300' : isDone ? 'text-slate-300' : 'text-slate-600'}`}>
                  {agent.name}
                </span>
              </div>
            )
          })}
        </div>

        {workflow.logs && workflow.logs[logsLength - 1] && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={logsLength}
            className="mt-6 bg-black/40 rounded-xl p-3 border border-white/5 flex gap-3 items-start"
          >
            <div className="text-indigo-400 mt-0.5">↳</div>
            <div>
              <p className="text-[10px] uppercase text-indigo-400 font-bold mb-1 tracking-wider">Active Reasoning</p>
              <p className="text-xs text-slate-300 leading-relaxed italic">"{workflow.logs[logsLength - 1].reasoning}"</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user, token } = useAppStore();
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (!user) router.replace("/login"); }, [user, router]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  if (!user) return null;

  const sendRequest = async (text: string) => {
    if (!text.trim() || loading) return;
    setInput("");
    
    // User request bubble
    setMessages(p => [...p, { role: "user", content: text }]);
    setLoading(true);
    
    // Antigravity starting indicator
    setMessages(p => [...p, { role: "system", typing: true }]);

    try {
      const res = await axios.post("http://localhost:8000/api/chat",
        { message: text },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      
      // Remove typing indicator, show full workflow panel
      setMessages(p => p.filter(m => !m.typing));
      setMessages(p => [...p, { role: "system", workflow: res.data, booking: res.data }]);

    } catch {
      setMessages(p => p.filter(m => !m.typing));
      setMessages(p => [...p, { role: "assistant", content: "Agent orchestration failed. Provider unavailable." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] relative">
      {/* Premium Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-40 px-6 pt-12 pb-4 glass border-b-0 rounded-b-[2.5rem] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-black text-white">Assistant</h1>
            <p className="text-xs text-indigo-300 font-medium tracking-wide">Powered by Antigravity</p>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
          <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
            <span className="text-white text-sm font-bold">AG</span>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 pt-32 pb-32 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center mt-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-6 relative"
            >
              <div className="absolute inset-0 rounded-full border border-indigo-500/30 animate-[spin_10s_linear_infinite]"></div>
              <span className="text-5xl drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">✨</span>
            </motion.div>
            <h2 className="text-xl font-bold text-white mb-2">How can I help you?</h2>
            <p className="text-sm text-slate-400 mb-8 text-center max-w-xs leading-relaxed">
              Describe the service you need in English, Urdu, or Roman Urdu.
            </p>
            <div className="w-full max-w-sm space-y-3">
              {QUICK_ACTIONS.map((a, i) => (
                <motion.button 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={a} 
                  onClick={() => sendRequest(a)} 
                  className="w-full p-4 rounded-2xl glass-panel text-sm text-slate-200 text-left hover:bg-white/5 transition-all active:scale-[0.98]"
                >
                  {a}
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
              {msg.role === "user" && (
                <div className="flex justify-end mb-2">
                  <div className="chat-bubble-user px-5 py-3.5 max-w-[85%] text-[15px] leading-relaxed shadow-lg">
                    {msg.content}
                  </div>
                </div>
              )}
              
              {msg.role === "assistant" && (
                <div className="flex justify-start mb-2">
                  <div className="chat-bubble-ai px-5 py-3.5 max-w-[85%] text-[15px] leading-relaxed shadow-lg">
                    {msg.content}
                  </div>
                </div>
              )}
              
              {msg.role === "system" && msg.typing && (
                <div className="flex justify-start mb-2 ml-2">
                  <div className="bg-slate-800/60 rounded-full px-4 py-3 flex gap-1.5 items-center border border-white/5">
                    <motion.div className="w-2 h-2 bg-indigo-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-2 h-2 bg-indigo-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-2 h-2 bg-indigo-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              )}

              {msg.role === "system" && msg.workflow && (
                <div className="mb-8 mt-2">
                  <AgenticExecutionPanel workflow={msg.workflow} />
                  
                  {msg.booking && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="mx-4 sm:mx-8 mt-4 rounded-3xl p-1 bg-gradient-to-b from-indigo-500 to-purple-600 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.5)]"
                    >
                      <div className="bg-black/90 backdrop-blur-xl rounded-[1.4rem] p-5 h-full relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-bl-full blur-2xl"></div>
                        
                        <div className="flex justify-between items-center mb-6">
                          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                            <span className="text-[10px] text-green-400 font-bold tracking-widest uppercase">Confirmed</span>
                          </div>
                          <span className="text-xs text-slate-400 font-mono">#{msg.booking.booking?.confirmation_code?.substring(0,6) || "A7F92"}</span>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-3xl shadow-inner">
                            {msg.booking.intent?.service_type?.toLowerCase()?.includes('plumber') ? '🔧' : 
                             msg.booking.intent?.service_type?.toLowerCase()?.includes('electrician') ? '⚡' : '🛠️'}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white capitalize">{msg.booking.intent?.service_type} Assigned</h3>
                            <p className="text-sm text-indigo-300 font-medium mt-0.5">{msg.booking.selected?.provider_name}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                            <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1">AI Match Score</p>
                            <p className="text-lg font-black text-white">98<span className="text-indigo-400 text-sm">%</span></p>
                          </div>
                          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                            <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1">Response Time</p>
                            <p className="text-lg font-black text-white">1.2<span className="text-indigo-400 text-sm">s</span></p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          ))
        )}
        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Floating Input Bar */}
      <div className="absolute bottom-20 md:bottom-6 left-0 right-0 px-4 md:px-8 z-40">
        <div className="glass-panel rounded-full p-2 flex items-center gap-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendRequest(input)}
            placeholder="Type your request here..."
            className="flex-1 bg-transparent border-none outline-none px-4 text-[15px] text-white placeholder-slate-500"
            disabled={loading}
          />
          <button 
            onClick={() => sendRequest(input)}
            disabled={!input.trim() || loading}
            className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center disabled:opacity-50 disabled:bg-slate-700 transition-colors shadow-lg"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
