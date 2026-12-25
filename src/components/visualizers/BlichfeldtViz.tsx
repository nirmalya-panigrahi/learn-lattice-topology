import {useMemo, useState} from 'react';
import {MathTex} from '../MathTex';
import {SegmentedOption, SliderControl, VisualizerFrame} from './VisualizerFrame';

const CELL = 76; // 1 lattice unit in px
const CX = 260;
const CY = 190;

function toSvg(x: number, y: number) {
  return {x: CX + x * CELL, y: CY - y * CELL};
}

export function BlichfeldtViz() {
  const [radius, setRadius] = useState<number>(0.72);
  const [shear, setShear] = useState<number>(0);
  const [foldMode, setFoldMode] = useState<'unfolded' | 'folded'>('unfolded');

  const areaS = Math.PI * radius * radius;
  const detLambda = 1; // unit shear preserves det = 1
  const guaranteed = areaS > detLambda;

  // Sample grid inside disk S to illustrate exact coset folding into F = [0,1)^2
  const foldedSamples = useMemo(() => {
    const step = 0.06;
    const buckets = new Map<string, number>();
    const pts: Array<{fx: number; fy: number; collide: boolean}> = [];
    const raw: Array<{fx: number; fy: number; key: string}> = [];

    for (let x = -radius; x <= radius; x += step) {
      for (let y = -radius; y <= radius; y += step) {
        if (x * x + y * y > radius * radius) continue;
        // Shift into sheared lattice coords: x = u + shear*v, y = v
        const v = y;
        const u = x - shear * y;
        const fu = ((u % 1) + 1) % 1;
        const fv = ((v % 1) + 1) % 1;
        const key = `${Math.floor(fu * 14)}:${Math.floor(fv * 14)}`;
        buckets.set(key, (buckets.get(key) ?? 0) + 1);
        raw.push({fx: fu + shear * fv, fy: fv, key});
      }
    }
    for (const item of raw) {
      pts.push({
        fx: item.fx,
        fy: item.fy,
        collide: (buckets.get(item.key) ?? 0) > 1,
      });
    }
    return pts;
  }, [radius, shear]);

  // Fundamental cell corners
  const f0 = toSvg(0, 0);
  const f1 = toSvg(1, 0);
  const f2 = toSvg(1 + shear, 1);
  const f3 = toSvg(shear, 1);

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Blichfeldt translation theorem showing coset folding into fundamental domain"
    >
      {/* Lattice grid lines */}
      {[-3, -2, -1, 0, 1, 2, 3].map((v) => {
        const a = toSvg(-4 + shear * v, v);
        const b = toSvg(4 + shear * v, v);
        return (
          <line key={`h-${v}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#E2E8F0" strokeWidth="1" />
        );
      })}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((u) => {
        const a = toSvg(u + shear * -3, -3);
        const b = toSvg(u + shear * 3, 3);
        return (
          <line key={`v-${u}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#E2E8F0" strokeWidth="1" />
        );
      })}

      {/* Fundamental domain F */}
      <polygon
        points={`${f0.x},${f0.y} ${f1.x},${f1.y} ${f2.x},${f2.y} ${f3.x},${f3.y}`}
        fill="#FEF3C7"
        fillOpacity="0.55"
        stroke="#B45309"
        strokeWidth="2"
      />

      {foldMode === 'unfolded' ? (
        <g>
          <circle
            cx={CX + 0.35 * CELL}
            cy={CY - 0.35 * CELL}
            r={radius * CELL}
            fill="#1D4ED8"
            fillOpacity="0.18"
            stroke="#1D4ED8"
            strokeWidth="2.4"
          />
          <text
            x={CX + 0.35 * CELL}
            y={CY - 0.35 * CELL}
            textAnchor="middle"
            className="fill-blue-800 text-[13px] font-semibold"
          >
            S
          </text>
        </g>
      ) : (
        <g>
          {foldedSamples.map((pt, idx) => {
            const p = toSvg(pt.fx, pt.fy);
            return (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={pt.collide ? 3.1 : 2.3}
                fill={pt.collide ? '#B91C1C' : '#1D4ED8'}
                fillOpacity={pt.collide ? 0.85 : 0.45}
              />
            );
          })}
        </g>
      )}

      {/* Lattice points */}
      {[-3, -2, -1, 0, 1, 2, 3].map((v) =>
        [-3, -2, -1, 0, 1, 2, 3].map((u) => {
          const p = toSvg(u + shear * v, v);
          if (p.x < 10 || p.x > 510 || p.y < 10 || p.y > 370) return null;
          return (
            <circle
              key={`${u}-${v}`}
              cx={p.x}
              cy={p.y}
              r={u === 0 && v === 0 ? 4.5 : 2.8}
              fill="#0F172A"
            />
          );
        }),
      )}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="View"
        value={foldMode}
        onChange={setFoldMode}
        options={[
          {value: 'unfolded', label: 'Original S'},
          {value: 'folded', label: 'Fold into F'},
        ]}
      />
      <SliderControl
        id="blichfeldt-radius"
        label={
          <>
            Disk radius <MathTex math="r" />
          </>
        }
        valueLabel={radius.toFixed(2)}
        min={0.35}
        max={1.15}
        step={0.01}
        value={radius}
        onChange={setRadius}
      />
      <SliderControl
        id="blichfeldt-shear"
        label={
          <>
            Basis shear <MathTex math="s" />
          </>
        }
        valueLabel={shear.toFixed(2)}
        min={-0.6}
        max={0.8}
        step={0.05}
        value={shear}
        onChange={setShear}
      />
      <p className="text-xs text-slate-500 leading-relaxed">
        Switch to <strong>Fold into F</strong> to slide every piece <MathTex math="S \cap (v + F)" />{' '}
        into the amber cell. Crimson dots mark points where two distinct parts of <MathTex math="S" /> collide!
      </p>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setRadius(0.72);
        setShear(0);
        setFoldMode('unfolded');
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 bg-amber-100 border border-amber-700 inline-block" /> Fundamental cell <MathTex math="F" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 inline-block" /> Collision (<MathTex math="x - y \in \Lambda \setminus \{0\}" />)
          </span>
        </>
      }
      readouts={[
        {label: 'Area of S', math: `\\operatorname{vol}(S) = ${areaS.toFixed(2)}`},
        {label: 'Covolume', math: `\\det(\\Lambda) = ${detLambda.toFixed(2)}`},
        {
          label: 'Hypothesis check',
          math: guaranteed
            ? '\\operatorname{vol}(S) > \\det(\\Lambda) \\text{ (collision)}'
            : '\\operatorname{vol}(S) \\le \\det(\\Lambda) \\text{ (not guaranteed)}',
          tone: guaranteed ? 'good' : 'warn',
        },
      ]}
    />
  );
}
