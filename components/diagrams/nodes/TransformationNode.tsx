"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";

export function TransformationNode({ data, selected }: { data: any; selected?: boolean }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg bg-blue-950/40 border text-xs text-blue-200 shadow-md font-mono min-w-[140px] text-center transition-all ${
        selected || data.isActive
          ? "border-blue-400 ring-2 ring-blue-400/40 font-semibold"
          : "border-blue-800/60"
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-blue-400 !w-2 !h-2" />
      <div className="text-[10px] text-blue-400 uppercase font-semibold mb-0.5">
        Transformation ⚙
      </div>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Right} className="!bg-blue-400 !w-2 !h-2" />
    </div>
  );
}
