import {ChevronRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {lagrangeGaussTrace, norm2, type Vec2} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, VisualizerFrame} from './VisualizerFrame';

type StartId = 'skew' | 'steep' | 'hex';

const STARTS: Record<StartId, {label: string; v1: Vec2; v2: Vec2}> = {
  skew: {label: 'Skewed', v1: {x: 3, y: 1}, v2: {x: 5, y: 2}},
  steep: {label: 'Long v₁', v1: {x: 4, y: 1}, v2: {x: 1, y: 1}},
  hex: {label: 'Near-hex', v1: {x: 2, y: 0}, v2: {x: 3, y: 2}},
};

const CELL = 46;
const CX = 240;
const CY = 215;

function toSvg(v: Vec2) {
  return {x: CX + v.x * CELL, y: CY - v.y * CELL};
}

export function LagrangeGaussViz() {
  const [startId, setStartId] = useState<StartId>('skew');
  const [stepIdx, setStepIdx] = useState<number>(0);

  const trace = useMemo(
    () => lagrangeGaussTrace(STARTS[startId].v1, STARTS[startId].v2),
    [startId],
  );
  const safeIdx = Math.min(stepIdx, trace.length - 1);
  const cur = trace[safeIdx];

  const o = toSvg({x: 0, y: 0});
  const p1 = toSvg(cur.v1);
  const p2 = toSvg(cur.v2);
  const sum = toSvg({x: cur.v1.x + cur.v2.x, y: cur.v1.y + cur.v2.y});

  // 60° - 120° cone fan around v1 direction
  const baseAngle = Math.atan2(-cur.v1.y, cur.v1.x);
  const a1 = baseAngle - (60 * Math.PI) / 180;
  const a2 = baseAngle - (120 * Math.PI) / 180;
  const R = 140;
  const fanPath = `M ${o.x} ${o.y} L ${o.x + R * Math.cos(a1)} ${o.y + R * Math.sin(a1)} A ${R} ${R} 0 0 0 ${o.x + R * Math.cos(a2)} ${o.y + R * Math.sin(a2)} Z`;

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="2D Lagrange-Gauss lattice basis reduction"
    >
      {/* Lattice dots */}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) =>
        [-3, -2, -1, 0, 1, 2, 3, 4].map((y) => {
          const p = toSvg({x, y});
          return <circle key={`${x}-${y}`} cx={p.x} cy={p.y} r="2" fill="#CBD5E1" />;
        }),
      )}

      {/* 60 - 120 degree reduction window */}
      <path d={fanPath} fill="#D1FAE5" fillOpacity="0.45" stroke="#047857" strokeWidth="1" strokeDasharray="4 4" />

      {/* Fundamental parallelogram */}
      <polygon
        points={`${o.x},${o.y} ${p1.x},${p1.y} ${sum.x},${sum.y} ${p2.x},${p2.y}`}
        fill="#EFF6FF"
        fillOpacity="0.55"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />

      {/* Vectors */}
      <line x1={o.x} y1={o.y} x2={p1.x} y2={p1.y} stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={o.x} y1={o.y} x2={p2.x} y2={p2.y} stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />

      <circle cx={p1.x} cy={p1.y} r="6" fill="#1D4ED8" stroke="#FFF" strokeWidth="1.5" />
      <circle cx={p2.x} cy={p2.y} r="6" fill="#B45309" stroke="#FFF" strokeWidth="1.5" />
      <circle cx={o.x} cy={o.y} r="4.5" fill="#0F172A" />

      <text x={p1.x + 8} y={p1.y + 4} className="fill-blue-800 text-[12px] font-mono font-medium">
        v₁({cur.v1.x},{cur.v1.y})
      </text>
      <text x={p2.x + 8} y={p2.y - 6} className="fill-amber-800 text-[12px] font-mono font-medium">
        v₂({cur.v2.x},{cur.v2.y})
      </text>
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Starting basis"
        value={startId}
        onChange={(next) => {
          setStartId(next);
          setStepIdx(0);
        }}
        options={[
          {value: 'skew', label: 'Skewed'},
          {value: 'steep', label: 'Long v₁'},
          {value: 'hex', label: 'Near-hex'},
        ]}
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setStepIdx((i) => Math.min(trace.length - 1, i + 1))}
          disabled={safeIdx >= trace.length - 1}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-500 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          Step forward <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="text-xs text-slate-600 bg-slate-50 px-3 py-2.5 rounded-lg border border-slate-100">
        Step {safeIdx + 1} of {trace.length}: <span className="font-medium text-slate-900">{cur.action}</span>
      </div>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => setStepIdx(0)}
      legend={
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 bg-emerald-100 border border-emerald-700 inline-block" /> Target{' '}
          <MathTex math="60^\circ \le \varphi \le 120^\circ" /> cone
        </span>
      }
      readouts={[
        {label: 'Vector norms', math: `\\|v_1\\| = ${norm2(cur.v1).toFixed(2)},\\; \\|v_2\\| = ${norm2(cur.v2).toFixed(2)}`},
        {
          label: 'Angle φ',
          math: `${cur.angleDeg.toFixed(1)}^\\circ`,
          tone: cur.angleDeg >= 60 - 0.1 && cur.angleDeg <= 120 + 0.1 ? 'good' : 'warn',
        },
        {
          label: 'Status',
          math: cur.reduced ? '\\text{Gauss-reduced!}' : '\\text{Keep reducing}',
          tone: cur.reduced ? 'good' : 'warn',
        },
      ]}
    />
  );
}
