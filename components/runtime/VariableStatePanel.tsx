"use client";

import React, { useState } from "react";
import { useVariableState } from "@/hooks/useVariableState";
import { Variable, ArrowRight, History } from "lucide-react";

export function VariableStatePanel() {
  const { currentVariables, activeStep } = useVariableState();
  const [selectedVarHistory, setSelectedVarHistory] = useState<string | null>(null);

  const formatValue = (val: unknown): string => {
    if (val === undefined) return "undefined";
    if (val === null) return "None";
    if (typeof val === "object") {
      try {
        return JSON.stringify(val);
      } catch {
        return String(val);
      }
    }
    return String(val);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {/* Current Step Description Card */}
      {activeStep && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400 font-medium">
            <span>Step {activeStep.stepNumber} Action:</span>
            <span className="text-blue-400 font-mono">
              Lines {activeStep.lineStart}-{activeStep.lineEnd}
            </span>
          </div>
          <p className="text-slate-200 font-medium">{activeStep.description}</p>
        </div>
      )}

      {/* Variables Table */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Variable className="w-3.5 h-3.5 text-blue-400" />
            <span>Active Variable Memory State</span>
          </span>
          <span>{currentVariables.length} Variables</span>
        </div>

        {currentVariables.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-lg p-6 text-center text-xs text-slate-500">
            No active variables declared at this execution step.
          </div>
        ) : (
          <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 border-b border-slate-800 font-medium">
                <tr>
                  <th className="py-2 px-3">Variable Name</th>
                  <th className="py-2 px-3">Type</th>
                  <th className="py-2 px-3">Current Value</th>
                  <th className="py-2 px-3">Previous Value</th>
                  <th className="py-2 px-3 text-right">Last Line</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {currentVariables.map((v) => (
                  <tr
                    key={v.name}
                    className={`transition-colors ${
                      v.hasChangedInStep
                        ? "bg-blue-950/40 text-blue-200"
                        : "hover:bg-slate-900/50 text-slate-300"
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono font-semibold text-blue-400 flex items-center gap-1.5">
                      <span>{v.name}</span>
                      {v.hasChangedInStep && (
                        <span className="text-[10px] bg-blue-500/20 border border-blue-500/30 text-blue-300 px-1.5 py-0.2 rounded">
                          MODIFIED
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400">
                      {v.valueType}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300 max-w-xs truncate">
                      {formatValue(v.currentValue)}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-500 max-w-xs truncate">
                      {formatValue(v.previousValue)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-slate-400">
                      Step {v.lastModifiedStep}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
