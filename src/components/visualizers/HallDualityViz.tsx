import {useState} from 'react';
import {analyzeBipartiteHall, findAugmentingPath} from '../../utils/graphMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, VisualizerFrame} from './VisualizerFrame';

type HallPreset = 'deficiency' | 'perfect' | 'counterexample';

const PRESET_DATA: Record<
  HallPreset,
  {label: string; sizeA: number; sizeB: number; edges: Array<[number, number]>}
> = {
  deficiency: {
    label: 'Bottleneck',
    sizeA: 4,
    sizeB: 4,
    edges: [
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 1],
      [3, 2],
      [3, 3],
    ],
  },
  perfect: {
    label: 'Regular',
    sizeA: 4,
    sizeB: 4,
    edges: [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
      [2, 3],
      [3, 3],
      [3, 0],
    ],
  },
  counterexample: {
    label: 'Minimal',
    sizeA: 2,
    sizeB: 1,
    edges: [
      [0, 0],
      [1, 0],
    ],
  },
};

export function HallDualityViz() {
  const [preset, setPreset] = useState<HallPreset>('deficiency');
  const [sizeA, setSizeA] = useState<number>(PRESET_DATA.deficiency.sizeA);
  const [sizeB, setSizeB] = useState<number>(PRESET_DATA.deficiency.sizeB);
  const [edges, setEdges] = useState<Array<[number, number]>>(PRESET_DATA.deficiency.edges);
  const [selectedA, setSelectedA] = useState<number | null>(null);

  const adj: number[][] = Array.from({length: sizeA}, () => []);
  edges.forEach(([a, b]) => {
    if (a < sizeA && b < sizeB) adj[a].push(b);
  });

  const hall = analyzeBipartiteHall(sizeA, sizeB, adj);
  const aug = findAugmentingPath(sizeA, sizeB, adj, hall.matchA, hall.matchB);
  const witnessSet = new Set(hall.witnessS);
  const neighborSet = new Set(hall.neighborsS);

  const loadPreset = (next: HallPreset) => {
    const p = PRESET_DATA[next];
    setPreset(next);
    setSizeA(p.sizeA);
    setSizeB(p.sizeB);
    setEdges(p.edges.map(([a, b]) => [a, b]));
    setSelectedA(null);
  };

  const toggleEdge = (a: number, b: number) => {
    setEdges((prev) => {
      const exists = prev.some(([x, y]) => x === a && y === b);
      if (exists) return prev.filter(([x, y]) => !(x === a && y === b));
      return [...prev, [a, b]];
    });
  };

  const posA = Array.from({length: sizeA}, (_, i) => ({
    x: 150,
    y: sizeA === 1 ? 190 : 75 + (i * 230) / (sizeA - 1),
  }));
  const posB = Array.from({length: sizeB}, (_, i) => ({
    x: 370,
    y: sizeB === 1 ? 190 : 75 + (i * 230) / (sizeB - 1),
  }));

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Interactive bipartite graph illustrating Hall's Marriage Theorem"
    >
      {/* Partition column headers */}
      <text x="150" y="34" textAnchor="middle" className="fill-slate-600 text-[12px] font-medium">
        Left Set A (click to edit edges)
      </text>
      <text x="370" y="34" textAnchor="middle" className="fill-slate-600 text-[12px] font-medium">
        Right Set B
      </text>

      {/* Highlight boxes around Hall witness S and N(S) */}
      {hall.deficiency > 0 && hall.witnessS.length > 0 && (
        <>
          <rect
            x="110"
            y="52"
            width="80"
            height="276"
            rx="16"
            fill="#FEF2F2"
            fillOpacity="0.55"
            stroke="#FECACA"
            strokeDasharray="4 4"
          />
          <rect
            x="330"
            y="52"
            width="80"
            height="276"
            rx="16"
            fill="#FFFBEB"
            fillOpacity="0.55"
            stroke="#FDE68A"
            strokeDasharray="4 4"
          />
        </>
      )}

      {/* Edges */}
      {edges.map(([a, b]) => {
        if (!posA[a] || !posB[b]) return null;
        const matched = hall.matchA[a] === b;
        return (
          <line
            key={`${a}-${b}`}
            x1={posA[a].x}
            y1={posA[a].y}
            x2={posB[b].x}
            y2={posB[b].y}
            stroke={matched ? '#047857' : '#CBD5E1'}
            strokeWidth={matched ? 3.5 : 1.8}
            className="cursor-pointer hover:stroke-red-500"
            onClick={() => toggleEdge(a, b)}
          />
        );
      })}

      {/* Vertices in A */}
      {posA.map((p, a) => {
        const inWitness = hall.deficiency > 0 && witnessSet.has(a);
        const isSelected = selectedA === a;
        return (
          <g
            key={`a-${a}`}
            transform={`translate(${p.x},${p.y})`}
            className="cursor-pointer"
            onClick={() => setSelectedA(isSelected ? null : a)}
          >
            <circle
              r="18"
              fill={inWitness ? '#B91C1C' : '#0F172A'}
              stroke={isSelected ? '#1D4ED8' : '#FFF'}
              strokeWidth={isSelected ? 4 : 2.5}
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[12px] font-mono">
              a{a + 1}
            </text>
          </g>
        );
      })}

      {/* Vertices in B */}
      {posB.map((p, b) => {
        const inN = hall.deficiency > 0 && neighborSet.has(b);
        return (
          <g
            key={`b-${b}`}
            transform={`translate(${p.x},${p.y})`}
            className={selectedA !== null ? 'cursor-pointer' : ''}
            onClick={() => {
              if (selectedA !== null) toggleEdge(selectedA, b);
            }}
          >
            <circle
              r="18"
              fill={inN ? '#B45309' : '#334155'}
              stroke={selectedA !== null ? '#1D4ED8' : '#FFF'}
              strokeWidth="2.5"
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[12px] font-mono">
              b{b + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Example preset"
        value={preset}
        onChange={loadPreset}
        options={[
          {value: 'deficiency', label: 'Bottleneck'},
          {value: 'perfect', label: 'Regular'},
          {value: 'counterexample', label: 'Minimal'},
        ]}
      />
      <p className="text-xs text-slate-600 leading-relaxed">
        Click any vertex <MathTex math="a_i" /> and then click <MathTex math="b_j" /> to add or
        remove an edge — or click directly on an edge to delete it. The worst Hall witness{' '}
        <MathTex math="S" /> updates live.
      </p>
      {selectedA !== null && (
        <div className="text-xs text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
          Editing edges from <MathTex math={`a_{${selectedA + 1}}`} /> — tap any{' '}
          <MathTex math="b_j" /> node to toggle.
        </div>
      )}
    </>
  );

  const witnessLatex =
    hall.deficiency > 0
      ? `\\{${hall.witnessS.map((i) => `a_{${i + 1}}`).join(', ')}\\}`
      : '\\emptyset';

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => loadPreset(preset)}
      caption={aug.length === 0 ? 'Maximum matching reached (no augmenting path)' : 'Augmenting path exists'}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-emerald-700 inline-block" /> Matched edge
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 inline-block" /> Witness <MathTex math="S" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-700 inline-block" /> <MathTex math="N(S)" />
          </span>
        </>
      }
      readouts={[
        {label: 'Max matching', math: `\\nu = ${hall.matchingSize} / ${sizeA}`},
        {label: 'Worst Hall set', math: `S = ${witnessLatex}`},
        {
          label: 'Neighbor count',
          math: `|N(S)| = ${hall.neighborsS.length},\\; |S| = ${hall.witnessS.length}`,
        },
        {
          label: 'Deficiency',
          math: `\\operatorname{def}(S) = ${hall.deficiency} ${hall.deficiency === 0 ? '\\text{(Hall holds)}' : '\\text{(fails)}'}`,
          tone: hall.deficiency === 0 ? 'good' : 'bad',
        },
      ]}
    />
  );
}
