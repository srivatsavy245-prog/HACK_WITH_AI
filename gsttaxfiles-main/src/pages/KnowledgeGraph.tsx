import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { graphNodes as initialNodes, graphEdges, type GraphNode } from '@/data/mockData';
import { Info, ZoomIn, ZoomOut, RotateCcw, Move } from 'lucide-react';

const nodeColors: Record<string, string> = {
  taxpayer: 'hsl(36, 95%, 55%)',
  invoice: 'hsl(200, 80%, 55%)',
  return: 'hsl(142, 60%, 45%)',
  ewayBill: 'hsl(280, 60%, 55%)',
};

const nodeLabels: Record<string, string> = {
  taxpayer: 'Taxpayer',
  invoice: 'Invoice',
  return: 'Return',
  ewayBill: 'e-Way Bill',
};

const KnowledgeGraph = () => {
  const [nodes, setNodes] = useState<GraphNode[]>(initialNodes.map((n) => ({ ...n })));
  const [selected, setSelected] = useState<GraphNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<string | null>(null);
  const [panning, setPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  const getNodePos = useCallback(
    (id: string) => {
      const node = nodes.find((n) => n.id === id);
      return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
    },
    [nodes]
  );

  // Connected node IDs for hover highlighting
  const connectedIds = hoveredNode
    ? new Set(
        graphEdges
          .filter((e) => e.source === hoveredNode || e.target === hoveredNode)
          .flatMap((e) => [e.source, e.target])
      )
    : null;

  const connectedEdgeIndices = hoveredNode
    ? new Set(
        graphEdges
          .map((e, i) => (e.source === hoveredNode || e.target === hoveredNode ? i : -1))
          .filter((i) => i >= 0)
      )
    : null;

  // SVG coordinate conversion
  const svgPoint = useCallback(
    (clientX: number, clientY: number) => {
      if (!svgRef.current) return { x: 0, y: 0 };
      const rect = svgRef.current.getBoundingClientRect();
      const viewBoxW = 800 / zoom;
      const viewBoxH = 500 / zoom;
      return {
        x: ((clientX - rect.left) / rect.width) * viewBoxW - pan.x / zoom,
        y: ((clientY - rect.top) / rect.height) * viewBoxH - pan.y / zoom,
      };
    },
    [zoom, pan]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, nodeId?: string) => {
      if (nodeId) {
        e.stopPropagation();
        setDragging(nodeId);
      } else {
        setPanning(true);
        setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      }
    },
    [pan]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (dragging) {
        const pt = svgPoint(e.clientX, e.clientY);
        setNodes((prev) =>
          prev.map((n) => (n.id === dragging ? { ...n, x: pt.x, y: pt.y } : n))
        );
      } else if (panning) {
        setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
      }
    },
    [dragging, panning, panStart, svgPoint]
  );

  const handleMouseUp = useCallback(() => {
    setDragging(null);
    setPanning(false);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.min(Math.max(z + (e.deltaY > 0 ? -0.1 : 0.1), 0.3), 3));
  }, []);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setNodes(initialNodes.map((n) => ({ ...n })));
  };

  // Arrow marker for directed edges
  const arrowId = 'arrowhead';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Knowledge Graph</h1>
        <p className="text-muted-foreground text-sm">
          GST entity relationships — drag nodes, scroll to zoom, pan background, hover to highlight paths
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {Object.entries(nodeLabels).map(([key, label]) => (
          <div key={key} className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: nodeColors[key] }} />
            {label}
          </div>
        ))}
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground ml-auto">
          <Move className="w-3 h-3" /> Drag nodes • Scroll to zoom • Click background to pan
        </div>
      </div>

      <div
        className="glass-card relative overflow-hidden"
        style={{ height: 520, cursor: panning ? 'grabbing' : dragging ? 'grabbing' : 'grab' }}
      >
        {/* Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
            className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-accent transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.2, 0.3))}
            className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-accent transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={resetView}
            className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-accent transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom indicator */}
        <div className="absolute bottom-4 right-4 z-10 text-[10px] font-mono text-muted-foreground bg-secondary/80 px-2 py-1 rounded">
          {Math.round(zoom * 100)}%
        </div>

        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox={`${-pan.x / zoom} ${-pan.y / zoom} ${800 / zoom} ${500 / zoom}`}
          className="select-none"
          onMouseDown={(e) => handleMouseDown(e)}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <defs>
            <marker
              id={arrowId}
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="hsl(220, 14%, 30%)" />
            </marker>
            <marker
              id="arrowhead-highlight"
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="hsl(36, 95%, 55%)" />
            </marker>
            {/* Glow filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Edges */}
          {graphEdges.map((edge, i) => {
            const from = getNodePos(edge.source);
            const to = getNodePos(edge.target);
            const isHighlighted = connectedEdgeIndices?.has(i);
            const isDimmed = connectedEdgeIndices && !isHighlighted;

            // Offset line end to not overlap node circle
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const targetNode = nodes.find((n) => n.id === edge.target);
            const targetR = targetNode?.type === 'taxpayer' ? 28 : 20;
            const ratio = dist > 0 ? (dist - targetR - 2) / dist : 1;

            return (
              <g key={i} style={{ transition: 'opacity 0.2s' }} opacity={isDimmed ? 0.15 : 1}>
                {/* Highlight glow */}
                {isHighlighted && (
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={from.x + dx * ratio}
                    y2={from.y + dy * ratio}
                    stroke="hsl(36, 95%, 55%)"
                    strokeWidth={4}
                    opacity={0.3}
                    filter="url(#glow)"
                  />
                )}
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={from.x + dx * ratio}
                  y2={from.y + dy * ratio}
                  stroke={isHighlighted ? 'hsl(36, 95%, 55%)' : 'hsl(220, 14%, 25%)'}
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                  strokeDasharray={edge.type === 'claims' ? '6 4' : undefined}
                  markerEnd={`url(#${isHighlighted ? 'arrowhead-highlight' : arrowId})`}
                />
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 - 8}
                  fill={isHighlighted ? 'hsl(36, 95%, 75%)' : 'hsl(220, 10%, 40%)'}
                  fontSize={isHighlighted ? 10 : 9}
                  textAnchor="middle"
                  fontWeight={isHighlighted ? 600 : 400}
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const color = nodeColors[node.type];
            const isSelected = selected?.id === node.id;
            const isHovered = hoveredNode === node.id;
            const isConnected = connectedIds?.has(node.id);
            const isDimmed = connectedIds && !isConnected;
            const r = node.type === 'taxpayer' ? 28 : 20;
            const isActive = isSelected || isHovered;

            return (
              <g
                key={node.id}
                onMouseDown={(e) => handleMouseDown(e, node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(isSelected ? null : node);
                }}
                style={{
                  cursor: dragging === node.id ? 'grabbing' : 'pointer',
                  transition: 'opacity 0.2s',
                  opacity: isDimmed ? 0.2 : 1,
                }}
              >
                {/* Hover/select glow ring */}
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r + 10}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                    opacity={0.3}
                    filter="url(#glow)"
                  />
                )}
                {/* Outer glow */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r + (isActive ? 6 : 0)}
                  fill={isActive ? color : 'transparent'}
                  stroke={color}
                  strokeWidth={isActive ? 3 : 2}
                  opacity={isActive ? 0.2 : 0.12}
                />
                {/* Main circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r}
                  fill="hsl(220, 18%, 12%)"
                  stroke={color}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                {/* Label */}
                <text
                  x={node.x}
                  y={node.y + 1}
                  fill={color}
                  fontSize={isActive ? 9 : 8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontWeight={700}
                  style={{ pointerEvents: 'none' }}
                >
                  {node.label}
                </text>
                {/* Risk indicator */}
                {node.risk > 50 && (
                  <>
                    <circle
                      cx={node.x + r - 4}
                      cy={node.y - r + 4}
                      r={7}
                      fill="hsl(0, 72%, 51%)"
                      opacity={0.3}
                    />
                    <circle
                      cx={node.x + r - 4}
                      cy={node.y - r + 4}
                      r={5}
                      fill="hsl(0, 72%, 51%)"
                    />
                    <text
                      x={node.x + r - 4}
                      y={node.y - r + 5}
                      fill="white"
                      fontSize={6}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontWeight={700}
                      style={{ pointerEvents: 'none' }}
                    >
                      !
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Selected node details */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute bottom-4 left-4 glass-card p-4 w-72 glow-border"
            >
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">{selected.label}</span>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>
                  Type:{' '}
                  <span className="text-foreground capitalize">{selected.type}</span>
                </p>
                <p>
                  Node ID:{' '}
                  <span className="font-mono text-foreground">{selected.id}</span>
                </p>
                <p>
                  Risk Score:{' '}
                  <span className={selected.risk > 50 ? 'text-destructive' : 'text-success'}>
                    {selected.risk}/100
                  </span>
                </p>
                <div className="mt-2 pt-2 border-t border-border">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Connected Entities
                  </p>
                  {graphEdges
                    .filter((e) => e.source === selected.id || e.target === selected.id)
                    .map((e, i) => {
                      const otherId = e.source === selected.id ? e.target : e.source;
                      const otherNode = nodes.find((n) => n.id === otherId);
                      return (
                        <p key={i} className="text-[10px]">
                          <span className="text-primary">{e.label}</span>
                          <span className="text-muted-foreground"> → </span>
                          <span className="text-foreground">{otherNode?.label ?? otherId}</span>
                        </p>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default KnowledgeGraph;
