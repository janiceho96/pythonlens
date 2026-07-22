"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { Sparkles, ArrowRight, Shield, Zap, Eye, CheckCircle } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  correctness: "bg-rose-950 text-rose-400 border-rose-800/40",
  readability: "bg-blue-950 text-blue-400 border-blue-800/40",
  performance: "bg-amber-950 text-amber-400 border-amber-800/40",
  maintainability: "bg-purple-950 text-purple-400 border-purple-800/40",
  robustness: "bg-emerald-950 text-emerald-400 border-emerald-800/40",
  security: "bg-red-950 text-red-400 border-red-800/40",
};

export function ImprovementsTab() {
  const { analysis } = usePythonLensStore();
  if (!analysis) return null;

  return (
    <div className="p-4 space-y-4 overflow-y-auto max-h-full">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-1 border-b border-slate-800">
        <span>Code Quality & Architectural Recommendations</span>
        <span className="text-blue-400 font-medium">
          {analysis.improvements.length} Suggestions
        </span>
      </div>

      {analysis.improvements.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 text-center text-slate-400 space-y-2">
          <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
          <p className="text-sm font-medium text-slate-200">Code Follows Best Practices</p>
          <p className="text-xs">No critical refactoring suggestions for this snippet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {analysis.improvements.map((imp) => (
            <div
              key={imp.id}
              className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded capitalize border ${
                    CATEGORY_COLORS[imp.category] || "bg-slate-800 text-slate-300"
                  }`}
                >
                  {imp.category}
                </span>

                <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recommended Upgrade</span>
                </div>
              </div>

              {/* Current Approach vs Problem */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
                  <span className="text-slate-400 font-medium">Current Approach:</span>
                  <p className="text-slate-300">{imp.currentApproach}</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
                  <span className="text-rose-400 font-medium">Problem / Limitation:</span>
                  <p className="text-slate-300">{imp.problem}</p>
                </div>
              </div>

              {/* Suggested Change */}
              <div className="bg-blue-950/20 border border-blue-900/30 rounded-lg p-3 space-y-1.5 text-xs">
                <span className="font-semibold text-blue-400 flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>Suggested Refactoring</span>
                </span>
                <code className="text-xs font-mono text-blue-300 block bg-slate-950 p-2 rounded border border-slate-850 overflow-x-auto">
                  {imp.suggestedChange}
                </code>
              </div>

              {/* Why It Helps & Tradeoff */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-lg p-2.5">
                  <strong className="text-emerald-400 font-semibold">Why it helps: </strong>
                  <span className="text-slate-300">{imp.whyItHelps}</span>
                </div>

                <div className="bg-amber-950/20 border border-amber-900/30 rounded-lg p-2.5">
                  <strong className="text-amber-400 font-semibold">Trade-off: </strong>
                  <span className="text-slate-300">{imp.tradeOff}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
