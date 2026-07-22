"use client";

import React from "react";
import { Header } from "@/components/header/Header";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { AnalysisTabs } from "@/components/analysis/AnalysisTabs";

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Application Header */}
      <Header />

      {/* Main 2-Column Responsive Workspace Shell */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Monaco Code Editor (5 Columns on Desktop) */}
        <section className="lg:col-span-5 h-full overflow-hidden flex flex-col">
          <CodeEditor />
        </section>

        {/* Right Column: Analysis Tabs & Workspaces (7 Columns on Desktop) */}
        <section className="lg:col-span-7 h-full overflow-hidden flex flex-col">
          <AnalysisTabs />
        </section>
      </main>
    </div>
  );
}
