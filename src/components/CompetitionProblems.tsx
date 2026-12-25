import {ChevronDown, ChevronUp, Lightbulb, RotateCcw} from 'lucide-react';
import {useState} from 'react';
import type {CompetitionProblem} from '../data/competitionProblems';
import {MathText} from './MathTex';

interface ProblemCardProps {
  problem: CompetitionProblem;
  position: number;
  total: number;
}

function ProblemCard({problem, position, total}: ProblemCardProps) {
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const totalHints = problem.hints.length;
  const allHintsRevealed = hintsShown >= totalHints;

  const handleReset = () => {
    setHintsShown(0);
    setShowSolution(false);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
      {/* Header: Strictly competition, year, and problem number (no links) */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
        <h3 className="font-[var(--font-display)] text-lg font-semibold text-slate-900">
          {problem.label}
        </h3>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          Problem {position} of {total}
        </span>
      </div>

      {/* Problem Statement */}
      <p className="text-sm sm:text-base text-slate-800 leading-relaxed max-w-[72ch]">
        <MathText text={problem.statement} />
      </p>

      {/* Revealed Hints (shown one at a time) */}
      {hintsShown > 0 && (
        <ol className="space-y-3" aria-label={`Hints for ${problem.label}`}>
          {problem.hints.slice(0, hintsShown).map((hint, idx) => (
            <li
              key={idx}
              className="bg-amber-50/70 border border-amber-200/80 rounded-lg px-4 py-3 text-sm text-slate-800 leading-relaxed"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 mb-1">
                <Lightbulb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Hint {idx + 1} of {totalHints}
              </span>
              <p>
                <MathText text={hint} />
              </p>
            </li>
          ))}
        </ol>
      )}

      {/* Progressive Controls */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        {!allHintsRevealed && (
          <button
            type="button"
            onClick={() => setHintsShown((count) => Math.min(totalHints, count + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
            Show hint {hintsShown + 1}
          </button>
        )}

        {allHintsRevealed && (
          <button
            type="button"
            onClick={() => setShowSolution((open) => !open)}
            aria-expanded={showSolution}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
          >
            {showSolution ? (
              <>
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                Hide solution
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                Show solution
              </>
            )}
          </button>
        )}

        {(hintsShown > 0 || showSolution) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Reset
          </button>
        )}

        {!allHintsRevealed && (
          <span className="text-xs text-slate-500 ml-auto tabular-nums">
            {hintsShown}/{totalHints} hints shown · reveal all hints to unlock solution
          </span>
        )}
      </div>

      {/* Published-method Solution */}
      {allHintsRevealed && showSolution && (
        <section
          aria-label={`Solution for ${problem.label}`}
          className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-xs font-semibold text-slate-700">Solution</h4>
            {problem.answer && (
              <span className="text-xs font-medium text-emerald-800">
                Answer: <MathText text={problem.answer} />
              </span>
            )}
          </div>
          <ol className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {problem.solutionSteps.map((step, idx) => (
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
        </section>
      )}
    </article>
  );
}

interface CompetitionProblemsProps {
  problems: CompetitionProblem[];
}

export function CompetitionProblems({problems}: CompetitionProblemsProps) {
  if (problems.length === 0) {
    return (
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-6 sm:p-8 text-center space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">No verified problems yet</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          We only include past competition problems with a complete, verified published solution
          that directly uses this concept. None are listed for this page yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {problems.map((problem, index) => (
        <ProblemCard
          key={problem.id}
          problem={problem}
          position={index + 1}
          total={problems.length}
        />
      ))}
    </div>
  );
}
