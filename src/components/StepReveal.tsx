import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Eye, Lightbulb, RotateCcw } from 'lucide-react';
import { MathText } from './MathText';

interface StepRevealProps {
  title: string;
  packetRef?: string;
  prompt: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  hint: string;
  steps: {
    label: string;
    content: string;
  }[];
  finalAnswer: string;
  rightSlot?: React.ReactNode;
}

export const StepReveal: React.FC<StepRevealProps> = ({
  title,
  packetRef,
  prompt,
  table,
  hint,
  steps,
  finalAnswer,
  rightSlot,
}) => {
  // 0 = nothing shown, 1 = hint shown, 2..steps.length+1 = steps shown, steps.length+2 = final answer shown
  const [stage, setStage] = useState(0);
  const maxStage = steps.length + 2;

  const nextLabel = () => {
    if (stage === 0) return 'Show Hint';
    if (stage <= steps.length) return `Reveal Step ${stage}`;
    if (stage === steps.length + 1) return 'Reveal Final Answer';
    return 'All Revealed';
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-serif text-base font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
          {packetRef && (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
              {packetRef}
            </span>
          )}
        </div>
        {rightSlot}
      </div>

      <div className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <MathText text={prompt} />
      </div>

      {table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full max-w-xl border-collapse text-center text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80">
                {table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-200">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-slate-200 last:border-none dark:border-slate-800"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-1.5 tabular-nums text-slate-700 dark:text-slate-300"
                    >
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Revealed content */}
      <div className="mt-4 space-y-2.5">
        {stage >= 1 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
              <Lightbulb className="h-3.5 w-3.5" />
              Strategy Hint
            </div>
            <MathText text={hint} />
          </div>
        )}

        {steps.map((step, idx) =>
          stage >= idx + 2 ? (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
            >
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-navy-700 dark:text-blue-300">
                Step {idx + 1}: {step.label}
              </div>
              <div className="leading-relaxed">
                <MathText text={step.content} />
              </div>
            </div>
          ) : null,
        )}

        {stage >= maxStage && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Final Answer
            </div>
            <div className="font-medium">
              <MathText text={finalAnswer} />
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {stage < maxStage && (
          <button
            type="button"
            onClick={() => setStage((s) => Math.min(maxStage, s + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {nextLabel()}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
        {stage < maxStage && (
          <button
            type="button"
            onClick={() => setStage(maxStage)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Eye className="h-3.5 w-3.5" />
            Reveal All
          </button>
        )}
        {stage > 0 && (
          <button
            type="button"
            onClick={() => setStage(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Hide Steps
          </button>
        )}
      </div>
    </div>
  );
};
