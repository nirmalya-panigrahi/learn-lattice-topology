import {ArrowRight} from 'lucide-react';
import {BASIC_TERMS_BY_TRACK} from '../data/learningPath';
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
    <svg viewBox="0 0 280 184" className="w-full h-40" aria-hidden="true">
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
    <svg viewBox="0 0 280 184" className="w-full h-40" aria-hidden="true">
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
  const graphTheorems = theorems.filter((t) => t.track === 'graphs');
  const latticeTheorems = theorems.filter((t) => t.track === 'lattices');

  const areas = [
    {
      id: 'area-topo',
      index: 'Track 01',
      title: 'Topology & Matching',
      summary: 'Start with flat graphs, see why some cannot avoid crossings, then pair two sets without bottlenecks.',
      count: graphTheorems.length,
      formula: 'V - E + F = 2 - 2g \\qquad \\nu(G) = \\tau(G)',
      graphic: <TopologyGraphic />,
      items: graphTheorems,
      ctaLabel: 'Begin Track 01',
      firstId: graphTheorems[0]?.id ?? 'euler_genus_defect',
    },
    {
      id: 'area-lattice',
      index: 'Track 02',
      title: 'Lattice Geometry',
      summary: 'Start with grid moves, short bases, and disk packing, explore fractions and area counts, and finish with Minkowski’s geometry of numbers.',
      count: latticeTheorems.length,
      formula: '\\operatorname{vol}(K) \\ge 2^n \\det(\\Lambda)',
      graphic: <LatticeGraphic />,
      items: latticeTheorems,
      ctaLabel: 'Begin Track 02',
      firstId: latticeTheorems[0]?.id ?? 'sl_n_z_equivalence',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          Lemma & Lattice
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Two step-by-step visual tracks for IMO & INMO math. Read the basic terms below, then follow either path in order—one central idea per page.
        </p>
      </header>

      {/* Two Main Curriculum Tracks in Progressive Order */}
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
                    {area.index} · {area.count} steps
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{area.summary}</p>

                <div className="py-2.5 px-3 bg-slate-50 rounded-lg text-slate-900">
                  <MathTex math={area.formula} display />
                </div>

                {/* Numbered progression roadmap */}
                <ol className="divide-y divide-slate-100 border-t border-slate-100">
                  {area.items.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTheorem(item.id)}
                        className="w-full py-2 text-left flex items-baseline justify-between gap-3 group cursor-pointer"
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-[11px] tabular-nums text-slate-400 shrink-0">
                            {String(item.stageNumber).padStart(2, '0')}
                          </span>
                          <span className="text-xs font-medium text-slate-800 group-hover:text-blue-700 transition-colors shrink-0 whitespace-nowrap leading-relaxed">
                            <MathText text={getTheoremTabLabel(item.id, item.shortTitle)} />
                          </span>
                        </span>
                        <span className="text-xs text-slate-500 text-right hidden sm:inline truncate min-w-0">
                          {item.stageTitle}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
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

      {/* Friendly Foundational Terms Glossary */}
      <section aria-label="Basic terms explained" className="space-y-6 pt-4 border-t border-slate-200">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-[var(--font-display)] text-2xl font-semibold text-slate-900">
            Before you start: basic terms
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            New to Olympiad notation? Here is what the core symbols and words mean in plain English.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {BASIC_TERMS_BY_TRACK.map((group) => (
            <div key={group.id} className="space-y-3">
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-slate-900">{group.title}</h3>
                <p className="text-xs text-slate-500">{group.subtitle}</p>
              </div>
              <dl className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {group.terms.map((item) => (
                  <div key={item.term} className="py-3.5 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <dt className="text-sm font-semibold text-slate-900">{item.term}</dt>
                      <span className="text-xs font-medium text-blue-800">
                        <MathTex math={item.symbol} />
                      </span>
                    </div>
                    <dd className="text-sm text-slate-600 leading-relaxed">
                      <MathText text={item.explanation} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
