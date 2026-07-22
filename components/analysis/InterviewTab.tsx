"use client";

import React from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { GraduationCap, Briefcase, CheckCircle2, MessageSquare, Award } from "lucide-react";

export function InterviewTab() {
  const { analysis } = usePythonLensStore();
  if (!analysis) return null;

  const ie = analysis.interviewExplanation;

  return (
    <div className="p-4 space-y-5 overflow-y-auto max-h-full">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 pb-1 border-b border-slate-800">
        <span>How to Describe This Code in an Interview</span>
        <span className="text-blue-400 font-medium flex items-center gap-1">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Interview Assistant</span>
        </span>
      </div>

      {/* 30-second Elevator Pitch */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
          <span className="bg-blue-950 border border-blue-800/40 px-2 py-0.5 rounded text-[11px]">
            30-Second Elevator Pitch
          </span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed font-medium bg-slate-950 p-3 rounded-lg border border-slate-850">
          "{ie.thirtySecondPitch}"
        </p>
      </div>

      {/* 90-second Technical Pitch */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
          <span className="bg-emerald-950 border border-emerald-800/40 px-2 py-0.5 rounded text-[11px]">
            90-Second Technical Deep Dive
          </span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-850">
          "{ie.ninetySecondPitch}"
        </p>
      </div>

      {/* Business Value */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
        <h4 className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
          <Briefcase className="w-4 h-4" />
          <span>Business Impact & Value</span>
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">{ie.businessValue}</p>
      </div>

      {/* Key Architectural Decisions */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Key Engineering Decisions
        </h4>
        <div className="space-y-2">
          {ie.keyDecisions.map((dec, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>{dec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Q&A Cards */}
      {ie.questionsAndAnswers.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Likely Interviewer Questions & Answers
          </h4>
          <div className="space-y-3">
            {ie.questionsAndAnswers.map((qa, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2 text-xs"
              >
                <div className="flex items-start gap-2 text-amber-300 font-semibold">
                  <MessageSquare className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Q: {qa.question}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-slate-300 leading-relaxed">
                  <strong className="text-emerald-400 font-medium">A: </strong>
                  <span>{qa.answer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Demonstrated */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-purple-400" />
          <span>Skills Demonstrated</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {ie.skillsDemonstrated.map((skill, idx) => (
            <span
              key={idx}
              className="text-xs bg-purple-950/60 text-purple-300 border border-purple-800/40 px-3 py-1 rounded-full font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
