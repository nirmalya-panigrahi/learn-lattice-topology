import {useRef, useState, type PointerEvent} from 'react';
import {pickStats, reeveVolume, type Vec2} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, SliderControl, VisualizerFrame} from './VisualizerFrame';

type Mode = '2d' | '3d';
type PolyPreset = 'simple' | 'slanted' | 'bowtie';

const POLY_PRESETS: Record<PolyPreset, {label: string; verts: Vec2[]}> = {
  simple: {
    label: 'Simple',
    verts: [
      {x: 1, y: 1},
      {x: 5, y: 1},
      {x: 6, y: 3},
      {x: 3, y: 5},
      {x: 1, y: 4},
    ],
  },
  slanted: {
    label: 'Slanted gcd',
    verts: [
      {x: 1, y: 1},
      {x: 5, y: 3},
      {x: 3, y: 5},
    ],
  },
  bowtie: {
    label: 'Bowtie',
    verts: [
      {x: 1, y: 1},
      {x: 5, y: 4},
      {x: 5, y: 1},
      {x: 1, y: 4},
    ],
  },
};

const PAD_L = 56;
const PAD_B = 42;
const CELL = 58;

function toSvg2D(p: Vec2) {
  return {x: PAD_L + p.x * CELL, y: 380 - PAD_B - p.y * CELL};
}

function project3D(x: number, y: number, z: number, yawDeg: number) {
  const rad = (yawDeg * Math.PI) / 180;
  const rx = x * Math.cos(rad) - y * Math.sin(rad);
  const ry = x * Math.sin(rad) + y * Math.cos(rad);
  return {
    x: 260 + rx * 115,
    y: 280 - z * 22 + ry * 48,
  };
}

export function PickReeveViz() {
  const [mode, setMode] = useState<Mode>('2d');
  const [preset, setPreset] = useState<PolyPreset>('simple');
  const [verts, setVerts] = useState<Vec2[]>(POLY_PRESETS.simple.verts);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [reeveK, setReeveK] = useState<number>(4);
  const [yaw, setYaw] = useState<number>(36);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const stats = pickStats(verts);

  const handleMove = (e: PointerEvent<SVGSVGElement>) => {
    if (dragIdx === null || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 520;
    const sy = ((e.clientY - rect.top) / rect.height) * 380;
    const gx = Math.max(0, Math.min(7, Math.round((sx - PAD_L) / CELL)));
    const gy = Math.max(0, Math.min(5, Math.round((380 - PAD_B - sy) / CELL)));
    setVerts((prev) => prev.map((v, i) => (i === dragIdx ? {x: gx, y: gy} : v)));
  };

  const loadPreset = (next: PolyPreset) => {
    setPreset(next);
    setVerts(POLY_PRESETS[next].verts.map((v) => ({...v})));
  };

  const stage2D = (
    <svg
      ref={svgRef}
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px] select-none touch-none"
      onPointerMove={handleMove}
      onPointerUp={() => setDragIdx(null)}
      onPointerLeave={() => setDragIdx(null)}
      role="img"
      aria-label="Interactive Pick's theorem polygon on Z^2"
    >
      {/* Lattice dots */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((x) =>
        [0, 1, 2, 3, 4, 5].map((y) => {
          const p = toSvg2D({x, y});
          return <circle key={`${x}-${y}`} cx={p.x} cy={p.y} r="2.2" fill="#CBD5E1" />;
        }),
      )}

      {/* Polygon */}
      <polygon
        points={verts.map((v) => {
          const p = toSvg2D(v);
          return `${p.x},${p.y}`;
        }).join(' ')}
        fill={stats.selfIntersecting ? '#FEE2E2' : '#EFF6FF'}
        fillOpacity="0.7"
        stroke={stats.selfIntersecting ? '#B91C1C' : '#1D4ED8'}
        strokeWidth="2.4"
      />

      {/* Interior lattice points */}
      {stats.interior.map((v) => {
        const p = toSvg2D(v);
        return <circle key={`i-${v.x}-${v.y}`} cx={p.x} cy={p.y} r="5" fill="#047857" />;
      })}

      {/* Boundary lattice points */}
      {stats.boundary.map((v) => {
        const p = toSvg2D(v);
        return <circle key={`b-${v.x}-${v.y}`} cx={p.x} cy={p.y} r="4.5" fill="#B45309" />;
      })}

      {/* Draggable vertices */}
      {verts.map((v, idx) => {
        const p = toSvg2D(v);
        return (
          <circle
            key={`v-${idx}`}
            cx={p.x}
            cy={p.y}
            r="10"
            fill="#0F172A"
            stroke="#FFF"
            strokeWidth="2.5"
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragIdx(idx);
            }}
          />
        );
      })}
    </svg>
  );

  // Reeve tetrahedron 3D projection
  const rA = project3D(0, 0, 0, yaw);
  const rB = project3D(1, 0, 0, yaw);
  const rC = project3D(0, 1, 0, yaw);
  const rD = project3D(1, 1, reeveK, yaw);

  const stage3D = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="3D Reeve tetrahedron counterexample to Pick's theorem"
    >
      {/* Faces */}
      <polygon points={`${rA.x},${rA.y} ${rB.x},${rB.y} ${rD.x},${rD.y}`} fill="#DBEAFE" fillOpacity="0.45" stroke="#1D4ED8" strokeWidth="1.8" />
      <polygon points={`${rA.x},${rA.y} ${rC.x},${rC.y} ${rD.x},${rD.y}`} fill="#BFDBFE" fillOpacity="0.35" stroke="#1D4ED8" strokeWidth="1.8" />
      <polygon points={`${rB.x},${rB.y} ${rC.x},${rC.y} ${rD.x},${rD.y}`} fill="#93C5FD" fillOpacity="0.3" stroke="#1D4ED8" strokeWidth="1.8" />
      <polygon points={`${rA.x},${rA.y} ${rB.x},${rB.y} ${rC.x},${rC.y}`} fill="#FEF3C7" fillOpacity="0.55" stroke="#B45309" strokeWidth="2" />

      {/* 4 vertices only */}
      {[
        {p: rA, label: '(0,0,0)'},
        {p: rB, label: '(1,0,0)'},
        {p: rC, label: '(0,1,0)'},
        {p: rD, label: `(1,1,${reeveK})`},
      ].map((v, i) => (
        <g key={i}>
          <circle cx={v.p.x} cy={v.p.y} r="6.5" fill="#0F172A" stroke="#FFF" strokeWidth="2" />
          <text
            x={v.p.x + (i === 2 ? -56 : 10)}
            y={v.p.y + (i === 3 ? -8 : 16)}
            className="fill-slate-800 text-[11px] font-mono"
          >
            {v.label}
          </text>
        </g>
      ))}
    </svg>
  );

  const controls =
    mode === '2d' ? (
      <>
        <SegmentedOption
          label="Dimension"
          value={mode}
          onChange={setMode}
          options={[
            {value: '2d', label: '2D Pick'},
            {value: '3d', label: '3D Reeve'},
          ]}
        />
        <SegmentedOption
          label="Polygon preset"
          value={preset}
          onChange={loadPreset}
          options={[
            {value: 'simple', label: 'Simple'},
            {value: 'slanted', label: 'Slanted'},
            {value: 'bowtie', label: 'Bowtie'},
          ]}
        />
        <p className="text-xs text-slate-500 leading-relaxed">
          Drag any black corner to snap it onto <MathTex math="\mathbb{Z}^2" />. Watch Pick’s
          formula break immediately on the self-intersecting bowtie.
        </p>
      </>
    ) : (
      <>
        <SegmentedOption
          label="Dimension"
          value={mode}
          onChange={setMode}
          options={[
            {value: '2d', label: '2D Pick'},
            {value: '3d', label: '3D Reeve'},
          ]}
        />
        <SliderControl
          id="reeve-k"
          label={
            <>
              Height parameter <MathTex math="k" />
            </>
          }
          valueLabel={`k = ${reeveK}`}
          min={1}
          max={9}
          value={reeveK}
          onChange={setReeveK}
        />
        <SliderControl
          id="reeve-yaw"
          label="Orbit angle"
          valueLabel={`${yaw}°`}
          min={-60}
          max={90}
          value={yaw}
          onChange={setYaw}
        />
      </>
    );

  return (
    <VisualizerFrame
      stage={mode === '2d' ? stage2D : stage3D}
      controls={controls}
      onReset={() => {
        if (mode === '2d') loadPreset('simple');
        else {
          setReeveK(4);
          setYaw(36);
        }
      }}
      legend={
        mode === '2d' ? (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 inline-block" /> Interior (<MathTex math="i" />)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-700 inline-block" /> Boundary (<MathTex math="b" />)
            </span>
          </>
        ) : (
          <span>No interior or extra face lattice points exist for any integer k ≥ 1.</span>
        )
      }
      readouts={
        mode === '2d'
          ? [
              {label: 'Interior / Boundary', math: `i = ${stats.iCount},\\; b = ${stats.bCount}`},
              {label: 'Pick formula', math: `i + \\tfrac{b}{2} - 1 = ${stats.pickEstimate.toFixed(1)}`},
              {label: 'Exact shoelace area', math: `A = ${stats.area.toFixed(1)}`},
              {
                label: 'Validity',
                math: stats.selfIntersecting
                  ? '\\text{Self-intersecting (fails!)}'
                  : stats.matches
                    ? '\\text{Exact match}'
                    : '\\text{Mismatch}',
                tone: stats.matches ? 'good' : 'bad',
              },
            ]
          : [
              {label: 'Lattice points', math: 'i = 0,\\; b = 4 \\text{ (fixed!)}'},
              {
                label: (
                  <>
                    Volume <MathTex math="k/6" />
                  </>
                ),
                math: `\\operatorname{Vol}(T_{${reeveK}}) = \\frac{${reeveK}}{6} \\approx ${reeveVolume(reeveK).toFixed(3)}`,
                tone: 'warn',
              },
              {label: '3D Pick possible?', math: '\\text{No (unbounded gap)}', tone: 'bad'},
            ]
      }
    />
  );
}
