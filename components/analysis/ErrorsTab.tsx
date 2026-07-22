"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { ShieldAlert, Terminal, Search, Wrench, ShieldCheck } from "lucide-react";

export function ErrorsTab() {
  const { analysis } = usePythonLensStore();
  if (!analysis) return null;

  return (
    <div className="p-4 space-y-4 overflow-y-auto max-h-full">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-1 border-b border-slate-800">
        <span>Potential Errors & Debugging Guidance</span>
        <span className="text-rose-400 font-medium">
          {analysis.possibleErrors.length} Possible Errors Identified
        </span>
      </div>

      {analysis.possibleErrors.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 text-center text-slate-400 space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
          <p className="text-sm font-medium text-slate-200">No Obvious Failure Points Detected</p>
          <p className="text-xs">The script logic is simple and uses guarded expressions.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {analysis.possibleErrors.map((err) => (
            <div
              key={err.id}
              className="bg-slate-900/80 border border-rose-900/40 rounded-xl p-4 space-y-3"
            >
              {/* Error Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-rose-950 border border-rose-800/40 flex items-center justify-center text-rose-400">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    {err.title}
                  </h3>
                </div>
                <span className="text-xs font-mono bg-slate-950 text-rose-400 border border-rose-800/30 px-2 py-0.5 rounded">
                  Line {err.line}
                </span>
              </div>

              {/* Why It Happens */}
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                {err.whyItHappens}
              </p>

              {/* Example Error Message */}
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-rose-400" />
                  <span>Example Stack Trace / Error Output</span>
                </div>
                <pre className="font-mono text-xs text-rose-300 overflow-x-auto whitespace-pre">
                  {err.exampleMessage}
                </pre>
              </div>

              {/* How to Inspect & Fix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-blue-950/20 border border-blue-900/30 rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-blue-400">
                    <Search className="w-3.5 h-3.5" />
                    <span>How to Inspect</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{err.howToInspect}</p>
                </div>

                <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Possible Fix</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{err.possibleFix}</p>
                </div>
              </div>

              {/* Prevention Strategy */}
              <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <strong className="text-slate-300 font-medium">Prevention: </strong>
                  <span>{err.prevention}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
