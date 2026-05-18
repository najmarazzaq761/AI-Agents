"use client";

import { useEffect, useState } from "react";
import { ReactFlow, Background, Controls, Node, Edge, MarkerType } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const agents = [
  { id: "1", label: "User Request", type: "input" },
  { id: "2", label: "Intent Agent", type: "default" },
  { id: "3", label: "Discovery Agent", type: "default" },
  { id: "4", label: "Ranking Agent", type: "default" },
  { id: "5", label: "Decision Agent", type: "default" },
  { id: "6", label: "Booking Agent", type: "default" },
  { id: "7", label: "Follow-Up Agent", type: "output" },
];

export default function WorkflowVisualization({ workflowData }: { workflowData: any }) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    // Generate Nodes
    const initialNodes = agents.map((agent, index) => {
      // Determine if active based on workflowData logs length
      const logsCount = workflowData?.logs?.length || 0;
      const isActive = logsCount >= index;
      const isCurrent = logsCount === index - 1;

      let bgColor = "#1e293b"; // default slate-800
      let borderColor = "#334155"; // slate-700
      
      if (isActive) {
        bgColor = "#312e81"; // indigo-900
        borderColor = "#6366f1"; // indigo-500
      }
      if (isCurrent) {
        bgColor = "#064e3b"; // emerald-900
        borderColor = "#10b981"; // emerald-500
      }

      return {
        id: agent.id,
        type: agent.type,
        position: { x: 50 + index * 180, y: 50 + (index % 2 === 0 ? 0 : 80) },
        data: { label: agent.label },
        style: {
          background: bgColor,
          color: "#fff",
          border: `2px solid ${borderColor}`,
          borderRadius: "8px",
          padding: "10px",
          width: 140,
          boxShadow: isCurrent ? "0 0 15px rgba(16, 185, 129, 0.5)" : "none",
          transition: "all 0.5s ease",
        },
      };
    });

    // Generate Edges
    const initialEdges = agents.slice(0, -1).map((agent, index) => {
      const logsCount = workflowData?.logs?.length || 0;
      const isAnimated = logsCount > index;

      return {
        id: `e${agent.id}-${agents[index + 1].id}`,
        source: agent.id,
        target: agents[index + 1].id,
        animated: isAnimated,
        style: { stroke: isAnimated ? "#22d3ee" : "#475569", strokeWidth: 2 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isAnimated ? "#22d3ee" : "#475569",
        },
      };
    });

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [workflowData]);

  return (
    <div className="glass rounded-2xl h-[300px] w-full overflow-hidden border-animated mt-8 relative">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-700">
        <div className="pulse-dot"></div>
        <span className="text-xs font-semibold tracking-wider uppercase text-slate-300">
          Antigravity Orchestration Pipeline
        </span>
      </div>
      <ReactFlow nodes={nodes} edges={edges} fitView attributionPosition="bottom-right">
        <Background color="#334155" gap={16} />
        <Controls className="bg-slate-800 border-slate-700 fill-white" />
      </ReactFlow>
    </div>
  );
}
