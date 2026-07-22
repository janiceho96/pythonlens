"use client";

import React, { useRef, useEffect } from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import {
  Code,
  HelpCircle,
  Sparkles,
  AlertCircle,
  Lightbulb,
  ArrowRightLeft,
  CheckCircle2,
} from "lucide-react";

export function LineExplanationTab() {
  const { analysis, mode, selectedLine, selectedBlockId, setSelectedLine } =
    usePythonLensStore();
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (selectedBlockId && cardRefs.current[selectedBlockId]) {
      cardRefs.current[selectedBlockId]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedBlockId]);

  if (!analysis) return null;

  return (
    <div className="p-4 space-y-4 overflow-y-auto max-h-full">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-1 border-b border-slate-800">
        <span>Line-by-Line & Logical Block Breakdown</span>
        <span className="capitalize text-blue-400 font-medium">
          Mode: {mode}
        </span>
      </div>

      {analysis.blocks.map((block) => {
        const isSelected =
          selectedBlockId === block.id ||
          (selectedLine !== null &&
            selectedLine >= block.lineStart &&
            selectedLine <= block.lineEnd);

        const meaningText =
          block.plainMeaning[mode] || block.plainMeaning["beginner"];

        return (
          <div
            key={block.id}
            ref={(el) => {
              cardRefs.current[block.id] = el;
            }}
            onClick={() => setSelectedLine(block.lineStart)}
            className={`p-4 rounded-xl border transition-all cursor-pointer space-y-3 ${
              isSelected
                ? "bg-slate-900 border-blue-500 shadow-md shadow-blue-950/50 ring-1 ring-blue-500/50"
                : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            {/* Block Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono bg-blue-950/80 text-blue-400 border border-blue-800/40 px-2 py-0.5 rounded font-semibold">
                  Lines {block.lineStart === block.lineEnd ? block.lineStart : `${block.lineStart}-${block.lineEnd}`}
                </span>
                <h4 className="text-xs font-semibold text-slate-200">
                  {block.title}
                </h4>
              </div>

              <div className="flex gap-1">
                {block.concepts.map((c, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Code Snippet Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-blue-300 overflow-x-auto whitespace-pre">
              {block.code}
            </div>

            {/* Plain English Meaning */}
            <div className="bg-blue-950/20 border border-blue-900/30 rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="capitalize">{mode} Explanation</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-normal">
                {meaningText}
              </p>
            </div>

            {/* Why It Exists */}
            <div className="flex items-start gap-2 text-xs text-slate-400 bg-slate-950/50 p-2.5 rounded-lg border border-slate-850">
              <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-300 font-medium">Why this line exists: </strong>
                <span>{block.whyItExists}</span>
              </div>
            </div>

            {/* Syntax Breakdown */}
            {block.syntaxParts.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Syntax Anatomy
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {block.syntaxParts.map((sp, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950 border border-slate-800 p-2 rounded text-xs flex items-center gap-2"
                    >
                      <code className="text-amber-300 font-mono text-[11px] bg-slate-900 px-1.5 py-0.5 rounded shrink-0">
                        {sp.code}
                      </code>
                      <span className="text-slate-400 text-[11px] truncate">
                        {sp.meaning}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analogy & Common Mistake cards */}
            {(block.analogy || block.commonMistake) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                {block.analogy && (
                  <div className="bg-amber-950/20 border border-amber-800/30 rounded-lg p-2.5 text-xs text-amber-200/90 space-y-1">
                    <div className="flex items-center gap-1 font-semibold text-amber-400 text-[11px]">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>Mental Analogy</span>
                    </div>
                    <p className="text-[11px] text-amber-200/80">{block.analogy}</p>
                  </div>
                )}

                {block.commonMistake && (
                  <div className="bg-rose-950/20 border border-rose-800/30 rounded-lg p-2.5 text-xs text-rose-200/90 space-y-1">
                    <div className="flex items-center gap-1 font-semibold text-rose-400 text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Common Beginner Mistake</span>
                    </div>
                    <p className="text-[11px] text-rose-200/80">{block.commonMistake}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
