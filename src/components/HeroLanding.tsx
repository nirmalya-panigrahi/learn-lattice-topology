import {ArrowRight} from 'lucide-react';
import {getTheoremTabLabel} from '../data/mathTabLabels';
import type {TheoremItem} from '../types/curriculum';
import {MathTex, MathText} from './MathTex';

interface HeroLandingProps {
  theorems: TheoremItem[];
  onSelectTheorem: (theoremId: string) => void;
}

function TopologyGraphic() {
  const left = [
    {x: 68, y: 42},
    {x: 68, y: 92},
    {x: 68, y: 142},
  ];
  const right = [
    {x: 212, y: 42},
    {x: 212, y: 92},
    {x: 212, y: 142},
  ];
  return (
    <svg viewBox="0 0 280 184" className="w-full h-44" aria-hidden="true">
      {left.map((l, i) =>
        right.map((r, j) => {
          const isWitness = (i === 0 && j === 0) || (i === 1 && j === 1) || (i === 2 && j === 2);
          const isCross = i === 0 && j === 2;
          return (
            <line
              key={`${i}-${j}`}
              x1={l.x}
              y1={l.y}
              x2={r.x}
              y2={r.y}
              stroke={isCross ? '#B91C1C' : isWitness ? '#047857' : '#CBD5E1'}
              strokeWidth={isWitness ? 2.6 : isCross ? 2 : 1.3}
              strokeDasharray={isCross ? '5 4' : undefined}
            />
          );
        }),
      )}
      <circle cx="140" cy="92" r="5.5" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
      {left.map((p, i) => (
        <circle key={`l-${i}`} cx={p.x} cy={p.y} r="7" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
      ))}
      {right.map((p, i) => (
        <circle key={`r-${i}`} cx={p.x} cy={p.y} r="7" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
      ))}
    </svg>
  );
}

function LatticeGraphic() {
  const cols = [40, 80, 120, 160, 200, 240];
  const rows = [32, 72, 112, 152];
  return (
    <svg viewBox="0 0 280 184" className="w-full h-44" aria-hidden="true">
      {cols.map((x) => (
        <line key={`v-${x}`} x1={x} y1={16} x2={x} y2={168} stroke="#E2E8F0" strokeWidth="1" />
      ))}
      {rows.map((y) => (
        <line key={`h-${y}`} x1={22} y1={y} x2={258} y2={y} stroke="#E2E8F0" strokeWidth="1" />
      ))}
      <ellipse
        cx="140"
        cy="92"
        rx="74"
        ry="48"
        fill="#1D4ED8"
        fillOpacity="0.1"
        stroke="#1D4ED8"
        strokeWidth="2"
      />
      <polygon
        points="120,112 160,112 200,72 160,72"
        fill="#FEF3C7"
        fillOpacity="0.58"
        stroke="#B45309"
        strokeWidth="1.8"
      />
      {cols.map((x) =>
        rows.map((y) => {
          const isOrigin = x === 120 && y === 112;
          const isWitness = x === 160 && y === 72;
          return (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={isOrigin ? 5 : isWitness ? 5 : 2.6}
              fill={isOrigin ? '#0F172A' : isWitness ? '#047857' : '#64748B'}
            />
          );
        }),
      )}
    </svg>
  );
}

export function HeroLanding({theorems, onSelectTheorem}: HeroLandingProps) {
  const topoTheorems = theorems.filter((t) => t.navGroup === 'topology' || t.navGroup === 'matching');
  const latticeTheorems = theorems.filter(
    (t) => t.navGroup === 'packing' || t.navGroup === 'convexity' || t.navGroup === 'geometry',
  );

  const areas = [
    {
      id: 'area-topo',
      index: '01',
      title: 'Topology & Matching',
      count: topoTheorems.length,
      formula: 'V - E + F = 2 - 2g \\qquad \\nu(G) = \\tau(G)',
      graphic: <TopologyGraphic />,
      items: topoTheorems,
      ctaLabel: 'Start Topology',
      firstId: topoTheorems[0]?.id ?? 'euler_genus_defect',
    },
    {
      id: 'area-lattice',
      index: '02',
      title: 'Lattice Geometry',
      count: latticeTheorems.length,
      formula: '\\operatorname{vol}(K) \\ge 2^n \\det(\\Lambda)',
      graphic: <LatticeGraphic />,
      items: latticeTheorems,
      ctaLabel: 'Start Lattice Geometry',
      firstId: latticeTheorems[0]?.id ?? 'blichfeldt_translation',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          Lemma & Lattice
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Two visual tracks for IMO & INMO proof intuition — one central concept per page.
        </p>
      </header>

      <section
        aria-label="Curriculum areas"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        {areas.map((area) => (
          <div
            key={area.id}
            className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="px-6 pt-5 pb-3 border-b border-slate-100 bg-slate-50/40">
              {area.graphic}
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-[var(--font-display)] text-2xl font-semibold text-slate-900">
                    {area.title}
                  </h2>
                  <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                    {area.index} · {area.count} concepts
                  </span>
                </div>

                <div className="py-2.5 px-3 bg-slate-50 rounded-lg text-slate-900">
                  <MathTex math={area.formula} display />
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                  {area.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTheorem(item.id)}
                      className="text-xs text-slate-600 hover:text-blue-700 underline-offset-4 hover:underline transition-colors cursor-pointer"
                    >
                      <MathText text={getTheoremTabLabel(item.id, item.shortTitle)} />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTheorem(area.firstId)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                <span>{area.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
