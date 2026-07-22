"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { ArrowRight, Box, Layers, Terminal, ShieldAlert, BookOpen, AlertTriangle } from "lucide-react";

export function OverviewTab() {
  const { analysis } = usePythonLensStore();
  if (!analysis) return null;

  const { summary } = analysis;

  return (
    <div className="p-5 space-y-6 text-slate-200 overflow-y-auto max-h-full">
      {/* Program Purpose Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <span>Program Purpose</span>
          </h3>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded capitalize ${
              summary.difficulty === "beginner"
                ? "bg-emerald-950 text-emerald-400 border border-emerald-800/40"
                : summary.difficulty === "intermediate"
                ? "bg-amber-950 text-amber-400 border border-amber-800/40"
                : "bg-rose-950 text-rose-400 border border-rose-800/40"
            }`}
          >
            {summary.difficulty}
          </span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed font-medium">
          {summary.purpose}
        </p>
      </div>

      {/* Input -> Processing -> Output Strip */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Data Flow Summary (Input → Process → Output)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Inputs */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-blue-400">
              <Box className="w-3.5 h-3.5" />
              <span>Inputs</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-1">
              {summary.inputs.length > 0 ? (
                summary.inputs.map((inp, idx) => (
                  <li key={idx} className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>{inp}</span>
                  </li>
                ))
              ) : (
                <li className="text-slate-500 italic">None</li>
              )}
            </ul>
          </div>

          {/* Processing Stages */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-amber-400">
              <Layers className="w-3.5 h-3.5" />
              <span>Processing Stages</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-1">
              {summary.processingStages.map((stg, idx) => (
                <li key={idx} className="flex items-center gap-1">
                  <span className="text-slate-500 font-mono text-[10px]">{idx + 1}.</span>
                  <span>{stg}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outputs */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <Terminal className="w-3.5 h-3.5" />
              <span>Outputs</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-1">
              {summary.outputs.map((out, idx) => (
                <li key={idx} className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Libraries & Dependencies */}
      {summary.libraries.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Libraries & Dependencies
          </h4>
          <div className="flex flex-wrap gap-2">
            {summary.libraries.map((lib, idx) => (
              <span
                key={idx}
                className="text-xs font-mono bg-slate-800 text-blue-300 border border-slate-700 px-2.5 py-1 rounded-md"
              >
                import {lib}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Assumptions & Failure Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {summary.assumptions.length > 0 && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Assumptions & Constraints</span>
            </h4>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              {summary.assumptions.map((asm, idx) => (
                <li key={idx}>{asm}</li>
              ))}
            </ul>
          </div>
        )}

        {analysis.possibleErrors.length > 0 && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Potential Runtime Failures</span>
            </h4>
            <ul className="text-xs text-slate-400 space-y-1.5">
              {analysis.possibleErrors.map((err) => (
                <li key={err.id} className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>
                    <strong className="text-slate-200 font-medium">{err.title}</strong> (Line {err.line})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
