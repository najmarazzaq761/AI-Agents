"use client";

import { motion } from "framer-motion";

export default function AgentPanel({ data }: { data: any }) {
  if (!data) {
    return (
      <div className="glass rounded-2xl p-8 h-[600px] flex items-center justify-center text-slate-400 text-center flex-col">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <p>Awaiting service request...</p>
        <p className="text-xs mt-2">The Antigravity Orchestrator is standing by.</p>
      </div>
    );
  }

  const logs = data.logs || [];

  return (
    <div className="glass rounded-2xl h-[600px] overflow-hidden flex flex-col relative">
      <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Live Agent Execution Traces
        </h2>
        <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full border border-blue-500/30">
          Antigravity Engine Active
        </span>
      </div>

      <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
        {logs.map((log: any, index: number) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            key={index} 
            className="border-l-2 border-slate-600 pl-4 relative"
          >
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm font-bold text-blue-400 uppercase tracking-wider">{log.agent}</span>
              <span className="text-xs text-slate-500">Step {index + 1}</span>
            </div>
            <h3 className="text-lg font-medium mb-2">{log.task}</h3>
            <div className="bg-slate-900/50 rounded-lg p-3 text-sm text-slate-300 border border-slate-700/50">
              <p><span className="text-purple-400 font-semibold">Reasoning:</span> {log.reasoning}</p>
              <div className="mt-2 text-xs font-mono text-green-400 bg-black/30 p-2 rounded overflow-x-auto">
                {log.output}
              </div>
            </div>
          </motion.div>
        ))}
        
        {data.selected && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: logs.length * 0.2 }}
            className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/30 shadow-lg"
          >
            <h3 className="text-lg font-bold text-white mb-2">Final Booking Summary</h3>
            <ul className="text-sm space-y-1 text-slate-200">
              <li><span className="text-slate-400">Service:</span> {data.intent?.service_type}</li>
              <li><span className="text-slate-400">Location:</span> {data.intent?.location}</li>
              <li><span className="text-slate-400">Time:</span> {data.intent?.time_date}</li>
              <li className="mt-2 pt-2 border-t border-slate-700/50"><span className="text-blue-300 font-semibold">Selected Provider:</span> {data.selected?.selected_provider}</li>
              <li><span className="text-slate-400">Explanation:</span> {data.selected?.explanation}</li>
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}
