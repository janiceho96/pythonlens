import { FlowGraph } from "../schema/analysis";
import { Node, Edge } from "@xyflow/react";

export function toDataFlowElements(
  graph: FlowGraph
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = graph.nodes.map((n, idx) => {
    const nodeType = n.type === "transform" ? "transformationNode" : "dataNode";

    return {
      id: n.id,
      type: nodeType,
      position: { x: idx * 180 + 40, y: 150 },
      data: {
        label: n.label,
      },
    };
  });

  const edges: Edge[] = graph.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: true,
    style: { stroke: "#10b981", strokeWidth: 2 },
    labelStyle: { fill: "#a7f3d0", fontSize: 10 },
  }));

  return { nodes, edges };
}
