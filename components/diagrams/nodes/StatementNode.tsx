"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";

export function StatementNode({ data, selected }: { data: any; selected?: boolean }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg bg-slate-900 border text-xs text-slate-200 shadow-md font-mono min-w-[140px] text-center transition-all ${
        selected || data.isActive
          ? "border-blue-500 ring-2 ring-blue-500/40 bg-blue-950/40 font-semibold"
          : "border-slate-700"
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-blue-500 !w-2 !h-2" />
      <div className="text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
        Statement
      </div>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500 !w-2 !h-2" />
    </div>
  );
}
