"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { ControlFlowGraph } from "./ControlFlowGraph";
import { DataFlowGraph } from "./DataFlowGraph";
import { GitFork, ArrowRightLeft, ShieldCheck } from "lucide-react";

export function DiagramWorkspace() {
  const { diagramView, setDiagramView } = usePythonLensStore();

  return (
    <div className="flex flex-col h-full bg-slate-950 overflow-hidden">
      {/* View Switcher Header */}
      <div className="h-10 border-b border-slate-800 bg-slate-900/90 px-3 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-medium">Visual Workflow Diagram:</span>
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-md p-0.5">
            <button
              onClick={() => setDiagramView("control")}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                diagramView === "control"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Control Flow Graph
            </button>
            <button
              onClick={() => setDiagramView("data")}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                diagramView === "data"
                  ? "bg-emerald-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Data Transformation Graph
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500" /> Active Executing
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Branch Decision
          </span>
        </div>
      </div>

      {/* Graph Canvas Workspace */}
      <div className="flex-1 w-full relative">
        {diagramView === "control" ? <ControlFlowGraph /> : <DataFlowGraph />}
      </div>
    </div>
  );
}
