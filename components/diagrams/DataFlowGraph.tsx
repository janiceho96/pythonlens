"use client";

import React, { useMemo } from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { toDataFlowElements } from "@/lib/graph/toDataFlowElements";
import { DataNode } from "./nodes/DataNode";
import { TransformationNode } from "./nodes/TransformationNode";

const nodeTypes = {
  dataNode: DataNode,
  transformationNode: TransformationNode,
};

export function DataFlowGraph() {
  const { analysis } = usePythonLensStore();

  const { nodes, edges } = useMemo(() => {
    if (!analysis) return { nodes: [], edges: [] };
    return toDataFlowElements(analysis.dataFlow);
  }, [analysis]);

  return (
    <div className="w-full h-full bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        colorMode="dark"
      >
        <Background color="#334155" gap={16} />
        <Controls className="!bg-slate-900 !border-slate-800 !text-slate-300" />
      </ReactFlow>
    </div>
  );
}
