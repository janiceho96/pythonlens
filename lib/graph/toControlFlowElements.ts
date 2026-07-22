import { FlowGraph } from "../schema/analysis";
import { Node, Edge } from "@xyflow/react";

export function toControlFlowElements(
  graph: FlowGraph,
  executingLine: number | null,
  selectedLine: number | null
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = graph.nodes.map((n, idx) => {
    const isExecuting =
      executingLine !== null &&
      n.lineStart !== undefined &&
      executingLine >= n.lineStart &&
      (n.lineEnd === undefined || executingLine <= n.lineEnd);

    const isSelected =
      selectedLine !== null &&
      n.lineStart !== undefined &&
      selectedLine >= n.lineStart &&
      (n.lineEnd === undefined || selectedLine <= n.lineEnd);

    let nodeType = "statementNode";
    if (n.type === "condition") nodeType = "conditionNode";
    else if (n.type === "loop") nodeType = "loopNode";

    return {
      id: n.id,
      type: nodeType,
      position: { x: 250, y: idx * 100 + 40 },
      data: {
        label: n.label,
        isActive: isExecuting || isSelected,
        lineStart: n.lineStart,
        lineEnd: n.lineEnd,
      },
    };
  });

  const edges: Edge[] = graph.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: true,
    style: { stroke: "#3b82f6", strokeWidth: 2 },
    labelStyle: { fill: "#94a3b8", fontSize: 10, fontWeight: 500 },
  }));

  return { nodes, edges };
}
