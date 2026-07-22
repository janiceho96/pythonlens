"use client";

import React, { useMemo } from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { toControlFlowElements } from "@/lib/graph/toControlFlowElements";
import { StatementNode } from "./nodes/StatementNode";
import { ConditionNode } from "./nodes/ConditionNode";
import { LoopNode } from "./nodes/LoopNode";

const nodeTypes = {
  statementNode: StatementNode,
  conditionNode: ConditionNode,
  loopNode: LoopNode,
};

export function ControlFlowGraph() {
  const { analysis, selectedLine, currentStepIndex, setSelectedLine } = usePythonLensStore();

  const activeStep = analysis?.executionTrace[currentStepIndex];
  const executingLine = activeStep ? activeStep.lineStart : null;

  const { nodes, edges } = useMemo(() => {
    if (!analysis) return { nodes: [], edges: [] };
    return toControlFlowElements(analysis.controlFlow, executingLine, selectedLine);
  }, [analysis, executingLine, selectedLine]);

  const onNodeClick = (_: any, node: any) => {
    if (node.data?.lineStart) {
      setSelectedLine(node.data.lineStart);
    }
  };

  return (
    <div className="w-full h-full bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        fitView
        colorMode="dark"
      >
        <Background color="#334155" gap={16} />
        <Controls className="!bg-slate-900 !border-slate-800 !text-slate-300" />
      </ReactFlow>
    </div>
  );
}
