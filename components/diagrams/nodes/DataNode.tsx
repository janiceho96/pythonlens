"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";

export function DataNode({ data, selected }: { data: any; selected?: boolean }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg bg-emerald-950/40 border text-xs text-emerald-200 shadow-md font-mono min-w-[140px] text-center transition-all ${
        selected || data.isActive
          ? "border-emerald-400 ring-2 ring-emerald-400/40 font-semibold"
          : "border-emerald-800/60"
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-emerald-400 !w-2 !h-2" />
      <div className="text-[10px] text-emerald-400 uppercase font-semibold mb-0.5">
        Data Artifact
      </div>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Right} className="!bg-emerald-400 !w-2 !h-2" />
    </div>
  );
}
