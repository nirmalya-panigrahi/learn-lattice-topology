import {useMemo, useState} from 'react';
import {crossingLemmaBound, crossingSampleStats} from '../../utils/graphMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, SliderControl, VisualizerFrame} from './VisualizerFrame';

type GraphChoice = 'k5' | 'k12' | 'k20';

const PRESETS: Record<GraphChoice, {label: string; v: number; e: number; cr: number; crExact: boolean}> = {
  k5: {label: 'K₅ (sparse)', v: 5, e: 10, cr: 1, crExact: true},
  k12: {label: 'K₁₂ (Euler wins)', v: 12, e: 66, cr: 150, crExact: true},
  k20: {label: 'K₂₀ (Lemma wins)', v: 20, e: 190, cr: 1620, crExact: false},
};

export function CrossingLemmaViz() {
  const [choice, setChoice] = useState<GraphChoice>('k20');
  const [p, setP] = useState<number>(0.42);

  const g = PRESETS[choice];
  const lemma = crossingLemmaBound(g.v, g.e);
  const optimalP = Math.min(1, (4 * g.v) / g.e);
  const stats = crossingSampleStats(g.v, g.e, g.cr, p);

  // Build curve points for p in [0.1, 1]
  const chart = useMemo(() => {
    const w = 440;
    const h = 220;
    const padL = 46;
    const padB = 34;
    const maxY = Math.max(g.e * 0.9, 3 * g.v);
    const sx = (val: number) => padL + val * w;
    const sy = (val: number) => 22 + h - (Math.max(-6, val) / maxY) * h;

    const lhsPts: string[] = [];
    const rhsPts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const pv = i / 40;
      const s = crossingSampleStats(g.v, g.e, g.cr, pv);
      lhsPts.push(`${sx(pv).toFixed(1)},${sy(s.lhs).toFixed(1)}`);
      rhsPts.push(`${sx(pv).toFixed(1)},${sy(Math.max(0, s.rhs)).toFixed(1)}`);
    }
    return {w, h, padL, padB, sx, sy, lhsPts: lhsPts.join(' '), rhsPts: rhsPts.join(' ')};
  }, [g]);

  const stage = (
    <svg
      viewBox="0 0 520 300"
      className="w-full h-auto max-h-[380px]"
      role="img"
      aria-label="Expected subsampled edges minus crossings versus planar Euler limit"
    >
      {/* Axes */}
      <line x1={chart.padL} y1={22} x2={chart.padL} y2={242} stroke="#CBD5E1" strokeWidth="1.5" />
      <line
        x1={chart.padL}
        y1={242}
        x2={chart.padL + chart.w}
        y2={242}
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />

      {/* Horizontal grid */}
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={chart.padL}
          y1={242 - t * chart.h}
          x2={chart.padL + chart.w}
          y2={242 - t * chart.h}
          stroke="#F1F5F9"
          strokeWidth="1"
        />
      ))}

      {/* Optimal p vertical marker */}
      <line
        x1={chart.sx(optimalP)}
        y1={22}
        x2={chart.sx(optimalP)}
        y2={242}
        stroke="#047857"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x={chart.sx(optimalP)}
        y={15}
        textAnchor="middle"
        className="fill-emerald-700 text-[11px] font-mono"
      >
        p* = 4V/E = {optimalP.toFixed(2)}
      </text>

      {/* Current p line */}
      <line
        x1={chart.sx(p)}
        y1={22}
        x2={chart.sx(p)}
        y2={242}
        stroke="#94A3B8"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* Curves */}
      <polyline points={chart.rhsPts} fill="none" stroke="#B91C1C" strokeWidth="2.4" />
      <polyline points={chart.lhsPts} fill="none" stroke="#1D4ED8" strokeWidth="2.6" />

      {/* Current points */}
      <circle cx={chart.sx(p)} cy={chart.sy(stats.lhs)} r="5.5" fill="#1D4ED8" stroke="#FFF" strokeWidth="2" />
      <circle
        cx={chart.sx(p)}
        cy={chart.sy(Math.max(0, stats.rhs))}
        r="5.5"
        fill="#B91C1C"
        stroke="#FFF"
        strokeWidth="2"
      />

      {/* Axis labels */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <text
          key={t}
          x={chart.sx(t)}
          y={260}
          textAnchor="middle"
          className="fill-slate-500 text-[10px] font-mono"
        >
          {t.toFixed(2)}
        </text>
      ))}
      <text x={chart.padL + chart.w / 2} y={282} textAnchor="middle" className="fill-slate-700 text-[12px]">
        Sampling probability p
      </text>
      <text
        x="16"
        y="135"
        textAnchor="middle"
        transform="rotate(-90 16 135)"
        className="fill-slate-700 text-[11px]"
      >
        Expected value
      </text>
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Sample graph"
        value={choice}
        onChange={(next) => {
          setChoice(next);
          setP(Math.min(1, (4 * PRESETS[next].v) / PRESETS[next].e));
        }}
        options={[
          {value: 'k5', label: 'K₅'},
          {value: 'k12', label: 'K₁₂'},
          {value: 'k20', label: 'K₂₀'},
        ]}
      />
      <SliderControl
        id="crossing-p"
        label={
          <>
            Probability <MathTex math="p" />
          </>
        }
        valueLabel={p.toFixed(2)}
        min={0.1}
        max={1}
        step={0.01}
        value={p}
        onChange={setP}
      />
      <button
        type="button"
        onClick={() => setP(Number(optimalP.toFixed(2)))}
        className="w-full py-2 px-3 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
      >
        Jump to optimal <MathTex math="p^* = 4V/E" />
      </button>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setChoice('k20');
        setP(0.42);
      }}
      caption="On K₁₂ Euler (36) beats Lemma (31.2); on K₂₀ Lemma (267.9) beats Euler (136)"
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-blue-700 inline-block" /> <MathTex math="p^2E - p^4\operatorname{cr}" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-red-700 inline-block" /> <MathTex math="3pV - 6" />
          </span>
        </>
      }
      readouts={[
        {label: 'Edge/Vertex ratio', math: `E/V = ${lemma.ratio.toFixed(2)}`},
        {
          label: 'Regime check',
          math: lemma.applicable ? 'E \\ge 4V \\text{ (valid)}' : 'E < 4V \\text{ (too sparse)}',
          tone: lemma.applicable ? 'good' : 'bad',
        },
        {label: 'Expected E[Eₚ - cr]', math: stats.lhs.toFixed(2)},
        {label: 'Expected planar cap', math: Math.max(0, stats.rhs).toFixed(2)},
        {
          label: 'Lemma lower bound',
          math: `\\frac{E^3}{64V^2} = ${lemma.bound.toFixed(2)}`,
          tone: !lemma.applicable ? 'warn' : lemma.bound > lemma.eulerLower ? 'good' : 'warn',
        },
        {label: 'Euler lower bound', math: `E - 3V + 6 = ${lemma.eulerLower}`},
        {
          label: g.crExact ? 'Exact cr(G)' : 'Known upper Z(20)',
          math: g.crExact ? `\\operatorname{cr} = ${g.cr}` : `\\operatorname{cr} \\le ${g.cr}`,
        },
      ]}
    />
  );
}
