"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";

export function ConditionNode({ data, selected }: { data: any; selected?: boolean }) {
  return (
    <div
      className={`px-3 py-2.5 rounded-xl bg-amber-950/40 border text-xs text-amber-200 shadow-md font-mono min-w-[150px] text-center transition-all ${
        selected || data.isActive
          ? "border-amber-400 ring-2 ring-amber-400/40 font-semibold"
          : "border-amber-800/60"
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-amber-400 !w-2 !h-2" />
      <div className="text-[10px] text-amber-400 uppercase font-semibold mb-0.5">
        Condition ?
      </div>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="!bg-amber-400 !w-2 !h-2" />
    </div>
  );
}
