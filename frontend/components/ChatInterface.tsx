"use client";

import { useState } from "react";
import axios from "axios";

export default function ChatInterface({ onWorkflowUpdate }: { onWorkflowUpdate: (data: any) => void }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: "Hello! I am your AI service booking assistant. How can I help you today? (You can type in English, Urdu, or Roman Urdu)" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      // Connect to FastAPI backend
      const res = await axios.post("http://localhost:8000/api/chat", { message: userMsg });
      
      const workflow = res.data;
      onWorkflowUpdate(workflow);

      const botReply = `Booking completed successfully!\nProvider: ${workflow.selected.selected_provider}\nStatus: ${workflow.booking.message}`;
      
      setMessages((prev) => [...prev, { role: "assistant", content: botReply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, there was an error processing your request." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-2xl flex flex-col h-[600px] overflow-hidden">
      <div className="p-4 border-b border-slate-700 bg-slate-800/50">
        <h2 className="text-xl font-semibold">AI Assistant</h2>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
        {messages.map((msg, i) => (
          <div key={i} className={`p-3 rounded-lg max-w-[80%] ${msg.role === 'user' ? 'bg-blue-600 self-end text-white' : 'bg-slate-700 self-start text-slate-200'}`}>
            <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
          </div>
        ))}
        {loading && (
          <div className="self-start text-slate-400 text-sm animate-pulse">
            Antigravity Agents are thinking...
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-800/50 flex gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="e.g. mujhe kal subha 10 baje plumber chahiye DHA phase 5"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button 
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
