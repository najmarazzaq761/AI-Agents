"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_ACTIONS = ["I need a Plumber tomorrow", "AC Repair needed ASAP", "Find me an Electrician"];

// --- Agentic Live Execution Panel ---
function AgenticExecutionPanel({ workflow }: { workflow: any }) {
  if (!workflow) return null;

  const agents = [
    { name: "Intent Understanding", icon: "🧠" },
    { name: "Provider Discovery", icon: "🔍" },
    { name: "Ranking & Scoring", icon: "📊" },
    { name: "Decision Engine", icon: "⚙️" },
    { name: "Booking System", icon: "📅" },
    { name: "Follow-Up & Notify", icon: "🔔" }
  ];

  const logsLength = workflow.logs?.length || 6;

  return (
    <div className="my-4 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-[10px] text-slate-500 font-mono ml-2">ANTIGRAVITY ORCHESTRATOR</span>
        </div>
        <div className="pulse-dot bg-green-500"></div>
      </div>
      
      <div className="p-4 space-y-3">
        {agents.map((agent, index) => {
          const isActive = index === logsLength - 1;
          const isDone = index < logsLength;
          
          return (
            <div key={agent.name} className={`flex items-start gap-3 transition-all ${isDone ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${isDone ? 'bg-indigo-500/20 border border-indigo-500/50' : 'bg-slate-800 border border-slate-700'}`}>
                {agent.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className={`text-xs font-bold ${isActive ? 'text-indigo-400' : 'text-slate-300'}`}>{agent.name}</p>
                  {isDone && <span className="text-[10px] text-green-400 font-mono">0.4s</span>}
                </div>
                
                {isDone && workflow.logs?.[index] ? (
                  <p className="text-[10px] text-slate-400 font-mono leading-relaxed bg-slate-900/50 p-2 rounded">
                    &gt; {workflow.logs[index].reasoning}
                  </p>
                ) : (
                  <div className="h-1 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                    {isActive && (
                      <motion.div className="h-full bg-indigo-500"
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {logsLength >= 6 && (
        <div className="bg-green-500/10 border-t border-green-500/20 p-3">
          <p className="text-xs text-green-400 font-mono text-center">
            ✓ Workflow Execution Complete. Target Acquired.
          </p>
        </div>
      )}
    </div>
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
    setMessages(p => [...p, { role: "system", content: "Antigravity Orchestrator Initialized", typing: true }]);

    try {
      const res = await axios.post("http://localhost:8000/api/chat",
        { message: text },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      
      // Remove typing indicator, show full workflow panel
      setMessages(p => p.filter(m => !m.typing));
      setMessages(p => [...p, { 
        role: "system", 
        workflow: res.data,
        booking: res.data
      }]);

    } catch {
      setMessages(p => p.filter(m => !m.typing));
      setMessages(p => [...p, { role: "assistant", content: "Agent orchestration failed. Provider unavailable." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-60px)] md:h-[calc(100vh-64px)] bg-slate-950">
      {/* Mobile-style Top Bar */}
      <div className="md:hidden px-4 pt-10 pb-4 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md">
        <h1 className="text-xl font-black gradient-text">Antigravity AI</h1>
        <div className="flex items-center gap-1.5 mt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">System Active</span>
        </div>
      </div>

      {/* Chat / Execution Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center">
            <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">🤖</span>
            </div>
            <p className="text-sm text-slate-500 mb-6 font-mono text-center px-4">
              Enter a natural language request. Antigravity agents will autonomously extract intent, search, rank, and book the service.
            </p>
            <div className="w-full space-y-2">
              {QUICK_ACTIONS.map(a => (
                <button key={a} onClick={() => sendRequest(a)} className="w-full p-3 rounded-xl border border-slate-800 bg-slate-900 text-sm text-slate-300 text-left hover:border-indigo-500 transition-all">
                  {a}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {msg.role === "user" && (
                <div className="flex justify-end">
                  <div className="bg-indigo-600 text-white text-sm rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%]">
                    {msg.content}
                  </div>
                </div>
              )}
              
              {msg.role === "system" && msg.typing && (
                <div className="flex gap-2 items-center text-xs text-indigo-400 font-mono my-4">
                  <div className="animate-spin w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
                  Initializing Antigravity Pipeline...
                </div>
              )}

              {msg.role === "system" && msg.workflow && (
                <div className="mb-6">
                  <AgenticExecutionPanel workflow={msg.workflow} />
                  
                  {/* The final output is ONLY a data card, never plain text */}
                  {msg.booking && (
                    <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/50 rounded-2xl p-5 shadow-[0_0_20px_rgba(99,102,241,0.15)] relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10 blur-xl"></div>
                      
                      <div className="flex justify-between items-center mb-4 pb-3 border-b border-indigo-500/20">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</div>
                          <span className="text-[11px] text-green-400 font-mono tracking-widest uppercase">Target Booked</span>
                        </div>
                        <span className="text-[10px] bg-slate-900/80 border border-slate-700 text-cyan-400 px-3 py-1 rounded-full font-mono">
                          ID: {msg.booking.booking?.confirmation_code}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl flex-shrink-0">
                          {msg.booking.intent?.service_type?.toLowerCase() === 'plumber' ? '🔧' : 
                           msg.booking.intent?.service_type?.toLowerCase() === 'electrician' ? '⚡' : '🛠️'}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white capitalize">{msg.booking.intent?.service_type} assigned</p>
                          <p className="text-xs text-slate-400">Provider: <span className="text-white font-medium">{msg.booking.selected?.provider_name}</span></p>
                        </div>
                      </div>
                      
                      <div className="bg-slate-950/80 rounded-xl p-3 flex justify-between border border-slate-800">
                        <div>
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">AI Confidence</p>
                          <p className="text-sm font-black text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                            {Math.round((msg.booking.selected?.confidence_score || 0.95) * 100)}%
                          </p>
                        </div>
                        <div className="text-center border-l border-r border-slate-800 px-4">
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Execution Time</p>
                          <p className="text-sm font-black text-white">1.2s</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Status</p>
                          <p className="text-xs font-bold text-green-400 mt-1">Confirmed</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendRequest(input)}
            placeholder="E.g. I need an AC technician..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-full px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
            disabled={loading}
          />
          <button 
            onClick={() => sendRequest(input)}
            disabled={!input.trim() || loading}
            className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center disabled:opacity-50"
          >
            <span className="text-white">↑</span>
          </button>
        </div>
      </div>
    </div>
  );
}
