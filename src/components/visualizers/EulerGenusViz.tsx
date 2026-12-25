import {type PointerEvent, useRef, useState} from 'react';
import {eulerEdgeBound, findEdgeCrossings, type EdgePair, type Point2D} from '../../utils/graphMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, SliderControl, VisualizerFrame} from './VisualizerFrame';

type GraphPresetId = 'k4' | 'k5' | 'k33' | 'cube';

interface GraphPreset {
  label: string;
  vertices: Point2D[];
  edges: EdgePair[];
  defaultGirth: number;
  defaultGenus: number;
  planarFaces?: number;
}

const PRESETS: Record<GraphPresetId, GraphPreset> = {
  k4: {
    label: 'K₄',
    vertices: [
      {x: 260, y: 70},
      {x: 110, y: 290},
      {x: 410, y: 290},
      {x: 260, y: 215},
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
      [0, 3],
      [1, 3],
      [2, 3],
    ],
    defaultGirth: 3,
    defaultGenus: 0,
    planarFaces: 4,
  },
  k5: {
    label: 'K₅',
    vertices: [0, 1, 2, 3, 4].map((i) => ({
      x: 260 + 135 * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
      y: 195 + 135 * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
    })),
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 3],
      [2, 4],
      [3, 4],
    ],
    defaultGirth: 3,
    defaultGenus: 1,
  },
  k33: {
    label: 'K₃,₃',
    vertices: [
      {x: 150, y: 90},
      {x: 150, y: 195},
      {x: 150, y: 300},
      {x: 370, y: 90},
      {x: 370, y: 195},
      {x: 370, y: 300},
    ],
    edges: [
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 3],
      [1, 4],
      [1, 5],
      [2, 3],
      [2, 4],
      [2, 5],
    ],
    defaultGirth: 4,
    defaultGenus: 1,
  },
  cube: {
    label: 'Cube',
    vertices: [
      {x: 130, y: 80},
      {x: 390, y: 80},
      {x: 390, y: 310},
      {x: 130, y: 310},
      {x: 195, y: 135},
      {x: 325, y: 135},
      {x: 325, y: 255},
      {x: 195, y: 255},
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ],
    defaultGirth: 4,
    defaultGenus: 0,
    planarFaces: 6,
  },
};

export function EulerGenusViz() {
  const [preset, setPreset] = useState<GraphPresetId>('k33');
  const [vertices, setVertices] = useState<Point2D[]>(PRESETS.k33.vertices);
  const [genus, setGenus] = useState<number>(0);
  const [girth, setGirth] = useState<number>(4);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const edges = PRESETS[preset].edges;
  const vCount = vertices.length;
  const eCount = edges.length;
  const crossings = findEdgeCrossings(vertices, edges);
  const bound = eulerEdgeBound(vCount, genus, girth);
  const chi = 2 - 2 * genus;
  const expectedFaces = chi - vCount + eCount;
  const violatesBound = eCount > bound;

  const selectPreset = (next: GraphPresetId) => {
    setPreset(next);
    setVertices(PRESETS[next].vertices.map((p) => ({...p})));
    setGirth(PRESETS[next].defaultGirth);
    setGenus(0);
  };

  const reset = () => {
    selectPreset(preset);
  };

  const toSvgPoint = (e: PointerEvent<SVGSVGElement>): Point2D => {
    const svg = svgRef.current;
    if (!svg) return {x: 260, y: 195};
    const rect = svg.getBoundingClientRect();
    return {
      x: Math.max(30, Math.min(490, ((e.clientX - rect.left) / rect.width) * 520)),
      y: Math.max(30, Math.min(350, ((e.clientY - rect.top) / rect.height) * 380)),
    };
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (dragIndex === null) return;
    const pt = toSvgPoint(e);
    setVertices((prev) => prev.map((v, i) => (i === dragIndex ? pt : v)));
  };

  const crossingEdgeSet = new Set<number>();
  crossings.edgePairs.forEach(([a, b]) => {
    crossingEdgeSet.add(a);
    crossingEdgeSet.add(b);
  });

  const stage = (
    <svg
      ref={svgRef}
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[410px] select-none touch-none"
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDragIndex(null)}
      onPointerLeave={() => setDragIndex(null)}
      role="img"
      aria-label="Interactive Euler characteristic graph drawing"
    >
      {/* Subtle torus handle hint when genus >= 1 */}
      {genus >= 1 && (
        <g opacity="0.5">
          <ellipse
            cx="260"
            cy="190"
            rx="225"
            ry="162"
            fill="#EFF6FF"
            stroke="#93C5FD"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <text x="260" y="48" textAnchor="middle" className="fill-blue-700 text-[11px] font-medium">
            {genus === 1 ? 'Torus surface (g = 1 handle routes crossings)' : `Orientable surface (g = ${genus} handles)`}
          </text>
        </g>
      )}

      {edges.map(([u, v], idx) => {
        const p1 = vertices[u];
        const p2 = vertices[v];
        const isCrossing = crossingEdgeSet.has(idx);
        const routed = isCrossing && genus >= 1;
        return (
          <line
            key={`${u}-${v}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={routed ? '#1D4ED8' : isCrossing ? '#B91C1C' : '#334155'}
            strokeWidth={isCrossing ? 2.4 : 2}
            strokeDasharray={routed ? '6 5' : undefined}
            strokeOpacity={routed ? 0.85 : 1}
          />
        );
      })}

      {genus === 0 &&
        crossings.points.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="7" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.8" />
            <text
              x={pt.x}
              y={pt.y + 3.5}
              textAnchor="middle"
              className="fill-red-700 text-[10px] font-bold"
            >
              ×
            </text>
          </g>
        ))}

      {vertices.map((p, idx) => (
        <g
          key={idx}
          transform={`translate(${p.x}, ${p.y})`}
          className="cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragIndex(idx);
          }}
        >
          <circle r="16" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
          <text
            y="4.5"
            textAnchor="middle"
            className="fill-white text-[12px] font-mono font-medium pointer-events-none"
          >
            v{idx + 1}
          </text>
        </g>
      ))}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Graph preset"
        value={preset}
        onChange={selectPreset}
        options={[
          {value: 'k4', label: 'K₄'},
          {value: 'k5', label: 'K₅'},
          {value: 'k33', label: 'K₃,₃'},
          {value: 'cube', label: 'Cube'},
        ]}
      />
      <SliderControl
        id="euler-genus"
        label={
          <>
            Surface genus <MathTex math="g" />
          </>
        }
        valueLabel={`${genus} ${genus === 1 ? 'handle' : 'handles'}`}
        min={0}
        max={2}
        value={genus}
        onChange={setGenus}
      />
      <SliderControl
        id="euler-girth"
        label={
          <>
            Girth filter <MathTex math="r" />
          </>
        }
        valueLabel={`r ≥ ${girth}`}
        min={3}
        max={5}
        value={girth}
        onChange={setGirth}
      />
      <p className="text-xs text-slate-500 leading-relaxed">
        Drag vertices directly to untangle crossings. On <MathTex math="K_{3,3}" />, switching{' '}
        <MathTex math="r = 3 \to 4" /> exposes the non-planarity violation (<MathTex math="9 > 8" />).
      </p>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={reset}
      caption="Edge bound requires simple, connected cellular embedding with a cycle (r ≥ 3)"
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-red-700 inline-block" /> Crossing edge
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-blue-700 border-b border-dashed inline-block" /> Handle-routed
          </span>
        </>
      }
      readouts={[
        {label: 'Counts', math: `V = ${vCount},\\; E = ${eCount}`},
        {label: 'Characteristic', math: `\\chi = 2 - 2g = ${chi}`},
        {label: 'Required faces', math: `F = \\chi - V + E = ${expectedFaces}`},
        {
          label: `Girth-${girth} bound`,
          math: `E \\le ${bound} \\;\\;${violatesBound ? '\\text{(violated)}' : '\\text{(holds)}'}`,
          tone: violatesBound ? 'bad' : 'good',
        },
        {
          label: 'Drawing crossings',
          math: genus > 0 ? `${crossings.count} \\text{ routed}` : `${crossings.count}`,
          tone: crossings.count === 0 ? 'good' : genus > 0 ? 'warn' : 'bad',
        },
      ]}
    />
  );
}
