import {useState} from 'react';
import {unimodularInverse2} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {VisualizerFrame} from './VisualizerFrame';

const CELL = 46;
const CX = 260;
const CY = 190;

function toSvg(x: number, y: number) {
  return {x: CX + x * CELL, y: CY - y * CELL};
}

export function UnimodularBasisViz() {
  const [mat, setMat] = useState<[number, number, number, number]>([1, 0, 0, 1]);
  // Columns: v1 = (a, c), v2 = (b, d)
  const [a, b, c, d] = mat;
  const v1 = {x: a, y: c};
  const v2 = {x: b, y: d};
  const info = unimodularInverse2(a, b, c, d);

  const p0 = toSvg(0, 0);
  const p1 = toSvg(v1.x, v1.y);
  const p2 = toSvg(v2.x, v2.y);
  const p3 = toSvg(v1.x + v2.x, v1.y + v2.y);

  const generatedDots: Array<{x: number; y: number}> = [];
  if (Math.abs(info.det) > 0) {
    for (let i = -5; i <= 5; i++) {
      for (let j = -5; j <= 5; j++) {
        const x = i * v1.x + j * v2.x;
        const y = i * v1.y + j * v2.y;
        if (Math.abs(x) <= 5 && Math.abs(y) <= 4) {
          generatedDots.push({x, y});
        }
      }
    }
  } else {
    for (let i = -5; i <= 5; i++) {
      const x = i * (v1.x || v2.x);
      const y = i * (v1.y || v2.y);
      if (Math.abs(x) <= 5 && Math.abs(y) <= 4) {
        generatedDots.push({x, y});
      }
    }
  }

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="SL_2(Z) unimodular basis transformation and generated sublattice"
    >
      {/* Standard Z^2 grid dots (subtle) */}
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) =>
        [-3, -2, -1, 0, 1, 2, 3].map((y) => {
          const p = toSvg(x, y);
          return <circle key={`g-${x}-${y}`} cx={p.x} cy={p.y} r="2.2" fill="#CBD5E1" />;
        }),
      )}

      {/* Fundamental parallelogram */}
      <polygon
        points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p3.x},${p3.y} ${p2.x},${p2.y}`}
        fill={info.valid ? '#DBEAFE' : '#FEE2E2'}
        fillOpacity="0.55"
        stroke={info.valid ? '#1D4ED8' : '#B91C1C'}
        strokeWidth="2"
      />

      {/* Generated sublattice points */}
      {generatedDots.map((pt, idx) => {
        const p = toSvg(pt.x, pt.y);
        return <circle key={`s-${idx}`} cx={p.x} cy={p.y} r="3.6" fill={info.valid ? '#047857' : '#B91C1C'} />;
      })}

      {/* Vectors v1 and v2 */}
      <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#1D4ED8" strokeWidth="3.2" strokeLinecap="round" />
      <line x1={p0.x} y1={p0.y} x2={p2.x} y2={p2.y} stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx={p1.x} cy={p1.y} r="5.5" fill="#1D4ED8" stroke="#FFF" strokeWidth="1.5" />
      <circle cx={p2.x} cy={p2.y} r="5.5" fill="#B45309" stroke="#FFF" strokeWidth="1.5" />
      <circle cx={p0.x} cy={p0.y} r="4.5" fill="#0F172A" />
    </svg>
  );

  const btn =
    'px-2.5 py-2 text-xs font-medium bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-md transition-colors cursor-pointer';

  const controls = (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={btn} onClick={() => setMat([a + b, b, c + d, d])}>
          <MathTex math="v_1 \leftarrow v_1 + v_2" />
        </button>
        <button type="button" className={btn} onClick={() => setMat([a - b, b, c - d, d])}>
          <MathTex math="v_1 \leftarrow v_1 - v_2" />
        </button>
        <button type="button" className={btn} onClick={() => setMat([a, b + a, c, d + c])}>
          <MathTex math="v_2 \leftarrow v_2 + v_1" />
        </button>
        <button type="button" className={btn} onClick={() => setMat([b, a, d, c])}>
          Swap (det −1)
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          className="px-2.5 py-2 text-xs font-medium bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 rounded-md transition-colors cursor-pointer"
          onClick={() => setMat([2, 0, 0, 1])}
        >
          Index-2 (<MathTex math="\det=2" />)
        </button>
        <button
          type="button"
          className="px-2.5 py-2 text-xs font-medium bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 rounded-md transition-colors cursor-pointer"
          onClick={() => setMat([1, 2, 1, 2])}
        >
          Singular (<MathTex math="\det=0" />)
        </button>
      </div>
    </div>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => setMat([1, 0, 0, 1])}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 inline-block" /> Full <MathTex math="\mathbb{Z}^2" /> hit
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Missed dot (sublattice)
          </span>
        </>
      }
      readouts={[
        {
          label: (
            <>
              Basis matrix <MathTex math="U" />
            </>
          ),
          math: `\\begin{pmatrix}${a} & ${b}\\\\ ${c} & ${d}\\end{pmatrix}`,
        },
        {
          label: 'Determinant',
          math: `\\det(U) = ${info.det}`,
          tone: info.valid ? 'good' : 'bad',
        },
        {
          label: (
            <>
              Spans full <MathTex math="\mathbb{Z}^2" />?
            </>
          ),
          math: info.valid
            ? info.det === 1
              ? '\\text{Yes } (\\mathrm{SL}_2(\\mathbb{Z}))'
              : '\\text{Yes } (\\text{reflected})'
            : info.det === 0
              ? '\\text{No (rank 1)}'
              : `\\text{No (index } ${Math.abs(info.det)}\\text{)}`,
          tone: info.valid ? 'good' : 'bad',
        },
      ]}
    />
  );
}
