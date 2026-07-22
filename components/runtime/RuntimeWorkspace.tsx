"use client";

import React from "react";
import { RuntimeToolbar } from "./RuntimeToolbar";
import { VariableStatePanel } from "./VariableStatePanel";
import { ExecutionOutput } from "./ExecutionOutput";

export function RuntimeWorkspace() {
  return (
    <div className="flex flex-col h-full bg-slate-950 overflow-hidden">
      <RuntimeToolbar />
      <VariableStatePanel />
      <ExecutionOutput />
    </div>
  );
}
