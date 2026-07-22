"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { Terminal } from "lucide-react";

export function ExecutionOutput() {
  const { analysis, currentStepIndex } = usePythonLensStore();

  if (!analysis) return null;

  // Aggregate outputs up to currentStepIndex
  const outputs: string[] = [];
  for (let i = 0; i <= currentStepIndex; i++) {
    const step = analysis.executionTrace[i];
    if (step && step.output) {
      outputs.push(step.output);
    }
  }

  return (
    <div className="bg-slate-950 border-t border-slate-800 p-3 font-mono text-xs text-slate-300 space-y-2">
      <div className="flex items-center justify-between text-slate-400 text-[11px]">
        <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Console Standard Output (stdout)</span>
        </div>
        <span className="text-slate-500">Step {currentStepIndex + 1} Output Stream</span>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3 min-h-[80px] max-h-[140px] overflow-y-auto font-mono text-emerald-400 text-xs whitespace-pre">
        {outputs.length > 0 ? (
          outputs.join("")
        ) : (
          <span className="text-slate-600 italic">No output emitted yet at this step...</span>
        )}
      </div>
    </div>
  );
}
