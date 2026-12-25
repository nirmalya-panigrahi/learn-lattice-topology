import {useState} from 'react';
import {computeKonigGallai, type EdgePair} from '../../utils/graphMath';
import {MathTex} from '../MathTex';
import {SegmentedOption, VisualizerFrame} from './VisualizerFrame';

type GraphId = 'c4' | 'c5' | 'k3' | 'c4_chord';
type Overlay = 'both' | 'matching' | 'cover';

const GRAPHS: Record<
  GraphId,
  {label: string; vertices: Array<{x: number; y: number}>; edges: EdgePair[]}
> = {
  c4: {
    label: 'C₄',
    vertices: [
      {x: 165, y: 100},
      {x: 355, y: 100},
      {x: 355, y: 280},
      {x: 165, y: 280},
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
  c4_chord: {
    label: 'C₄ + chord',
    vertices: [
      {x: 165, y: 100},
      {x: 355, y: 100},
      {x: 355, y: 280},
      {x: 165, y: 280},
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 2],
    ],
  },
  c5: {
    label: 'C₅',
    vertices: [0, 1, 2, 3, 4].map((i) => ({
      x: 260 + 120 * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
      y: 195 + 120 * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5),
    })),
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  k3: {
    label: 'K₃',
    vertices: [
      {x: 260, y: 80},
      {x: 145, y: 285},
      {x: 375, y: 285},
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
  },
};

export function KonigGallaiViz() {
  const [graphId, setGraphId] = useState<GraphId>('c5');
  const [overlay, setOverlay] = useState<Overlay>('both');

  const g = GRAPHS[graphId];
  const stats = computeKonigGallai(g.vertices.length, g.edges);
  const coverSet = new Set(stats.minVertexCover);
  const matchedKey = new Set(
    stats.matchingEdges.map(([u, v]) => `${Math.min(u, v)}-${Math.max(u, v)}`),
  );

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="Konig-Egervary matching versus vertex cover duality"
    >
      {g.edges.map(([u, v], idx) => {
        const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
        const isMatched = overlay !== 'cover' && matchedKey.has(key);
        const isChord = graphId === 'c4_chord' && u === 0 && v === 2;
        return (
          <line
            key={idx}
            x1={g.vertices[u].x}
            y1={g.vertices[u].y}
            x2={g.vertices[v].x}
            y2={g.vertices[v].y}
            stroke={isMatched ? '#047857' : isChord ? '#B91C1C' : '#94A3B8'}
            strokeWidth={isMatched ? 4.5 : isChord ? 2.4 : 2}
            strokeDasharray={isChord && !isMatched ? '5 4' : undefined}
          />
        );
      })}

      {g.vertices.map((p, i) => {
        const inCover = overlay !== 'matching' && coverSet.has(i);
        return (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            <circle
              r={inCover ? 20 : 15}
              fill={inCover ? '#1D4ED8' : '#0F172A'}
              stroke="#FFF"
              strokeWidth="2.5"
            />
            <text y="4.5" textAnchor="middle" className="fill-white text-[12px] font-mono">
              v{i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );

  const controls = (
    <>
      <SegmentedOption
        label="Graph"
        value={graphId}
        onChange={setGraphId}
        options={[
          {value: 'c4', label: 'C₄'},
          {value: 'c4_chord', label: 'Chord'},
          {value: 'c5', label: 'C₅'},
          {value: 'k3', label: 'K₃'},
        ]}
      />
      <SegmentedOption
        label="Witness overlay"
        value={overlay}
        onChange={setOverlay}
        options={[
          {value: 'both', label: 'Both'},
          {value: 'matching', label: 'Matching ν'},
          {value: 'cover', label: 'Cover τ'},
        ]}
      />
      <p className="text-xs text-slate-500 leading-relaxed">
        On <MathTex math="C_4 + \text{chord}" />, bipartiteness breaks yet <MathTex math="\nu = \tau = 2" /> happens to hold; compare with <MathTex math="C_5" /> (<MathTex math="\nu = 2 < \tau = 3" />) and <MathTex math="K_3" /> (<MathTex math="\nu = 1 < \tau = 2" />).
      </p>
    </>
  );

  const konigHolds = stats.nu === stats.tau;

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setGraphId('c5');
        setOverlay('both');
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 bg-emerald-700 inline-block" /> Max matching (<MathTex math="\nu" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-700 inline-block" /> Min cover (<MathTex math="\tau" />)
          </span>
        </>
      }
      readouts={[
        {
          label: 'Bipartite?',
          math: stats.isBipartite ? '\\text{Yes}' : '\\text{No (odd cycle)}',
          tone: stats.isBipartite ? 'good' : 'warn',
        },
        {
          label: 'König check',
          math: `\\nu = ${stats.nu},\\; \\tau = ${stats.tau} \\;${konigHolds ? '\\text{ (equal)}' : '\\text{ (gap ' + (stats.tau - stats.nu) + ')}'}`,
          tone: konigHolds ? 'good' : 'bad',
        },
        {label: 'Gallai (α + τ)', math: `${stats.alpha} + ${stats.tau} = ${stats.n}`, tone: 'good'},
        {label: 'Gallai (ν + β)', math: `${stats.nu} + ${stats.beta} = ${stats.n}`, tone: 'good'},
      ]}
    />
  );
}
