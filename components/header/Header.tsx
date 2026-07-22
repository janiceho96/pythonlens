"use client";

import React, { useRef } from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { useCodeAnalysis } from "@/hooks/useCodeAnalysis";
import { SAMPLES } from "@/lib/samples";
import { ExplanationMode } from "@/lib/schema/analysis";
import {
  Code2,
  Play,
  RotateCcw,
  Sparkles,
  BookOpen,
  Briefcase,
  Terminal,
  Bug,
  GraduationCap,
  Upload,
} from "lucide-react";

const MODE_CONFIGS: { mode: ExplanationMode; label: string; icon: React.ReactNode }[] = [
  { mode: "beginner", label: "Beginner", icon: <BookOpen className="w-3.5 h-3.5" /> },
  { mode: "practical", label: "Practical", icon: <Code2 className="w-3.5 h-3.5" /> },
  { mode: "technical", label: "Technical", icon: <Terminal className="w-3.5 h-3.5" /> },
  { mode: "business", label: "Business", icon: <Briefcase className="w-3.5 h-3.5" /> },
  { mode: "debug", label: "Debug", icon: <Bug className="w-3.5 h-3.5" /> },
  { mode: "interview", label: "Interview", icon: <GraduationCap className="w-3.5 h-3.5" /> },
];

export function Header() {
  const { mode, sampleId, setCode, setMode, loadSample, resetExecution, isLoading } =
    usePythonLensStore();
  const { handleAnalyze } = useCodeAnalysis();
  const headerFileInputRef = useRef<HTMLInputElement>(null);

  const handleHeaderFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content !== undefined) {
        setCode(content);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950 px-4 flex items-center justify-between gap-4 sticky top-0 z-50">
      <input
        type="file"
        ref={headerFileInputRef}
        onChange={handleHeaderFileUpload}
        accept=".py,.txt"
        className="hidden"
      />

      {/* Brand & Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-sm text-slate-100 tracking-wide">
              PythonLens
            </h1>
            <span className="text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded">
              Python 3.11
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Interactive Code & Runtime Visualizer</p>
        </div>
      </div>

      {/* Controls: Mode Selector & Sample Selector */}
      <div className="flex items-center gap-3">
        {/* Sample selector & Upload button */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Sample:</span>
          <select
            value={sampleId}
            onChange={(e) => loadSample(e.target.value)}
            className="bg-slate-900 text-xs text-slate-200 border border-slate-700/80 rounded-md px-2.5 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="" disabled>
              -- Custom Code --
            </option>
            {SAMPLES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => headerFileInputRef.current?.click()}
            className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 rounded-md font-medium transition"
            title="Upload .py file from your PC"
          >
            <Upload className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Upload Code</span>
          </button>
        </div>

        {/* Mode Selector Segmented Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-lg">
          {MODE_CONFIGS.map((item) => (
            <button
              key={item.mode}
              onClick={() => setMode(item.mode)}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
                mode === item.mode
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={resetExecution}
          className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1.5 rounded-md font-medium transition"
          title="Reset Execution Stepper"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          <span>Reset</span>
        </button>

        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="flex items-center gap-1.5 text-xs text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-3 py-1.5 rounded-md font-semibold transition shadow-sm shadow-blue-600/20"
        >
          {isLoading ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          <span>{isLoading ? "Analyzing..." : "Explain Code"}</span>
        </button>
      </div>
    </header>
  );
}
