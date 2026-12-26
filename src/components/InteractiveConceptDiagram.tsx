import {ChevronLeft, ChevronRight} from 'lucide-react';
import {type ReactNode, useEffect, useState} from 'react';
import {MathTex, MathText} from './MathTex';

export interface DiagramStep {
  title: string;
  bodyLatex: string;
}

export interface DiagramHotspot {
  id: string;
  x: number;
  y: number;
  label: string;
  symbolLatex: string;
  tone?: 'blue' | 'emerald' | 'amber' | 'crimson';
  summaryLatex: string;
  steps: DiagramStep[];
}

export interface InteractiveConceptDiagramProps {
  title?: string;
  ariaLabel: string;
  viewBox?: string;
  backdrop: ReactNode;
  hotspots: DiagramHotspot[];
  initialHotspotId?: string;
}

const TONE_STYLE: Record<
  NonNullable<DiagramHotspot['tone']>,
  {fill: string; ring: string; text: string}
> = {
  blue: {fill: '#1D4ED8', ring: '#BFDBFE', text: 'text-blue-800'},
  emerald: {fill: '#047857', ring: '#A7F3D0', text: 'text-emerald-800'},
  amber: {fill: '#B45309', ring: '#FDE68A', text: 'text-amber-800'},
  crimson: {fill: '#B91C1C', ring: '#FECACA', text: 'text-red-800'},
};

export function InteractiveConceptDiagram({
  title = 'Click any part of the diagram to explore step by step',
  ariaLabel,
  viewBox = '0 0 460 280',
  backdrop,
  hotspots,
  initialHotspotId,
}: InteractiveConceptDiagramProps) {
  const firstId = initialHotspotId ?? hotspots[0]?.id ?? '';
  const [activeId, setActiveId] = useState<string>(firstId);
  const [stepIndex, setStepIndex] = useState<number>(0);

  useEffect(() => {
    setActiveId(initialHotspotId ?? hotspots[0]?.id ?? '');
    setStepIndex(0);
  }, [initialHotspotId, hotspots]);

  if (hotspots.length === 0) {
    return null;
  }

  const active = hotspots.find((h) => h.id === activeId) ?? hotspots[0];
  const safeStepIdx = Math.min(stepIndex, Math.max(0, active.steps.length - 1));
  const currentStep = active.steps[safeStepIdx];
  const tone = TONE_STYLE[active.tone ?? 'blue'];

  const selectHotspot = (id: string) => {
    setActiveId(id);
    setStepIndex(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">
          <MathText text={title} />
        </h2>
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Diagram parts"
        >
          {hotspots.map((h, idx) => {
            const isActive = h.id === active.id;
            return (
              <button
                key={h.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectHotspot(h.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="font-mono tabular-nums mr-1 opacity-75">{idx + 1}.</span>
                <MathTex math={h.symbolLatex} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive clickable SVG schematic */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-center">
          <svg
            viewBox={viewBox}
            className="w-full h-auto max-h-[290px] select-none"
            role="img"
            aria-label={ariaLabel}
          >
            {backdrop}

            {hotspots.map((h, idx) => {
              const isSelected = h.id === active.id;
              const style = TONE_STYLE[h.tone ?? 'blue'];
              return (
                <g
                  key={h.id}
                  transform={`translate(${h.x}, ${h.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${h.label}`}
                  aria-pressed={isSelected}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => selectHotspot(h.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectHotspot(h.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r="21" fill={style.ring} fillOpacity="0.85" />
                  )}
                  <circle
                    r={isSelected ? 14 : 12}
                    fill={style.fill}
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                  />
                  <text
                    y="4.5"
                    textAnchor="middle"
                    className="fill-white text-[11px] font-mono font-semibold pointer-events-none"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step-by-step sub-topic explainer */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
              <h3 className="text-base font-semibold text-slate-900">
                <MathText text={active.label} />
              </h3>
              <span className={`text-sm font-medium ${tone.text}`}>
                <MathTex math={active.symbolLatex} />
              </span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              <MathText text={active.summaryLatex} />
            </p>

            {currentStep && (
              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-1.5" role="group" aria-label="Explanation steps">
                  {active.steps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer ${
                        idx === safeStepIdx
                          ? 'bg-blue-50 text-blue-800 font-semibold border border-blue-200'
                          : 'text-slate-500 hover:bg-slate-100 border border-transparent'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <div className="p-3.5 bg-slate-50/80 border border-slate-100 rounded-lg space-y-1">
                  <div className="text-xs font-semibold text-slate-900">
                    <MathText text={currentStep.title} />
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <MathText text={currentStep.bodyLatex} />
                  </p>
                </div>
              </div>
            )}
          </div>

          {active.steps.length > 1 && (
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                disabled={safeStepIdx === 0}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:text-slate-300 disabled:hover:bg-transparent rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Prev
              </button>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                Step {safeStepIdx + 1} / {active.steps.length}
              </span>
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(active.steps.length - 1, i + 1))}
                disabled={safeStepIdx >= active.steps.length - 1}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:text-slate-300 disabled:hover:bg-transparent rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
