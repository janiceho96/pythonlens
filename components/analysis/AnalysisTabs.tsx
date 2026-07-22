"use client";

import React from "react";
import { usePythonLensStore, AnalysisTab } from "@/lib/store/usePythonLensStore";
import { OverviewTab } from "./OverviewTab";
import { LineExplanationTab } from "./LineExplanationTab";
import { ConceptsTab } from "./ConceptsTab";
import { ErrorsTab } from "./ErrorsTab";
import { ImprovementsTab } from "./ImprovementsTab";
import { InterviewTab } from "./InterviewTab";
import { DiagramWorkspace } from "../diagrams/DiagramWorkspace";
import { RuntimeWorkspace } from "../runtime/RuntimeWorkspace";
import {
  FileText,
  ListTree,
  GitFork,
  PlayCircle,
  Brain,
  ShieldAlert,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const TABS: { id: AnalysisTab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <FileText className="w-3.5 h-3.5" /> },
  { id: "lines", label: "Line Explanation", icon: <ListTree className="w-3.5 h-3.5" /> },
  { id: "workflow", label: "Workflow Diagrams", icon: <GitFork className="w-3.5 h-3.5" /> },
  { id: "runtime", label: "Runtime Stepper", icon: <PlayCircle className="w-3.5 h-3.5" /> },
  { id: "concepts", label: "Concepts", icon: <Brain className="w-3.5 h-3.5" /> },
  { id: "errors", label: "Errors", icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  { id: "improvements", label: "Improvements", icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: "interview", label: "Interview", icon: <GraduationCap className="w-3.5 h-3.5" /> },
];

export function AnalysisTabs() {
  const { activeTab, setActiveTab, analysis } = usePythonLensStore();

  return (
    <div className="flex flex-col h-full bg-slate-950 border-l border-slate-800 overflow-hidden">
      {/* Tab Selector Header */}
      <div className="h-10 border-b border-slate-800 bg-slate-900/90 px-2 flex items-center gap-1 overflow-x-auto scrollbar-none shrink-0">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Workspace */}
      <div className="flex-1 overflow-hidden relative">
        {!analysis ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-500">
            <p>Click "Explain Code" to generate analysis.</p>
          </div>
        ) : (
          <>
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "lines" && <LineExplanationTab />}
            {activeTab === "workflow" && <DiagramWorkspace />}
            {activeTab === "runtime" && <RuntimeWorkspace />}
            {activeTab === "concepts" && <ConceptsTab />}
            {activeTab === "errors" && <ErrorsTab />}
            {activeTab === "improvements" && <ImprovementsTab />}
            {activeTab === "interview" && <InterviewTab />}
          </>
        )}
      </div>
    </div>
  );
}
