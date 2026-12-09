import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { AnchorExample } from '../types';
import { MathText } from '../../components/MathText';

interface AnchorExampleCardProps {
  example: AnchorExample;
  defaultOpen?: boolean;
}

export const AnchorExampleCard: React.FC<AnchorExampleCardProps> = ({
  example,
  defaultOpen = true,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-200/80 bg-white shadow-xs dark:border-blue-900/50 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 bg-navy-50/70 px-5 py-3.5 text-left transition hover:bg-navy-50 dark:bg-blue-950/30 dark:hover:bg-blue-950/50"
      >
        <div className="space-y-0.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-navy-700 dark:text-blue-300">
            <Sparkles className="h-3 w-3" />
            Verified Anchor Example #{example.number}
          </span>
          <h4 className="font-serif text-base font-bold text-slate-900 dark:text-white">
            {example.title}
          </h4>
        </div>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
        )}
      </button>

      {open && (
        <div className="space-y-4 p-5">
          <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <MathText text={example.context} />
          </div>

          {example.table && (
            <div className="overflow-x-auto">
              <table className="w-full max-w-md border-collapse text-center text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    {example.table.headers.map((h, i) => (
                      <th key={i} className="px-3 py-1.5 font-semibold">
                        <MathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {example.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-slate-200 dark:border-slate-800">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-1.5 tabular-nums">
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="space-y-2.5">
            {example.steps.map((s, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed sm:text-sm dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="mb-1 font-bold text-navy-700 dark:text-blue-300">{s.label}</div>
                <div className="text-slate-700 dark:text-slate-300">
                  <MathText text={s.content} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {example.keyAnswers.map((ans, idx) => (
              <span
                key={idx}
                className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                {ans}
              </span>
            ))}
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-100">
            <strong>Key Takeaway: </strong>
            <MathText text={example.takeaway} />
          </div>
        </div>
      )}
    </div>
  );
};
