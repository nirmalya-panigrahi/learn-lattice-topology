import {useMemo, useState} from 'react';
import {
  bodyBaseArea,
  isPointInSymmetricBody,
  type ConvexShape,
} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, SliderControl, VisualizerFrame} from './VisualizerFrame';

const CELL = 76;
const CX = 260;
const CY = 190;

function toSvg(x: number, y: number) {
  return {x: CX + x * CELL, y: CY - y * CELL};
}

export function MinkowskiBodyViz() {
  const [shape, setShape] = useState<ConvexShape>('parallelogram');
  const [scale, setScale] = useState<number>(1.0);
  const [boundary, setBoundary] = useState<'closed' | 'open'>('closed');
  const [shifted, setShifted] = useState<boolean>(false);

  const openBoundary = boundary === 'open';
  const shiftX = shifted ? 0.45 : 0;
  const area = bodyBaseArea(shape) * scale * scale;
  const threshold = 4; // 2^2 * det(Z^2)

  const witnesses = useMemo(() => {
    const found: Array<{x: number; y: number}> = [];
    for (let x = -3; x <= 3; x++) {
      for (let y = -3; y <= 3; y++) {
        if (x === 0 && y === 0) continue;
        if (isPointInSymmetricBody(x, y, shape, scale, openBoundary, shiftX)) {
          found.push({x, y});
        }
      }
    }
    return found;
  }, [shape, scale, openBoundary, shiftX]);

  const drawBody = () => {
    const props = {
      fill: '#1D4ED8',
      fillOpacity: 0.14,
      stroke: openBoundary ? '#B91C1C' : '#1D4ED8',
      strokeWidth: 2.5,
      strokeDasharray: openBoundary ? '6 5' : undefined,
    };

    if (shape === 'ellipse') {
      const c = toSvg(shiftX, 0);
      return <ellipse cx={c.x} cy={c.y} rx={1.35 * scale * CELL} ry={0.95 * scale * CELL} {...props} />;
    }

    if (shape === 'octagon') {
      const d = 0.55 * scale;
      const s = 1.0 * scale;
      const pts = [
        [d, s],
        [-d, s],
        [-s, d],
        [-s, -d],
        [-d, -s],
        [d, -s],
        [s, -d],
        [s, d],
      ]
        .map(([x, y]) => {
          const p = toSvg(x + shiftX, y);
          return `${p.x},${p.y}`;
        })
        .join(' ');
      return <polygon points={pts} {...props} />;
    }

    const p0 = toSvg(-scale + shiftX, scale);
    return (
      <rect
        x={p0.x}
        y={p0.y}
        width={2 * scale * CELL}
        height={2 * scale * CELL}
        {...props}
      />
    );
  };

  const witnessSet = new Set(witnesses.map((w) => `${w.x},${w.y}`));

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Minkowski convex body theorem visualizer on Z^2"
    >
      {/* Grid */}
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const vx = toSvg(i, 0).x;
        const hy = toSvg(0, i).y;
        return (
          <g key={i}>
            <line x1={vx} y1={10} x2={vx} y2={370} stroke={i === 0 ? '#CBD5E1' : '#F1F5F9'} strokeWidth={i === 0 ? 1.5 : 1} />
            <line x1={10} y1={hy} x2={510} y2={hy} stroke={i === 0 ? '#CBD5E1' : '#F1F5F9'} strokeWidth={i === 0 ? 1.5 : 1} />
          </g>
        );
      })}

      {drawBody()}

      {/* Center marker */}
      <circle cx={toSvg(shiftX, 0).x} cy={toSvg(shiftX, 0).y} r="3.5" fill="#1D4ED8" />

      {/* Lattice points */}
      {[-3, -2, -1, 0, 1, 2, 3].map((x) =>
        [-2, -1, 0, 1, 2].map((y) => {
          const p = toSvg(x, y);
          const isOrigin = x === 0 && y === 0;
          const isWitness = witnessSet.has(`${x},${y}`);
          return (
            <g key={`${x}-${y}`}>
              {isWitness && <circle cx={p.x} cy={p.y} r="10" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />}
              <circle
                cx={p.x}
                cy={p.y}
                r={isOrigin ? 5 : isWitness ? 4.5 : 2.8}
                fill={isOrigin ? '#0F172A' : isWitness ? '#047857' : '#64748B'}
              />
            </g>
          );
        }),
      )}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Body shape K"
        value={shape}
        onChange={setShape}
        options={[
          {value: 'parallelogram', label: 'Square'},
          {value: 'octagon', label: 'Octagon'},
          {value: 'ellipse', label: 'Ellipse'},
        ]}
      />
      <SliderControl
        id="minkowski-scale"
        label={
          <>
            Dilation <MathTex math="t" />
          </>
        }
        valueLabel={scale.toFixed(2)}
        min={0.5}
        max={1.4}
        step={0.02}
        value={scale}
        onChange={setScale}
      />
      <SegmentedOption
        label="Boundary"
        value={boundary}
        onChange={setBoundary}
        options={[
          {value: 'closed', label: 'Closed (compact)'},
          {value: 'open', label: 'Open'},
        ]}
      />
      <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={shifted}
          onChange={(e) => setShifted(e.target.checked)}
          className="rounded border-slate-300"
        />
        <span>Break central symmetry (shift center off origin)</span>
      </label>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setShape('parallelogram');
        setScale(1.0);
        setBoundary('closed');
        setShifted(false);
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-700 inline-block" /> Nonzero witness in <MathTex math="K" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 border-b-2 border-dashed border-red-700 inline-block" /> Open boundary
          </span>
        </>
      }
      readouts={[
        {label: 'Volume of K', math: `\\operatorname{vol}(K) = ${area.toFixed(2)}`},
        {label: 'Threshold 2²·det', math: `4\\det(\\mathbb{Z}^2) = ${threshold}.00`},
        {
          label: 'Nonzero lattice pts',
          math: `${witnesses.length} ${witnesses.length === 0 ? '\\text{ (none!)}' : '\\text{ found}'}`,
          tone: witnesses.length > 0 ? 'good' : 'bad',
        },
        {
          label: 'Hypotheses',
          math: shifted
            ? '\\text{symmetry broken}'
            : openBoundary
              ? '\\text{not compact}'
              : area >= threshold - 1e-6
                ? '\\text{all satisfied}'
                : '\\text{vol} < 4',
          tone: !shifted && !openBoundary && area >= threshold - 1e-6 ? 'good' : 'warn',
        },
      ]}
    />
  );
}
