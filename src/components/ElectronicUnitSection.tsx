import React, { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Laptop,
  PenTool,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { ModuleId } from '../types/study';
import {
  getElectronicDrillsForModule,
  type ElectronicDrill,
} from '../data/electronicDrills';
import { MathBlock, MathText } from './MathText';

interface ElectronicDrillCardProps {
  drill: ElectronicDrill;
  completed: boolean;
  onComplete: () => void;
}

const ElectronicDrillCard: React.FC<ElectronicDrillCardProps> = ({
  drill,
  completed,
  onComplete,
}) => {
  // Classify state: rowId -> selected category
  const [rowChoices, setRowChoices] = useState<Record<string, string>>({});
  // Step-builder state: slotIdx -> selected option index
  const [slotChoices, setSlotChoices] = useState<Record<number, number>>({});
  const [stepChecked, setStepChecked] = useState(false);
  // Rapid-choice state
  const [rapidChoice, setRapidChoice] = useState<number | null>(null);

  const handleClassifyPick = (rowId: string, cat: string) => {
    const next = { ...rowChoices, [rowId]: cat };
    setRowChoices(next);
    if (
      drill.rows &&
      drill.rows.every((r) => next[r.id] === r.correctCategory)
    ) {
      onComplete();
    }
  };

  const handleStepCheck = () => {
    setStepChecked(true);
    if (
      drill.slots &&
      drill.slots.every((s, idx) => slotChoices[idx] === s.correctIndex)
    ) {
      onComplete();
    }
  };

  const handleRapidPick = (idx: number) => {
    setRapidChoice(idx);
    if (idx === drill.correctIndex) {
      onComplete();
    }
  };

  const resetCard = () => {
    setRowChoices({});
    setSlotChoices({});
    setStepChecked(false);
    setRapidChoice(null);
  };

  const kindLabel =
    drill.kind === 'classify'
      ? 'Tap-to-Classify'
      : drill.kind === 'step-builder'
        ? 'Electronic Step Builder'
        : 'Rapid No-Paper Check';

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-cyan-100 px-2 py-0.5 text-[11px] font-bold text-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-300">
              {kindLabel}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Completed
              </span>
            )}
          </div>
          <h4 className="mt-1.5 font-serif text-base font-bold text-slate-900 dark:text-white">
            {drill.title}
          </h4>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
            <MathText text={drill.subtitle} />
          </p>
        </div>
        <button
          type="button"
          onClick={resetCard}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500 hover:border-navy-400 hover:text-navy-700 dark:border-slate-700 dark:text-slate-400"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* KIND 1: CLASSIFY */}
      {drill.kind === 'classify' && drill.categories && drill.rows && (
        <div className="mt-4 space-y-3">
          {drill.rows.map((row) => {
            const picked = rowChoices[row.id];
            const isRight = picked === row.correctCategory;
            return (
              <div
                key={row.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={row.expression} />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {drill.categories?.map((cat) => {
                    const active = picked === cat;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                    if (active) {
                      cls = isRight
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                    }
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleClassifyPick(row.id, cat)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${cls}`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div
                    className={`mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed ${
                      isRight
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {isRight ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      {isRight ? '' : `Try again (expected: ${row.correctCategory}). `}
                      <MathText text={row.explanation} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* KIND 2: STEP BUILDER */}
      {drill.kind === 'step-builder' && drill.slots && (
        <div className="mt-4 space-y-4">
          {drill.prompt && (
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={drill.prompt} />
            </div>
          )}

          {drill.table && (
            <div className="overflow-x-auto">
              <table className="w-full max-w-md border-collapse text-center text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    {drill.table.headers.map((h, i) => (
                      <th key={i} className="px-3 py-1.5 font-semibold">
                        <MathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {drill.table.rows.map((r, ri) => (
                    <tr key={ri} className="border-b border-slate-200 dark:border-slate-800">
                      {r.map((c, ci) => (
                        <td key={ci} className="px-3 py-1.5 font-mono tabular-nums">
                          <MathText text={c} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-3">
            {drill.slots.map((slot, sIdx) => {
              const picked = slotChoices[sIdx];
              const isRight = picked === slot.correctIndex;
              return (
                <div
                  key={sIdx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="mb-2 text-xs font-bold text-navy-700 dark:text-blue-300">
                    {slot.label}
                  </div>
                  <div className="space-y-1.5">
                    {slot.options.map((opt, oIdx) => {
                      const active = picked === oIdx;
                      let cls =
                        'border-slate-200 bg-white text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                      if (stepChecked && active) {
                        cls = isRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                      } else if (active) {
                        cls =
                          'border-navy-700 bg-navy-50 text-navy-900 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setSlotChoices((prev) => ({ ...prev, [sIdx]: oIdx }));
                            setStepChecked(false);
                          }}
                          className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                        >
                          <MathText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                  {stepChecked && !isRight && (
                    <div className="mt-2 text-[11px] leading-relaxed text-rose-700 dark:text-rose-300">
                      <MathText text={slot.wrongHint} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!drill.slots.every((_, idx) => slotChoices[idx] !== undefined)}
            onClick={handleStepCheck}
            className="rounded-xl bg-navy-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 disabled:opacity-40 dark:bg-blue-600"
          >
            Verify Assembled Steps
          </button>

          {stepChecked &&
            drill.slots.every((s, idx) => slotChoices[idx] === s.correctIndex) && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Perfect Electronic Assembly!
                </div>
                {drill.assembledLatex && <MathBlock math={drill.assembledLatex} />}
                {drill.summaryNote && (
                  <p className="text-xs leading-relaxed">
                    <MathText text={drill.summaryNote} />
                  </p>
                )}
              </div>
            )}
        </div>
      )}

      {/* KIND 3: RAPID CHOICE */}
      {drill.kind === 'rapid-choice' && drill.choices && (
        <div className="mt-4 space-y-3">
          {drill.prompt && (
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={drill.prompt} />
            </div>
          )}

          {drill.table && (
            <div className="overflow-x-auto">
              <table className="w-full max-w-md border-collapse text-center text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    {drill.table.headers.map((h, i) => (
                      <th key={i} className="px-3 py-1.5 font-semibold">
                        <MathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {drill.table.rows.map((r, ri) => (
                    <tr key={ri} className="border-b border-slate-200 dark:border-slate-800">
                      {r.map((c, ci) => (
                        <td key={ci} className="px-3 py-1.5 font-mono tabular-nums">
                          <MathText text={c} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid gap-2 sm:grid-cols-2">
            {drill.choices.map((ch, idx) => {
              const picked = rapidChoice === idx;
              const isRight = idx === drill.correctIndex;
              let cls =
                'border-slate-200 bg-slate-50/50 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800/50';
              if (rapidChoice !== null) {
                if (isRight) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
                } else if (picked) {
                  cls =
                    'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleRapidPick(idx)}
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>
                    <MathText text={ch} />
                  </span>
                </button>
              );
            })}
          </div>

          {rapidChoice !== null && drill.explanation && (
            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                rapidChoice === drill.correctIndex
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/35 dark:text-rose-100'
              }`}
            >
              <MathText text={drill.explanation} />
            </div>
          )}
        </div>
      )}
    </article>
  );
};

interface ElectronicUnitSectionProps {
  moduleId: ModuleId;
  unitLabel: string;
  completedIds: string[];
  onCompleteDrill: (id: string) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
}

export const ElectronicUnitSection: React.FC<ElectronicUnitSectionProps> = ({
  moduleId,
  unitLabel,
  completedIds,
  onCompleteDrill,
  onOpenToolkit,
}) => {
  const drills = getElectronicDrillsForModule(moduleId);
  const doneCount = drills.filter((d) => completedIds.includes(d.id)).length;

  return (
    <section
      id={`electronic-${moduleId}`}
      className="space-y-4 rounded-3xl border-2 border-cyan-200/90 bg-cyan-50/30 p-5 sm:p-6 dark:border-cyan-900/60 dark:bg-cyan-950/15"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-700 px-3 py-0.5 text-xs font-bold text-white dark:bg-cyan-600">
              <Laptop className="h-3.5 w-3.5" />
              COMPUTER-ONLY SECTION • NO PAPER OR CALCULATOR NEEDED
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-cyan-800 shadow-xs dark:bg-slate-900 dark:text-cyan-300">
              {doneCount}/{drills.length} done
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            {unitLabel} — All-Electronic Interactive Drills
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Solve right on your screen using tap-to-classify grids, step builders, and mental
            checks—plus the built-in electronic calculator and digital whiteboard whenever you want.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenToolkit('calc')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300 bg-white px-3 py-2 text-xs font-semibold text-cyan-900 shadow-xs transition hover:bg-cyan-50 dark:border-cyan-800 dark:bg-slate-900 dark:text-cyan-200"
          >
            <Calculator className="h-3.5 w-3.5" />
            Built-In Calculator
          </button>
          <button
            type="button"
            onClick={() => onOpenToolkit('scratchpad')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300 bg-white px-3 py-2 text-xs font-semibold text-cyan-900 shadow-xs transition hover:bg-cyan-50 dark:border-cyan-800 dark:bg-slate-900 dark:text-cyan-200"
          >
            <PenTool className="h-3.5 w-3.5" />
            Digital Scratchpad
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {drills.map((drill) => (
          <ElectronicDrillCard
            key={drill.id}
            drill={drill}
            completed={completedIds.includes(drill.id)}
            onComplete={() => onCompleteDrill(drill.id)}
          />
        ))}
      </div>
    </section>
  );
};
