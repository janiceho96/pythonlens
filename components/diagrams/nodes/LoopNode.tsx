"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";

export function LoopNode({ data, selected }: { data: any; selected?: boolean }) {
  return (
    <div
      className={`px-3 py-2 rounded-xl bg-purple-950/40 border text-xs text-purple-200 shadow-md font-mono min-w-[150px] text-center transition-all ${
        selected || data.isActive
          ? "border-purple-400 ring-2 ring-purple-400/40 font-semibold"
          : "border-purple-800/60"
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-purple-400 !w-2 !h-2" />
      <div className="text-[10px] text-purple-400 uppercase font-semibold mb-0.5">
        Loop Iteration ↻
      </div>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="!bg-purple-400 !w-2 !h-2" />
    </div>
  );
}
