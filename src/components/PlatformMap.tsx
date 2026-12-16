"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  platformMapNodes,
  platformMapEdges,
  categoryMeta,
  founderPathOrder,
  type NodeCategory,
  type MapNode,
} from "@/lib/platformMap";

function anchor(node: MapNode, side: "top" | "bottom" | "left" | "right") {
  switch (side) {
    case "top":
      return { x: node.x + node.w / 2, y: node.y };
    case "bottom":
      return { x: node.x + node.w / 2, y: node.y + node.h };
    case "left":
      return { x: node.x, y: node.y + node.h / 2 };
    case "right":
      return { x: node.x + node.w, y: node.y + node.h / 2 };
  }
}

function pickSides(from: MapNode, to: MapNode) {
  const dx = to.x + to.w / 2 - (from.x + from.w / 2);
  const dy = to.y + to.h / 2 - (from.y + from.h / 2);

  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0
      ? { fromSide: "right" as const, toSide: "left" as const }
      : { fromSide: "left" as const, toSide: "right" as const };
  }
  return dy > 0
    ? { fromSide: "bottom" as const, toSide: "top" as const }
    : { fromSide: "top" as const, toSide: "bottom" as const };
}

function elbowPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  fromSide: "top" | "bottom" | "left" | "right"
) {
  const isHorizontal = fromSide === "left" || fromSide === "right";
  if (isHorizontal) {
    const midX = (from.x + to.x) / 2;
    return `M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`;
  }
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${to.y}`;
}

export default function PlatformMap() {
  const nodesById = useMemo(
    () => Object.fromEntries(platformMapNodes.map((n) => [n.id, n])),
    []
  );

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<NodeCategory | null>(
    null
  );
  const [tracing, setTracing] = useState(false);
  const [traceStep, setTraceStep] = useState(0);

  const selectedNode = hoveredId ? nodesById[hoveredId] : null;

  function startTrace() {
    setActiveCategory(null);
    setTracing(true);
    setTraceStep(0);
    founderPathOrder.forEach((_, i) => {
      setTimeout(() => {
        setTraceStep(i + 1);
        if (i === founderPathOrder.length - 1) {
          setTimeout(() => setTracing(false), 1400);
        }
      }, i * 700);
    });
  }

  const tracedNodeIds = new Set(
    tracing ? founderPathOrder.slice(0, traceStep) : []
  );
  const tracedEdgeKeys = new Set<string>();
  if (tracing) {
    for (let i = 0; i < traceStep - 1; i++) {
      tracedEdgeKeys.add(`${founderPathOrder[i]}->${founderPathOrder[i + 1]}`);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {(Object.keys(categoryMeta) as NodeCategory[]).map((cat) => {
            const meta = categoryMeta[cat];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() =>
                  setActiveCategory((current) => (current === cat ? null : cat))
                }
                className={`label flex items-center gap-2 text-sm transition-opacity ${
                  activeCategory && !isActive ? "opacity-40" : "opacity-100"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 flex-none rounded-[4px] ${meta.swatchClass}`}
                />
                {meta.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={startTrace}
          disabled={tracing}
          className="label rounded-full border border-current/20 px-4 py-2 text-sm text-current/70 transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
        >
          {tracing ? "Tracing the journey…" : "▶ Trace the founder's journey"}
        </button>
      </div>

      <div className="relative w-full overflow-x-auto rounded-[2rem] border border-current/10 bg-current/[0.02] p-4 sm:p-8">
        <div
          className="relative"
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT * 0.78,
            minWidth: CANVAS_WIDTH,
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0"
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT * 0.78}
            viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT * 0.78}`}
          >
            {platformMapEdges.map((edge) => {
              const from = nodesById[edge.from];
              const to = nodesById[edge.to];
              if (!from || !to) return null;
              const { fromSide, toSide } = pickSides(from, to);
              const fromPoint = anchor(from, fromSide);
              const toPoint = anchor(to, toSide);
              const path = elbowPath(fromPoint, toPoint, fromSide);
              const edgeKey = `${edge.from}->${edge.to}`;
              const isHighlighted =
                hoveredId === edge.from ||
                hoveredId === edge.to ||
                tracedEdgeKeys.has(edgeKey);

              return (
                <g key={edge.id}>
                  <path
                    d={path}
                    fill="none"
                    stroke={isHighlighted ? "var(--primary)" : "currentColor"}
                    strokeOpacity={isHighlighted ? 0.9 : 0.25}
                    strokeWidth={isHighlighted ? 2.5 : 1.5}
                    strokeDasharray={edge.dashed ? "6 5" : undefined}
                    className="transition-all duration-300"
                  />
                  {edge.label && (
                    <text
                      x={(fromPoint.x + toPoint.x) / 2}
                      y={
                        (fromPoint.y + toPoint.y) / 2 +
                        (edge.labelOffsetY ?? -8)
                      }
                      textAnchor="middle"
                      className="fill-current text-[11px] opacity-50"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {platformMapNodes.map((node) => {
            const meta = categoryMeta[node.category];
            const isHovered = hoveredId === node.id;
            const isTraced = tracedNodeIds.has(node.id);
            const isDimmed =
              (activeCategory && activeCategory !== node.category) ||
              (tracing && !isTraced && founderPathOrder.includes(node.id));

            return (
              <motion.div
                key={node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId((current) => (current === node.id ? null : node.id))
                }
                animate={{
                  opacity: isDimmed ? 0.3 : 1,
                  scale: isHovered || isTraced ? 1.04 : 1,
                }}
                transition={{ duration: 0.25 }}
                className={`absolute flex cursor-pointer flex-col items-center justify-center rounded-xl px-3 text-center shadow-sm ${meta.swatchClass} ${
                  node.category === "system"
                    ? "text-background"
                    : "text-current"
                }`}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.w,
                  height: node.h,
                  zIndex: isHovered ? 20 : 1,
                  boxShadow:
                    isHovered || isTraced
                      ? "0 0 0 2px var(--primary)"
                      : undefined,
                }}
              >
                <p className="text-sm font-semibold leading-tight sm:text-base">
                  {node.label}
                </p>
                {node.sublabel && (
                  <p className="mt-1 text-xs leading-tight opacity-70">
                    {node.sublabel}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedNode ? (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-current/10 bg-current/[0.03] p-6"
          >
            <p className="label text-sm text-primary">{selectedNode.label}</p>
            <p className="mt-2 text-lg leading-relaxed text-current/75">
              {selectedNode.description}
            </p>
          </motion.div>
        ) : (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="label text-sm text-current/40"
          >
            Hover or tap a node for detail · filter by legend · trace the full journey
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
