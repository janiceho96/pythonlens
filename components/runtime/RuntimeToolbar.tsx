"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { useExecutionController } from "@/hooks/useExecutionController";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Gauge,
  Activity,
} from "lucide-react";

export function RuntimeToolbar() {
  useExecutionController(); // Handles auto-play interval tick

  const {
    analysis,
    currentStepIndex,
    isPlaying,
    playbackSpeed,
    nextStep,
    prevStep,
    jumpToStep,
    setIsPlaying,
    setPlaybackSpeed,
    resetExecution,
  } = usePythonLensStore();

  if (!analysis || !analysis.executionTrace.length) {
    return null;
  }

  const totalSteps = analysis.executionTrace.length;
  const currentStep = analysis.executionTrace[currentStepIndex];

  return (
    <div className="bg-slate-900 border-b border-slate-800 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
      {/* Control Buttons */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={resetExecution}
          className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition"
          title="Reset to Step 1"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={prevStep}
          disabled={currentStepIndex === 0}
          className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded transition"
          title="Step Backward"
        >
          <SkipBack className="w-4 h-4" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-1.5 text-white rounded transition shadow-sm ${
            isPlaying
              ? "bg-amber-600 hover:bg-amber-500"
              : "bg-blue-600 hover:bg-blue-500"
          }`}
          title={isPlaying ? "Pause Stepper" : "Play Stepper"}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
        </button>

        <button
          onClick={nextStep}
          disabled={currentStepIndex === totalSteps - 1}
          className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded transition"
          title="Step Forward"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Step Counter Slider */}
      <div className="flex-1 max-w-md flex items-center gap-3">
        <span className="text-slate-400 font-mono text-[11px] whitespace-nowrap">
          Step <strong className="text-blue-400">{currentStepIndex + 1}</strong> / {totalSteps}
        </span>
        <input
          type="range"
          min={0}
          max={totalSteps - 1}
          value={currentStepIndex}
          onChange={(e) => jumpToStep(Number(e.target.value))}
          className="flex-1 h-1.5 bg-slate-800 accent-blue-500 rounded cursor-pointer"
        />
      </div>

      {/* Active Line Status & Speed */}
      <div className="flex items-center gap-3">
        {currentStep && (
          <div className="flex items-center gap-1 text-[11px] bg-slate-950 border border-slate-800 text-emerald-400 px-2.5 py-1 rounded">
            <Activity className="w-3 h-3 animate-pulse text-emerald-400" />
            <span>Line {currentStep.lineStart}</span>
          </div>
        )}

        <div className="flex items-center gap-1 text-slate-400">
          <Gauge className="w-3.5 h-3.5" />
          <select
            value={playbackSpeed}
            onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
            className="bg-slate-950 text-slate-300 text-xs border border-slate-800 rounded px-1.5 py-0.5"
          >
            <option value={1500}>0.5x</option>
            <option value={1000}>1.0x</option>
            <option value={500}>2.0x</option>
          </select>
        </div>
      </div>
    </div>
  );
}
