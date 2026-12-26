import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {getProblemsForConcept} from '../data/competitionProblems';
import {getAnatomyBlueprint} from '../data/diagramAnatomy';
import {getTheoremTabLabel} from '../data/mathTabLabels';
import {PEDAGOGY_NOTES} from '../data/pedagogyNotes';
import type {TheoremItem} from '../types/curriculum';
import {CompetitionProblems} from './CompetitionProblems';
import {InteractiveConceptDiagram} from './InteractiveConceptDiagram';
import {MathTex, MathText} from './MathTex';
import {TheoremVisualizer} from './visualizers/TheoremVisualizer';

type ExplanationTab = 'diagram' | 'limits' | 'pitfalls' | 'problems';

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
  const pedagogy = PEDAGOGY_NOTES[theorem.id];
  const anatomy = useMemo(() => getAnatomyBlueprint(theorem.id, guide), [theorem.id, guide]);
  const problems = useMemo(() => getProblemsForConcept(theorem.id), [theorem.id]);
  const trackLabel = theorem.track === 'graphs' ? 'Track 01 · Topology & Matching' : 'Track 02 · Lattice Geometry';

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-8">
      {/* Minimal math-formatted progressive tab bar within the active track */}
      {siblings.length > 1 && (
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200/80"
          role="tablist"
          aria-label="Steps in this track"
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
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-t-md border-b-2 transition-colors whitespace-nowrap shrink-0 flex items-baseline gap-1.5 cursor-pointer ${
                  active
                    ? 'border-blue-700 text-blue-800'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span className="font-mono text-[11px] tabular-nums opacity-70">
                  {String(item.stageNumber).padStart(2, '0')}
                </span>
                <MathText text={getTheoremTabLabel(item.id, item.shortTitle)} />
              </button>
            );
          })}
        </div>
      )}

      {/* Single Central Concept Header + Friendly Explanation */}
      <header className="space-y-5 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{trackLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Stage {theorem.stageNumber} of {siblings.length}
          </span>
          {theorem.buildsOnId && theorem.buildsOnLabel && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate(theorem.buildsOnId!)}
                className="text-blue-700 hover:underline underline-offset-4 cursor-pointer"
              >
                Builds on {theorem.buildsOnLabel}
              </button>
            </>
          )}
        </div>

        <div className="space-y-1.5">
          <h1 className="font-[var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
            {theorem.name}
          </h1>
          <p className="text-sm text-slate-500">{theorem.stageTitle}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
          <MathTex math={guide.statementLatex} display className="text-slate-900" />
        </div>

        {pedagogy && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-xs font-semibold text-slate-500">The idea in plain words</h2>
              <p className="text-base text-slate-700 leading-relaxed max-w-[70ch]">
                <MathText text={pedagogy.everydayIdea} />
              </p>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl px-5 py-4 space-y-2.5">
              <h2 className="text-xs font-semibold text-slate-500">Reading the formula</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {pedagogy.symbols.map((sym) => (
                  <div key={sym.symbol} className="flex items-baseline gap-2.5">
                    <dt className="font-medium text-blue-800 shrink-0 min-w-[3.2rem]">
                      <MathTex math={sym.symbol} />
                    </dt>
                    <dd className="text-slate-600 leading-snug">
                      <MathText text={sym.meaning} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {!pedagogy && (
          <p className="text-base text-slate-700 leading-relaxed max-w-[70ch]">
            <MathText text={guide.plainSummary} />
          </p>
        )}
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
              {
                id: 'problems',
                label: problems.length > 0 ? `Problems (${problems.length})` : 'Problems',
              },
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
          <div className="space-y-8">
            <InteractiveConceptDiagram
              key={theorem.id}
              ariaLabel={anatomy.ariaLabel}
              backdrop={anatomy.backdrop}
              hotspots={anatomy.hotspots}
            />

            {pedagogy && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  <MathText text={pedagogy.example.title} />
                </h2>
                <ol className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {pedagogy.example.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="font-mono text-xs tabular-nums text-slate-400 pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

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

        {tab === 'problems' && <CompetitionProblems key={theorem.id} problems={problems} />}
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
