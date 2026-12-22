import { useMemo, useRef, useState } from 'react';
import {
  GraphLayer,
  LAYER_META,
  STRATEGY_EDGES,
  STRATEGY_NODES,
  StrategyNode,
} from '../data/strategyGraphData';
import { Lang } from '../data/portfolio';

const CANVAS_W = 1040;
const CANVAS_H = 540;
const COL_X = [108, 314, 520, 726, 932];
const NODE_W = 152;
const NODE_H = 44;

function computePositions() {
  const byLayer: Record<GraphLayer, StrategyNode[]> = {
    DATA: [],
    INDICATOR: [],
    REGIME: [],
    ALPHA: [],
    EXECUTION: [],
  };
  for (const n of STRATEGY_NODES) byLayer[n.layer].push(n);

  const pos: Record<string, { x: number; y: number }> = {};
  (Object.keys(byLayer) as GraphLayer[]).forEach((layer) => {
    const list = byLayer[layer];
    const col = LAYER_META[layer].col;
    const padY = 58;
    const usableH = CANVAS_H - padY * 2;
    const step = list.length > 1 ? usableH / (list.length - 1) : 0;
    list.forEach((node, idx) => {
      pos[node.id] = {
        x: COL_X[col],
        y: list.length === 1 ? CANVAS_H / 2 : padY + idx * step,
      };
    });
  });
  return pos;
}

const NODE_POS = computePositions();

export function InteractiveStrategyGraph({ lang }: { lang: Lang }) {
  const [layerFilter, setLayerFilter] = useState<'ALL' | GraphLayer>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>('fsm');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; px: number; py: number }>({
    active: false,
    sx: 0,
    sy: 0,
    px: 0,
    py: 0,
  });

  const activeFocusId = hoveredId ?? selectedId;

  const connected = useMemo(() => {
    const nodeSet = new Set<string>();
    const edgeSet = new Set<string>();
    if (!activeFocusId) return { nodeSet, edgeSet };
    nodeSet.add(activeFocusId);
    STRATEGY_EDGES.forEach((e, i) => {
      if (e.from === activeFocusId || e.to === activeFocusId) {
        nodeSet.add(e.from);
        nodeSet.add(e.to);
        edgeSet.add(`${i}`);
      }
    });
    return { nodeSet, edgeSet };
  }, [activeFocusId]);

  const selectedNode = useMemo(
    () => STRATEGY_NODES.find((n) => n.id === selectedId) ?? null,
    [selectedId]
  );

  const inbound = useMemo(
    () =>
      selectedNode
        ? STRATEGY_EDGES.filter((e) => e.to === selectedNode.id)
            .map((e) => STRATEGY_NODES.find((n) => n.id === e.from)?.label)
            .filter(Boolean)
        : [],
    [selectedNode]
  );

  const outbound = useMemo(
    () =>
      selectedNode
        ? STRATEGY_EDGES.filter((e) => e.from === selectedNode.id)
            .map((e) => STRATEGY_NODES.find((n) => n.id === e.to)?.label)
            .filter(Boolean)
        : [],
    [selectedNode]
  );

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((z) => Math.max(0.65, Math.min(2.2, Number((z + delta).toFixed(2)))));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button,[data-node]')) return;
    dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.px + (e.clientX - dragRef.current.sx),
      y: dragRef.current.py + (e.clientY - dragRef.current.sy),
    });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLayerFilter('ALL');
  };

  const layers: ('ALL' | GraphLayer)[] = ['ALL', 'DATA', 'INDICATOR', 'REGIME', 'ALPHA', 'EXECUTION'];

  return (
    <div
      data-lenis-prevent
      className="overflow-hidden rounded-2xl border border-[#222A3C] bg-[#060B16] text-[#E2E7EE]"
    >
      {/* Interactive Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0A1120] px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {layers.map((l) => {
            const active = layerFilter === l;
            const meta = l === 'ALL' ? null : LAYER_META[l];
            return (
              <button
                key={l}
                type="button"
                onClick={() => setLayerFilter(l)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-wide transition ${
                  active
                    ? 'border-white/30 bg-white/12 text-white'
                    : 'border-slate-800 bg-transparent text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {meta && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                )}
                {l === 'ALL' ? `All (${STRATEGY_NODES.length})` : meta!.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-xs text-slate-200 hover:border-cyan-400"
          >
            -
          </button>
          <span className="w-10 text-center font-mono text-[9.5px] text-slate-300">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-xs text-slate-200 hover:border-cyan-400"
          >
            +
          </button>
          <button
            type="button"
            onClick={resetView}
            className="ml-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[9.5px] text-slate-200 hover:border-cyan-400"
          >
            {lang === 'en' ? 'Reset' : 'Réinit.'}
          </button>
        </div>
      </div>

      {/* Pan + Zoom Interactive Causal Canvas */}
      <div
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="relative h-64 w-full cursor-grab overflow-hidden bg-[radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:20px_20px] active:cursor-grabbing sm:h-[310px]"
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
          className="flex h-full w-full items-center justify-center transition-transform duration-75"
        >
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="h-full w-full select-none"
            role="img"
            aria-label="Interactive Causal Strategy Knowledge Graph"
          >
            {/* Column Headers */}
            {(Object.keys(LAYER_META) as GraphLayer[]).map((layer) => {
              const meta = LAYER_META[layer];
              return (
                <text
                  key={layer}
                  x={COL_X[meta.col]}
                  y={22}
                  textAnchor="middle"
                  fill={meta.color}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.08em"
                >
                  {meta.name.toUpperCase()}
                </text>
              );
            })}

            {/* Directed Bezier Causal Edges */}
            {STRATEGY_EDGES.map((e, i) => {
              const p1 = NODE_POS[e.from];
              const p2 = NODE_POS[e.to];
              if (!p1 || !p2) return null;
              const fromNode = STRATEGY_NODES.find((n) => n.id === e.from)!;
              const toNode = STRATEGY_NODES.find((n) => n.id === e.to)!;
              const inFilter =
                layerFilter === 'ALL' ||
                fromNode.layer === layerFilter ||
                toNode.layer === layerFilter;
              const isHighlighted = connected.edgeSet.has(`${i}`);
              const x1 = p1.x + NODE_W / 2 - 4;
              const x2 = p2.x - NODE_W / 2 + 4;
              const mx = (x1 + x2) / 2;
              const path = `M ${x1} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${x2} ${p2.y}`;
              return (
                <path
                  key={`${e.from}-${e.to}-${i}`}
                  d={path}
                  fill="none"
                  stroke={isHighlighted ? '#22d3ee' : LAYER_META[fromNode.layer].color}
                  strokeWidth={isHighlighted ? 2.1 : 1}
                  strokeOpacity={
                    !inFilter ? 0.05 : isHighlighted ? 0.92 : activeFocusId ? 0.1 : 0.24
                  }
                  className={isHighlighted ? 'flow-dash' : undefined}
                />
              );
            })}

            {/* Interactive Nodes */}
            {STRATEGY_NODES.map((node) => {
              const p = NODE_POS[node.id];
              const meta = LAYER_META[node.layer];
              const inFilter = layerFilter === 'ALL' || node.layer === layerFilter;
              const isSelected = selectedId === node.id;
              const isRelated = !activeFocusId || connected.nodeSet.has(node.id);
              const opacity = !inFilter ? 0.16 : isRelated ? 1 : 0.28;

              return (
                <g
                  key={node.id}
                  data-node={node.id}
                  transform={`translate(${p.x}, ${p.y})`}
                  opacity={opacity}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(node.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {node.shape === 'diamond' ? (
                    <polygon
                      points={`0,${-NODE_H * 0.62} ${NODE_W * 0.52},0 0,${NODE_H * 0.62} ${-NODE_W * 0.52},0`}
                      fill={meta.bg}
                      stroke={isSelected ? '#ffffff' : meta.color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                  ) : node.shape === 'ellipse' ? (
                    <ellipse
                      rx={NODE_W / 2}
                      ry={NODE_H / 2}
                      fill={meta.bg}
                      stroke={isSelected ? '#ffffff' : meta.color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                  ) : (
                    <rect
                      x={-NODE_W / 2}
                      y={-NODE_H / 2}
                      width={NODE_W}
                      height={NODE_H}
                      rx={9}
                      fill={meta.bg}
                      stroke={isSelected ? '#ffffff' : meta.color}
                      strokeWidth={isSelected ? 2.5 : 1.4}
                    />
                  )}
                  <text
                    y={-3}
                    textAnchor="middle"
                    fill={meta.text}
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    y={11}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="8.4"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Node Inspector Drawer */}
      {selectedNode && (
        <div className="border-t border-slate-800/80 bg-[#0A1120] px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: LAYER_META[selectedNode.layer].color }}
              />
              <span className="font-display font-bold text-white">{selectedNode.title}</span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                {LAYER_META[selectedNode.layer].name}
              </span>
            </div>
            <span className="font-mono text-[9px] text-slate-400">
              {lang === 'en' ? 'Drag to pan · Wheel zoom · Click node' : 'Glisser · Molette zoom · Cliquer nœud'}
            </span>
          </div>

          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2">
              <div className="font-mono text-[9px] uppercase text-slate-500">Formula / Rule</div>
              <div className="mt-0.5 font-mono text-[10.5px] text-emerald-300">
                {selectedNode.formula}
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2">
              <div className="font-mono text-[9px] uppercase text-slate-500">Why & Impact</div>
              <div className="mt-0.5 text-[10.5px] text-slate-300">{selectedNode.impact}</div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[9.5px] text-slate-400">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {inbound.length > 0 && (
                <span>
                  <strong className="text-slate-300">In:</strong> {inbound.join(' · ')}
                </span>
              )}
              {outbound.length > 0 && (
                <span>
                  <strong className="text-slate-300">Out:</strong> {outbound.join(' · ')}
                </span>
              )}
            </div>
            <span className="text-cyan-300">{selectedNode.codeRef}</span>
          </div>
        </div>
      )}
    </div>
  );
}
