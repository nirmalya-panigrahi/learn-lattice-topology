import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {getAnatomyBlueprint} from '../data/diagramAnatomy';
import {getTheoremTabLabel} from '../data/mathTabLabels';
import type {TheoremItem} from '../types/curriculum';
import {InteractiveConceptDiagram} from './InteractiveConceptDiagram';
import {MathTex, MathText} from './MathTex';
import {TheoremVisualizer} from './visualizers/TheoremVisualizer';

type ExplanationTab = 'diagram' | 'limits' | 'pitfalls';

interface ConceptPageProps {
  theorem: TheoremItem;
  siblings: TheoremItem[];
  totalCount: number;
  prevTheorem: TheoremItem | null;
  nextTheorem: TheoremItem | null;
  onNavigate: (theoremId: string) => void;
  onOpenIndex: () => void;
}

export function ConceptPage({
  theorem,
  siblings,
  totalCount,
  prevTheorem,
  nextTheorem,
  onNavigate,
  onOpenIndex,
}: ConceptPageProps) {
  const [tab, setTab] = useState<ExplanationTab>('diagram');

  useEffect(() => {
    setTab('diagram');
  }, [theorem.id]);

  const {guide} = theorem;
  const anatomy = useMemo(() => getAnatomyBlueprint(theorem.id, guide), [theorem.id, guide]);

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-8">
      {/* Minimal math-formatted single-line sibling tab bar */}
      {siblings.length > 1 && (
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200/80"
          role="tablist"
          aria-label="Concepts in this section"
        >
          {siblings.map((item) => {
            const active = item.id === theorem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-2 text-sm font-medium rounded-t-md border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-blue-700 text-blue-800'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <MathText text={getTheoremTabLabel(item.id, item.shortTitle)} />
              </button>
            );
          })}
        </div>
      )}

      {/* Single Central Concept Header */}
      <header className="space-y-4 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{theorem.sectionTitle}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {String(theorem.index).padStart(2, '0')} / {totalCount}
          </span>
        </div>

        <h1 className="font-[var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          {theorem.name}
        </h1>

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
          <MathTex math={guide.statementLatex} display className="text-slate-900" />
        </div>

        <p className="text-base text-slate-700 leading-relaxed max-w-[70ch]">
          <MathText text={guide.plainSummary} />
        </p>
      </header>

      {/* Live Interactive Sandbox */}
      <section aria-label="Interactive visual demonstration">
        <TheoremVisualizer theoremId={theorem.id} />
      </section>

      {/* Minimal Math-Formatted Explanation Tabs */}
      <section className="space-y-6 pt-2">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-fit"
          role="tablist"
          aria-label="Explanation sections"
        >
          {(
            [
              {id: 'diagram', label: 'Breakdown & Steps'},
              {id: 'limits', label: 'Limits & Counterexamples'},
              {id: 'pitfalls', label: 'Uses & Pitfalls'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`flex-1 sm:flex-initial px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'diagram' && (
          <div className="space-y-6">
            <InteractiveConceptDiagram
              key={theorem.id}
              ariaLabel={anatomy.ariaLabel}
              backdrop={anatomy.backdrop}
              hotspots={anatomy.hotspots}
            />

            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              {guide.invariantsLatex.map((inv, idx) => (
                <div key={idx} className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={inv} />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'limits' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guide.limitsLatex.map((limit, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  <MathText text={limit.label} />
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <MathText text={limit.detail} />
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === 'pitfalls' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-emerald-800">Applications</h2>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed divide-y divide-slate-100">
                {guide.useCasesLatex.map((useCase, idx) => (
                  <li key={idx} className="pt-3 first:pt-0">
                    <MathText text={useCase} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-red-800">Common pitfalls</h2>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed divide-y divide-slate-100">
                {guide.pitfallsLatex.map((pitfall, idx) => (
                  <li key={idx} className="pt-3 first:pt-0">
                    <MathText text={pitfall} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Quiet Prev / Index / Next Footer */}
      <footer className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        {prevTheorem ? (
          <button
            type="button"
            onClick={() => onNavigate(prevTheorem.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <MathText text={getTheoremTabLabel(prevTheorem.id, prevTheorem.shortTitle)} />
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onOpenIndex}
          className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          All {totalCount} concepts
        </button>

        {nextTheorem ? (
          <button
            type="button"
            onClick={() => onNavigate(nextTheorem.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <MathText text={getTheoremTabLabel(nextTheorem.id, nextTheorem.shortTitle)} />
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <span />
        )}
      </footer>
    </article>
  );
}
