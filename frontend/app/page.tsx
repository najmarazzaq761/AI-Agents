"use client";

import { useState } from "react";
import ChatInterface from "../components/ChatInterface";
import AgentPanel from "../components/AgentPanel";

export default function Home() {
  const [workflowData, setWorkflowData] = useState<any>(null);

  return (
    <main className="min-h-screen p-8 bg-slate-900 text-white flex flex-col items-center">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Agentic Service Booking AI
        </h1>
        <p className="text-slate-400 mt-2 text-sm tracking-widest uppercase">
          Powered by Antigravity Agentic Orchestration
        </p>
      </header>

      <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-8">
        {/* Left Side: Chatbot */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <ChatInterface onWorkflowUpdate={setWorkflowData} />
        </div>

        {/* Right Side: Agentic Workflow Panel */}
        <div className="w-full lg:w-2/3 flex flex-col">
          <AgentPanel data={workflowData} />
        </div>
      </div>
    </main>
  );
}
