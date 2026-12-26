import {RotateCcw} from 'lucide-react';
import type {ReactNode} from 'react';
import {MathTex} from '../MathTex';

export interface ReadoutItem {
  label: ReactNode;
  math: string;
  tone?: 'default' | 'good' | 'warn' | 'bad';
}

interface VisualizerFrameProps {
  stage: ReactNode;
  controls: ReactNode;
  readouts: ReadoutItem[];
  caption?: string;
  onReset?: () => void;
  legend?: ReactNode;
}

const TONE_CLASS: Record<NonNullable<ReadoutItem['tone']>, string> = {
  default: 'text-slate-900',
  good: 'text-emerald-700',
  warn: 'text-amber-700',
  bad: 'text-red-700',
};

export function VisualizerFrame({
  stage,
  controls,
  readouts,
  caption,
  onReset,
  legend,
}: VisualizerFrameProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="relative flex-1 flex items-center justify-center p-3 sm:p-5 bg-white min-h-[320px] sm:min-h-[400px]">
          {stage}
        </div>
        {(legend || caption) && (
          <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">{legend}</div>
            {caption && <span className="text-slate-500">{caption}</span>}
          </div>
        )}
      </div>

      <aside className="lg:col-span-4 flex flex-col justify-between gap-5 bg-white border border-slate-200 rounded-xl p-5">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900">Controls & Readouts</h2>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-4">{controls}</div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          {readouts.map((item, idx) => (
            <div
              key={idx}
              className="flex items-baseline justify-between gap-3 text-sm leading-snug"
            >
              <span className="text-slate-500 text-xs">{item.label}</span>
              <span
                className={`font-medium tabular-nums text-right ${TONE_CLASS[item.tone ?? 'default']}`}
              >
                <MathTex math={item.math} />
              </span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

interface SliderControlProps {
  id: string;
  label: ReactNode;
  valueLabel: ReactNode;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
}

export function SliderControl({
  id,
  label,
  valueLabel,
  min,
  max,
  step = 1,
  value,
  onChange,
}: SliderControlProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="font-medium text-slate-700">
          {label}
        </label>
        <span className="font-mono tabular-nums text-slate-900 font-medium">{valueLabel}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg cursor-pointer"
      />
    </div>
  );
}

export function SegmentedOption<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{value: T; label: string}>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-medium text-slate-700">{label}</span>
      <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 min-w-[60px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              value === opt.value
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
