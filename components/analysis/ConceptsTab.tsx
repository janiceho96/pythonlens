"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { Brain, Lightbulb, AlertOctagon, Code2, MapPin } from "lucide-react";

export function ConceptsTab() {
  const { analysis } = usePythonLensStore();
  if (!analysis) return null;

  return (
    <div className="p-4 space-y-4 overflow-y-auto max-h-full">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-1 border-b border-slate-800">
        <span>Programming Concepts Mastered in This Code</span>
        <span className="text-blue-400 font-medium">
          {analysis.concepts.length} Concept Cards
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {analysis.concepts.map((c) => (
          <div
            key={c.id}
            className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-950 border border-blue-800/40 flex items-center justify-center text-blue-400">
                  <Brain className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-slate-100">
                  {c.name}
                </h3>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-850">
                <MapPin className="w-3 h-3 text-blue-400" />
                <span>{c.whereInCode}</span>
              </div>
            </div>

            {/* Definition */}
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {c.definition}
            </p>

            {/* Mental Model & Syntax */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-amber-950/20 border border-amber-800/30 rounded-lg p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Mental Model</span>
                </div>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  {c.mentalModel}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Syntax Pattern</span>
                </div>
                <code className="text-xs font-mono text-blue-300 block">
                  {c.syntaxPattern}
                </code>
              </div>
            </div>

            {/* Code Example */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">
                Generic Example:
              </span>
              <pre className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
                {c.example}
              </pre>
            </div>

            {/* Misconception */}
            <div className="bg-rose-950/20 border border-rose-800/30 rounded-lg p-2.5 flex items-start gap-2 text-xs text-rose-200/90">
              <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-300 font-semibold">Common Misconception: </strong>
                <span>{c.misconception}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
