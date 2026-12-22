import {useMemo, useState} from 'react';
import {
  areFordCirclesTangent,
  fordCircle,
  generateFareySequence,
} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SliderControl, VisualizerFrame} from './VisualizerFrame';

const BASE_Y = 328;
const LEFT_X = 48;
const WIDTH = 424;

export function FordCirclesViz() {
  const [maxQ, setMaxQ] = useState<number>(6);
  const [zoom, setZoom] = useState<number>(1.0);
  const [target, setTarget] = useState<number>(0.618); // golden ratio - 1
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const circles = useMemo(() => {
    return generateFareySequence(maxQ).map((f) => ({f, c: fordCircle(f)}));
  }, [maxQ]);

  const span = 1 / zoom;
  const xMin = Math.max(0, Math.min(1 - span, target - span / 2));
  const xMax = xMin + span;
  const scale = WIDTH / span;

  const toX = (x: number) => LEFT_X + (x - xMin) * scale;
  const toY = (y: number) => BASE_Y - y * scale;

  const active = circles[Math.min(selectedIdx, circles.length - 1)];
  const tangentList = circles.filter(
    (other) =>
      other.f.num !== active.f.num || other.f.den !== active.f.den
        ? areFordCirclesTangent(active.f, other.f)
        : false,
  );

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Ford circles tangency diagram on [0, 1]"
    >
      <defs>
        <clipPath id="ford-clip">
          <rect x={LEFT_X - 4} y="16" width={WIDTH + 8} height={BASE_Y - 10} />
        </clipPath>
      </defs>

      {/* Baseline y = 0 */}
      <line x1={LEFT_X - 8} y1={BASE_Y} x2={LEFT_X + WIDTH + 8} y2={BASE_Y} stroke="#0F172A" strokeWidth="1.8" />

      {/* Target irrational vertical guide */}
      <line
        x1={toX(target)}
        y1={20}
        x2={toX(target)}
        y2={BASE_Y}
        stroke="#B91C1C"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <text x={toX(target)} y={32} textAnchor="middle" className="fill-red-700 text-[10px] font-mono">
        α = {target.toFixed(3)}
      </text>

      <g clipPath="url(#ford-clip)">
        {circles.map((item, idx) => {
          const isSelected = item.f.num === active.f.num && item.f.den === active.f.den;
          const isTangent = areFordCirclesTangent(active.f, item.f);
          const cx = toX(item.c.cx);
          const cy = toY(item.c.cy);
          const r = item.c.r * scale;
          if (cx + r < LEFT_X - 10 || cx - r > LEFT_X + WIDTH + 10) return null;
          return (
            <g
              key={`${item.f.num}/${item.f.den}`}
              className="cursor-pointer"
              onClick={() => setSelectedIdx(idx)}
            >
              <circle
                cx={cx}
                cy={cy}
                r={Math.max(1.5, r)}
                fill={isSelected ? '#1D4ED8' : isTangent ? '#047857' : '#EFF6FF'}
                fillOpacity={isSelected ? 0.25 : isTangent ? 0.2 : 0.7}
                stroke={isSelected ? '#1D4ED8' : isTangent ? '#047857' : '#64748B'}
                strokeWidth={isSelected || isTangent ? 2.2 : 1.1}
              />
              {r >= 15 && (
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  className="fill-slate-900 text-[11px] font-mono pointer-events-none"
                >
                  {item.f.num}/{item.f.den}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Axis ticks */}
      {[xMin, (xMin + xMax) / 2, xMax].map((t, i) => (
        <text
          key={i}
          x={toX(t)}
          y={BASE_Y + 20}
          textAnchor="middle"
          className="fill-slate-500 text-[11px] font-mono"
        >
          {t.toFixed(2)}
        </text>
      ))}
    </svg>
  );

  const controls = (
    <>
      <SliderControl
        id="ford-q"
        label={
          <>
            Max denominator <MathTex math="Q" />
          </>
        }
        valueLabel={`Q = ${maxQ} (${circles.length} circles)`}
        min={2}
        max={8}
        value={maxQ}
        onChange={(next) => {
          setMaxQ(next);
          setSelectedIdx(0);
        }}
      />
      <SliderControl
        id="ford-target"
        label={
          <>
            Target <MathTex math="\alpha" />
          </>
        }
        valueLabel={target.toFixed(3)}
        min={0.1}
        max={0.9}
        step={0.002}
        value={target}
        onChange={setTarget}
      />
      <SliderControl
        id="ford-zoom"
        label="Interval zoom"
        valueLabel={`${zoom.toFixed(1)}×`}
        min={1}
        max={4}
        step={0.2}
        value={zoom}
        onChange={setZoom}
      />
      <p className="text-xs text-slate-500 leading-relaxed">
        Click any Ford circle to highlight every tangent Farey neighbor satisfying{' '}
        <MathTex math="|p_1 q_2 - p_2 q_1| = 1" />.
      </p>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setMaxQ(6);
        setZoom(1.0);
        setTarget(0.618);
        setSelectedIdx(0);
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-100 border border-blue-700 inline-block" /> Selected circle
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-700 inline-block" /> Tangent neighbor
          </span>
        </>
      }
      readouts={[
        {label: 'Selected C(p/q)', math: `C\\!\\left(\\frac{${active.f.num}}{${active.f.den}}\\right)`},
        {label: 'Radius r = 1/(2q²)', math: `\\frac{1}{${2 * active.f.den * active.f.den}} \\approx ${active.c.r.toFixed(4)}`},
        {
          label: 'Tangent neighbors shown',
          math: `${tangentList.length} \\;\\;\\bigl(|p_1q_2-p_2q_1|=1\\bigr)`,
          tone: 'good',
        },
      ]}
    />
  );
}
