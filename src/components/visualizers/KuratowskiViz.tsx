import {useState} from 'react';
import {MathTex} from '../MathTex';
import {SegmentedOption, VisualizerFrame} from './VisualizerFrame';

type KuratowskiMode = 'k5' | 'k33' | 'petersen';
type ViewStep = 'original' | 'branch' | 'contracted';

const OUTER_R = 135;
const INNER_R = 65;

const PETERSEN_OUTER = [0, 1, 2, 3, 4].map((i) => ({
  x: 260 + OUTER_R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
  y: 190 + OUTER_R * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
}));
const PETERSEN_INNER = [0, 1, 2, 3, 4].map((i) => ({
  x: 260 + INNER_R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
  y: 190 + INNER_R * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
}));

const BRANCH_COLORS = ['#1D4ED8', '#047857', '#B45309', '#B91C1C', '#6D28D9'];

export function KuratowskiViz() {
  const [mode, setMode] = useState<KuratowskiMode>('petersen');
  const [step, setStep] = useState<ViewStep>('branch');

  const renderK5 = () => {
    const pts = [0, 1, 2, 3, 4].map((i) => ({
      x: 260 + 125 * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
      y: 190 + 125 * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
    }));
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < 5; i++) {
      for (let j = i + 1; j < 5; j++) edges.push([i, j]);
    }
    return (
      <>
        {edges.map(([u, v], idx) => (
          <line
            key={idx}
            x1={pts[u].x}
            y1={pts[u].y}
            x2={pts[v].x}
            y2={pts[v].y}
            stroke={u === 1 && v === 4 ? '#B91C1C' : '#334155'}
            strokeWidth={u === 1 && v === 4 ? 2.8 : 2}
          />
        ))}
        {pts.map((p, i) => (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            <circle
              r="16"
              fill={step === 'original' ? '#0F172A' : BRANCH_COLORS[i]}
              stroke="#FFF"
              strokeWidth="2.5"
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[12px] font-mono">
              {i + 1}
            </text>
          </g>
        ))}
      </>
    );
  };

  const renderK33 = () => {
    const left = [95, 190, 285].map((y) => ({x: 150, y}));
    const right = [95, 190, 285].map((y) => ({x: 370, y}));
    return (
      <>
        {left.map((l, i) =>
          right.map((r, j) => (
            <line
              key={`${i}-${j}`}
              x1={l.x}
              y1={l.y}
              x2={r.x}
              y2={r.y}
              stroke={i === 1 && j === 1 ? '#B91C1C' : '#475569'}
              strokeWidth={i === 1 && j === 1 ? 2.8 : 1.9}
            />
          )),
        )}
        {left.map((p, i) => (
          <g key={`l-${i}`} transform={`translate(${p.x},${p.y})`}>
            <circle
              r="16"
              fill={step === 'original' ? '#0F172A' : '#1D4ED8'}
              stroke="#FFF"
              strokeWidth="2.5"
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[11px] font-mono">
              A{i + 1}
            </text>
          </g>
        ))}
        {right.map((p, i) => (
          <g key={`r-${i}`} transform={`translate(${p.x},${p.y})`}>
            <circle
              r="16"
              fill={step === 'original' ? '#0F172A' : '#B45309'}
              stroke="#FFF"
              strokeWidth="2.5"
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[11px] font-mono">
              B{i + 1}
            </text>
          </g>
        ))}
      </>
    );
  };

  const renderPetersen = () => {
    const outerEdges: Array<[number, number]> = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ];
    const innerEdges: Array<[number, number]> = [
      [0, 2],
      [2, 4],
      [4, 1],
      [1, 3],
      [3, 0],
    ];

    if (step === 'contracted') {
      return renderK5();
    }

    return (
      <>
        {outerEdges.map(([u, v]) => (
          <line
            key={`o-${u}-${v}`}
            x1={PETERSEN_OUTER[u].x}
            y1={PETERSEN_OUTER[u].y}
            x2={PETERSEN_OUTER[v].x}
            y2={PETERSEN_OUTER[v].y}
            stroke="#334155"
            strokeWidth="2"
          />
        ))}
        {innerEdges.map(([u, v]) => (
          <line
            key={`i-${u}-${v}`}
            x1={PETERSEN_INNER[u].x}
            y1={PETERSEN_INNER[u].y}
            x2={PETERSEN_INNER[v].x}
            y2={PETERSEN_INNER[v].y}
            stroke="#64748B"
            strokeWidth="1.9"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={`s-${i}`}
            x1={PETERSEN_OUTER[i].x}
            y1={PETERSEN_OUTER[i].y}
            x2={PETERSEN_INNER[i].x}
            y2={PETERSEN_INNER[i].y}
            stroke={step === 'branch' ? BRANCH_COLORS[i] : '#334155'}
            strokeWidth={step === 'branch' ? 5 : 2}
            strokeLinecap="round"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`nodes-${i}`}>
            <circle
              cx={PETERSEN_OUTER[i].x}
              cy={PETERSEN_OUTER[i].y}
              r="11"
              fill={step === 'branch' ? BRANCH_COLORS[i] : '#0F172A'}
              stroke="#FFF"
              strokeWidth="2"
            />
            <circle
              cx={PETERSEN_INNER[i].x}
              cy={PETERSEN_INNER[i].y}
              r="11"
              fill={step === 'branch' ? BRANCH_COLORS[i] : '#0F172A'}
              stroke="#FFF"
              strokeWidth="2"
            />
          </g>
        ))}
      </>
    );
  };

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Kuratowski obstruction and Petersen minor contraction diagram"
    >
      {mode === 'k5' && renderK5()}
      {mode === 'k33' && renderK33()}
      {mode === 'petersen' && renderPetersen()}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Graph"
        value={mode}
        onChange={setMode}
        options={[
          {value: 'petersen', label: 'Petersen'},
          {value: 'k5', label: 'K₅'},
          {value: 'k33', label: 'K₃,₃'},
        ]}
      />
      <SegmentedOption
        label="Witness view"
        value={step}
        onChange={setStep}
        options={[
          {value: 'original', label: 'Plain'},
          {value: 'branch', label: 'Branch sets'},
          {value: 'contracted', label: 'Contracted'},
        ]}
      />
      <p className="text-xs text-slate-500 leading-relaxed">
        {mode === 'petersen'
          ? 'Petersen is 3-regular, so it has no K₅ subdivision. Highlight the 5 colored spoke edges and contract them to reveal a K₅ minor!'
          : mode === 'k5'
            ? 'Every vertex has degree 4; deleting any single edge makes K₅ planar.'
            : 'Every vertex has degree 3 split into 3 + 3 bipartite branch sets.'}
      </p>
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setMode('petersen');
        setStep('branch');
      }}
      legend={
        <>
          <span>
            <MathTex math="K_5" />: 5 branch sets, <MathTex math="\deg = 4" />
          </span>
          <span>
            <MathTex math="K_{3,3}" />: 3+3 branch sets, <MathTex math="\deg = 3" />
          </span>
        </>
      }
      readouts={[
        {
          label: 'Active graph',
          math: mode === 'petersen' ? '\\text{Petersen } (10, 15)' : mode === 'k5' ? 'K_5 \\; (5, 10)' : 'K_{3,3} \\; (6, 9)',
        },
        {
          label: 'Max degree',
          math: mode === 'k5' ? '\\Delta = 4' : '\\Delta = 3',
        },
        {
          label: 'K₅ subdivision?',
          math: mode === 'k5' ? '\\text{Yes}' : '\\text{No } (\\Delta < 4)',
          tone: mode === 'k5' ? 'bad' : 'good',
        },
        {
          label: 'Planar?',
          math: '\\text{No (minor certified)}',
          tone: 'bad',
        },
      ]}
    />
  );
}
