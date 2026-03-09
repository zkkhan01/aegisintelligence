import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  type Node,
  type Edge,
  Position,
  Handle,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "framer-motion";
import { Globe, Server, Database } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  gateway: <Globe className="w-4 h-4 text-primary" strokeWidth={1.5} />,
  server: <Server className="w-4 h-4 text-primary" strokeWidth={1.5} />,
  database: <Database className="w-4 h-4 text-primary" strokeWidth={1.5} />,
};

function CustomNode({ data }: NodeProps) {
  return (
    <div className="bg-card border border-border px-3 py-2 min-w-[120px]">
      <Handle type="target" position={Position.Left} className="!bg-primary !w-1.5 !h-1.5 !border-0" />
      <div className="flex items-center gap-2">
        {iconMap[(data as any).nodeType] || iconMap.server}
        <span className="font-mono text-[10px] text-foreground tracking-wider uppercase">
          {(data as any).label}
        </span>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-primary !w-1.5 !h-1.5 !border-0" />
    </div>
  );
}

const nodeTypes = { custom: CustomNode };

interface NetworkTopologyProps {
  nodes: { id: string; label: string; type: string; x: number; y: number }[];
  edges: { id: string; source: string; target: string; label?: string }[];
}

const NetworkTopology = ({ nodes, edges }: NetworkTopologyProps) => {
  const flowNodes: Node[] = useMemo(
    () =>
      nodes.map((n) => ({
        id: n.id,
        type: "custom",
        position: { x: n.x, y: n.y },
        data: { label: n.label, nodeType: n.type },
      })),
    [nodes]
  );

  const flowEdges: Edge[] = useMemo(
    () =>
      edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        label: e.label,
        type: "default",
        animated: true,
        style: { stroke: "hsl(213, 94%, 55%)", strokeWidth: 1.5 },
        labelStyle: { fontFamily: "JetBrains Mono", fontSize: 9, fill: "hsl(var(--muted-foreground))" },
        labelBgStyle: { fill: "hsl(var(--card))", fillOpacity: 0.9 },
      })),
    [edges]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="border border-border bg-card"
    >
      <div className="px-5 py-3 border-b border-border">
        <h3 className="font-mono text-xs tracking-brutal uppercase text-muted-foreground">
          Deployment Graph
        </h3>
      </div>
      <div className="h-72">
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
          nodesDraggable={false}
          nodesConnectable={false}
          panOnDrag
          zoomOnScroll={false}
        >
          <Background gap={40} size={1} color="hsl(var(--grid-line))" />
        </ReactFlow>
      </div>
    </motion.div>
  );
};

export default NetworkTopology;
