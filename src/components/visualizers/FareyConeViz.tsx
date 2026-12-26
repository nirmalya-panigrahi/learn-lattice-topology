import {useMemo, useState} from 'react';
import {det2, gcd, generateFareySequence} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SliderControl, VisualizerFrame} from './VisualizerFrame';

const PAD_L = 56;
const PAD_B = 42;
const SCALE = 58;

function toSvg(x: number, y: number) {
  return {x: PAD_L + x * SCALE, y: 380 - PAD_B - y * SCALE};
}

export function FareyConeViz() {
  const [orderN, setOrderN] = useState<number>(4);
  const [pairIdx, setPairIdx] = useState<number>(2);
  const [showShadow, setShowShadow] = useState<boolean>(true);

  const farey = useMemo(() => generateFareySequence(orderN), [orderN]);
  const safeIdx = Math.min(pairIdx, Math.max(0, farey.length - 2));
  const f1 = farey[safeIdx];
  const f2 = farey[safeIdx + 1];
  const v1 = {x: f1.den, y: f1.num};
  const v2 = {x: f2.den, y: f2.num};
  const mediant = {x: v1.x + v2.x, y: v1.y + v2.y};
  const area = Math.abs(det2(v1, v2));

  const p0 = toSvg(0, 0);
  const p1 = toSvg(v1.x, v1.y);
  const p2 = toSvg(v2.x, v2.y);
  const pm = toSvg(mediant.x, mediant.y);

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Farey neighbor coprime cone and mediant parallelogram"
    >
      {/* Lattice grid */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const vx = toSvg(i, 0).x;
        const hy = toSvg(0, i).y;
        return (
          <g key={i}>
            <line x1={vx} y1={16} x2={vx} y2={380 - PAD_B} stroke="#F1F5F9" strokeWidth="1" />
            {i <= 5 && <line x1={PAD_L} y1={hy} x2={500} y2={hy} stroke="#F1F5F9" strokeWidth="1" />}
          </g>
        );
      })}

      {/* Highlighted fundamental parallelogram */}
      <polygon
        points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${pm.x},${pm.y} ${p2.x},${p2.y}`}
        fill="#FEF3C7"
        fillOpacity="0.65"
        stroke="#B45309"
        strokeWidth="2"
      />

      {/* All Farey primitive rays */}
      {farey.map((f, idx) => {
        const end = toSvg(f.den * 1.15, f.num * 1.15);
        const isActive = idx === safeIdx || idx === safeIdx + 1;
        return (
          <line
            key={`${f.num}/${f.den}`}
            x1={p0.x}
            y1={p0.y}
            x2={end.x}
            y2={end.y}
            stroke={isActive ? '#1D4ED8' : '#CBD5E1'}
            strokeWidth={isActive ? 2.6 : 1.1}
          />
        );
      })}

      {/* Mediant diagonal */}
      <line
        x1={p0.x}
        y1={p0.y}
        x2={pm.x}
        y2={pm.y}
        stroke="#047857"
        strokeWidth="2"
        strokeDasharray="5 4"
      />

      {/* Grid dots (visible vs occluded) */}
      {[1, 2, 3, 4, 5, 6, 7].map((x) =>
        [0, 1, 2, 3, 4, 5].map((y) => {
          if (y > x) return null;
          const p = toSvg(x, y);
          const isVis = gcd(x, y) === 1;
          if (!isVis && !showShadow) return null;
          return (
            <circle
              key={`${x}-${y}`}
              cx={p.x}
              cy={p.y}
              r={isVis ? 4 : 3}
              fill={isVis ? '#0F172A' : '#CBD5E1'}
              stroke={isVis ? 'none' : '#94A3B8'}
              strokeWidth={isVis ? 0 : 1}
            />
          );
        }),
      )}

      {/* Origin & highlighted vertices */}
      <circle cx={p0.x} cy={p0.y} r="5" fill="#0F172A" />
      <circle cx={p1.x} cy={p1.y} r="6.5" fill="#1D4ED8" stroke="#FFF" strokeWidth="2" />
      <circle cx={p2.x} cy={p2.y} r="6.5" fill="#1D4ED8" stroke="#FFF" strokeWidth="2" />
      {pm.x <= 510 && pm.y >= 10 && (
        <g>
          <circle cx={pm.x} cy={pm.y} r="6" fill="#047857" stroke="#FFF" strokeWidth="2" />
          <text x={pm.x + 10} y={pm.y + 4} className="fill-emerald-800 text-[11px] font-mono">
            {mediant.y}/{mediant.x}
          </text>
        </g>
      )}
    </svg>
  );

  const controls = (
    <>
      <SliderControl
        id="farey-n"
        label={
          <>
            Farey order <MathTex math="N" />
          </>
        }
        valueLabel={
          <>
            <MathTex math={`F_{${orderN}}`} /> ({farey.length} terms)
          </>
        }
        min={1}
        max={6}
        value={orderN}
        onChange={(next) => {
          setOrderN(next);
          setPairIdx(0);
        }}
      />
      {farey.length >= 2 && (
        <SliderControl
          id="farey-pair"
          label="Adjacent cone pair"
          valueLabel={`${f1.num}/${f1.den} & ${f2.num}/${f2.den}`}
          min={0}
          max={Math.max(0, farey.length - 2)}
          value={safeIdx}
          onChange={setPairIdx}
        />
      )}
      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={showShadow}
          onChange={(e) => setShowShadow(e.target.checked)}
          className="rounded border-slate-300"
        />
        <span>
          Show occluded shadow points (<MathTex math="\gcd > 1" />)
        </span>
      </label>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setOrderN(4);
        setPairIdx(2);
        setShowShadow(true);
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-700 inline-block" /> Neighbor vectors
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 inline-block" /> Mediant <MathTex math="v_1 + v_2" />
          </span>
        </>
      }
      readouts={[
        {label: 'Neighbor pair', math: `\\frac{${f1.num}}{${f1.den}} < \\frac{${f2.num}}{${f2.den}}`},
        {
          label: 'Determinant',
          math: `${f2.num}\\cdot${f1.den} - ${f1.num}\\cdot${f2.den} = ${area}`,
          tone: area === 1 ? 'good' : 'bad',
        },
        {label: 'Mediant vector', math: `\\frac{${mediant.y}}{${mediant.x}} \\leftrightarrow (${mediant.x}, ${mediant.y})`},
      ]}
    />
  );
}
