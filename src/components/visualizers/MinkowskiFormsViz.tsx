import {useState} from 'react';
import {findLinearFormWitness, linearFormDet} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SliderControl, VisualizerFrame} from './VisualizerFrame';

const CELL = 52;
const CX = 260;
const CY = 190;

function toSvg(x: number, y: number) {
  return {x: CX + x * CELL, y: CY - y * CELL};
}

export function MinkowskiFormsViz() {
  const [skew, setSkew] = useState<number>(0.45);
  const [c1, setC1] = useState<number>(1.0);
  const [lockProd, setLockProd] = useState<boolean>(true);
  const [freeC2, setFreeC2] = useState<number>(1.2);

  // L1 = x - skew*y, L2 = 0.25x + y  => |det(L)| = |1 + 0.25*skew|
  const a = 1;
  const b = -skew;
  const c = 0.25;
  const d = 1;
  const detL = linearFormDet(a, b, c, d);
  const c2 = lockProd ? detL / c1 : freeC2;

  // Inverse of [[a, b], [c, d]] to draw corners (±c1, ±c2)
  const rawDet = a * d - b * c;
  const inv = (u: number, v: number) => ({
    x: (d * u - b * v) / rawDet,
    y: (-c * u + a * v) / rawDet,
  });

  const corners = [
    inv(c1, c2),
    inv(-c1, c2),
    inv(-c1, -c2),
    inv(c1, -c2),
  ].map((p) => toSvg(p.x, p.y));

  const witness = findLinearFormWitness(a, b, c, d, c1, c2, 5);
  const prod = c1 * c2;
  const satisfies = prod >= detL - 1e-6;

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Minkowski linear forms constraint parallelepiped"
    >
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => {
        const vx = toSvg(i, 0).x;
        const hy = toSvg(0, i).y;
        return (
          <g key={i}>
            <line x1={vx} y1={10} x2={vx} y2={370} stroke={i === 0 ? '#CBD5E1' : '#F1F5F9'} strokeWidth={i === 0 ? 1.5 : 1} />
            <line x1={10} y1={hy} x2={510} y2={hy} stroke={i === 0 ? '#CBD5E1' : '#F1F5F9'} strokeWidth={i === 0 ? 1.5 : 1} />
          </g>
        );
      })}

      <polygon
        points={corners.map((p) => `${p.x},${p.y}`).join(' ')}
        fill="#1D4ED8"
        fillOpacity="0.14"
        stroke="#1D4ED8"
        strokeWidth="2.3"
      />

      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((x) =>
        [-3, -2, -1, 0, 1, 2, 3].map((y) => {
          const p = toSvg(x, y);
          const isOrigin = x === 0 && y === 0;
          const isWitness = witness && witness.x === x && witness.y === y;
          const isOpp = witness && witness.x === -x && witness.y === -y;
          return (
            <g key={`${x}-${y}`}>
              {(isWitness || isOpp) && (
                <circle cx={p.x} cy={p.y} r="9" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={isOrigin ? 4.5 : isWitness || isOpp ? 4 : 2.5}
                fill={isOrigin ? '#0F172A' : isWitness || isOpp ? '#047857' : '#64748B'}
              />
            </g>
          );
        }),
      )}
    </svg>
  );

  const controls = (
    <>
      <SliderControl
        id="forms-skew"
        label="Form skew"
        valueLabel={skew.toFixed(2)}
        min={-1.2}
        max={1.2}
        step={0.05}
        value={skew}
        onChange={setSkew}
      />
      <SliderControl
        id="forms-c1"
        label={
          <>
            Bound <MathTex math="c_1" />
          </>
        }
        valueLabel={c1.toFixed(2)}
        min={0.4}
        max={2.4}
        step={0.05}
        value={c1}
        onChange={setC1}
      />
      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={lockProd}
          onChange={(e) => setLockProd(e.target.checked)}
          className="rounded border-slate-300"
        />
        <span>
          Lock <MathTex math="c_1 c_2 = |\det(L)|" />
        </span>
      </label>
      {!lockProd && (
        <SliderControl
          id="forms-c2"
          label={
            <>
              Bound <MathTex math="c_2" />
            </>
          }
          valueLabel={freeC2.toFixed(2)}
          min={0.35}
          max={2.2}
          step={0.05}
          value={freeC2}
          onChange={setFreeC2}
        />
      )}
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setSkew(0.45);
        setC1(1.0);
        setLockProd(true);
        setFreeC2(1.2);
      }}
      legend={
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-700 inline-block" /> Witness pair{' '}
          <MathTex math="\pm x \in \mathbb{Z}^2" />
        </span>
      }
      readouts={[
        {label: 'Determinant', math: `|\\det(L)| = ${detL.toFixed(2)}`},
        {label: 'Bounds', math: `c_1 = ${c1.toFixed(2)},\\; c_2 = ${c2.toFixed(2)}`},
        {
          label: 'Product check',
          math: `c_1 c_2 = ${prod.toFixed(2)} ${satisfies ? '\\ge |\\det(L)|' : '< |\\det(L)|'}`,
          tone: satisfies ? 'good' : 'warn',
        },
        {
          label: 'Shortest witness',
          math: witness ? `(${witness.x}, ${witness.y})` : '\\text{none in } [-5,5]^2',
          tone: witness ? 'good' : 'bad',
        },
      ]}
    />
  );
}
