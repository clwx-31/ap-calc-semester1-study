import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Dumbbell,
  Flame,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  List,
  PenTool,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { DifficultyLevel, ModuleId, PracticeBankProblem } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import { getPracticeBankForModule } from '../data/practiceBank';
import { MathText } from './MathText';
import { parseNumericExpression } from './QuizEngine';

interface ProblemCardProps {
  problem: PracticeBankProblem;
  displayIndex: number;
  totalInFilter: number;
  savedStatus?: ProblemStatus;
  onRecord: (problemId: string, correct: boolean) => void;
  onNext?: () => void;
}

const BankProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  displayIndex,
  totalInFilter,
  savedStatus,
  onRecord,
  onNext,
}) => {
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [numInput, setNumInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Reset local interactive state whenever the displayed problem changes
  useEffect(() => {
    setSelectedMcq(null);
    setNumInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setShowHint(false);
  }, [problem.id]);

  const handleMcqPick = (idx: number) => {
    setSelectedMcq(idx);
    const ok = idx === problem.correctIndex;
    setSubmitted(true);
    setIsCorrect(ok);
    onRecord(problem.id, ok);
  };

  const handleNumericSubmit = () => {
    const parsed = parseNumericExpression(numInput);
    const tol = problem.tolerance ?? 0.015;
    const ok =
      parsed !== null &&
      problem.numericAnswer !== undefined &&
      Math.abs(parsed - problem.numericAnswer) <= tol;
    setSubmitted(true);
    setIsCorrect(ok);
    onRecord(problem.id, ok);
  };

  const diffBadge =
    problem.difficulty === 'Core'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : problem.difficulty === 'Standard'
        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
        : 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300';

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-full bg-navy-700 px-2.5 font-mono text-xs font-bold text-white dark:bg-blue-600">
            #{displayIndex} / {totalInFilter}
          </span>
          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
            {problem.topic}
          </span>
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${diffBadge}`}>
            {problem.difficulty}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {problem.sourceRef}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {savedStatus === 'correct' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3" />
              Mastered
            </span>
          )}
          {savedStatus === 'wrong' && !submitted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">
              <XCircle className="h-3 w-3" />
              Retry Missed
            </span>
          )}
        </div>
      </div>

      {/* Prompt */}
      <div className="mt-3.5 text-sm leading-relaxed text-slate-800 sm:text-[15px] dark:text-slate-100">
        <MathText text={problem.prompt} />
      </div>

      {/* Optional Data Table */}
      {problem.table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full max-w-xl border-collapse text-center text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                {problem.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-1.5 font-semibold">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {problem.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-200 dark:border-slate-800">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-1.5 font-mono tabular-nums">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Hint Toggle */}
      <div className="mt-3">
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          {showHint ? 'Hide Hint' : 'Show Hint'}
        </button>
        {showHint && (
          <div className="mt-2 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/50 dark:bg-amber-950/25 dark:text-amber-100">
            <MathText text={problem.hint} />
          </div>
        )}
      </div>

      {/* MCQ Choices */}
      {problem.type === 'mcq' && problem.choices && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {problem.choices.map((choice, cIdx) => {
            const isPicked = selectedMcq === cIdx;
            const isRightChoice = cIdx === problem.correctIndex;
            let cls =
              'border-slate-200 bg-slate-50/60 hover:border-navy-400 hover:bg-navy-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-blue-500/60';
            if (submitted) {
              if (isRightChoice) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
              } else if (isPicked && !isRightChoice) {
                cls =
                  'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100';
              } else {
                cls = 'border-slate-200 opacity-60 dark:border-slate-800';
              }
            }

            return (
              <button
                key={cIdx}
                type="button"
                onClick={() => handleMcqPick(cIdx)}
                className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                  {String.fromCharCode(65 + cIdx)}
                </span>
                <span className="min-w-0 flex-1">
                  <MathText text={choice} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Numeric Entry */}
      {problem.type === 'numeric' && (
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={numInput}
            onChange={(e) => setNumInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleNumericSubmit();
            }}
            placeholder={problem.unitHint ?? 'Enter exact fraction, decimal, pi, e, sqrt(), ln()'}
            className="w-72 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-blue-500"
          />
          <button
            type="button"
            onClick={handleNumericSubmit}
            className="rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Check Answer
          </button>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <HelpCircle className="h-3.5 w-3.5" />
            Accepts fractions, decimals, <code className="font-mono">pi</code>,{' '}
            <code className="font-mono">e</code>, <code className="font-mono">sqrt()</code>,{' '}
            <code className="font-mono">ln()</code>
          </span>
        </div>
      )}

      {/* Feedback & Worked Solution */}
      {submitted && (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/75 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100'
              : 'border-rose-200 bg-rose-50/75 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/35 dark:text-rose-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span>
                    Not quite.
                    {problem.type === 'numeric' && problem.numericDisplay && (
                      <>
                        {' '}
                        Expected: <MathText text={problem.numericDisplay} />
                      </>
                    )}
                  </span>
                </>
              )}
            </div>
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                Next Problem
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="mt-2 leading-relaxed">
            <MathText text={problem.explanation} />
          </div>
        </div>
      )}
    </article>
  );
};

interface PracticeBankSectionProps {
  moduleId: ModuleId;
  moduleNumber: number;
  unitShortTitle: string;
  results: Record<string, ProblemStatus>;
  streak: number;
  bestStreak: number;
  onRecordAnswer: (problemId: string, correct: boolean) => void;
  onResetModule: (problemIds: string[]) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
}

const PAGE_SIZE = 15;

export const PracticeBankSection: React.FC<PracticeBankSectionProps> = ({
  moduleId,
  moduleNumber,
  unitShortTitle,
  results,
  streak,
  bestStreak,
  onRecordAnswer,
  onResetModule,
  onOpenToolkit,
}) => {
  const allProblems = useMemo(() => getPracticeBankForModule(moduleId), [moduleId]);

  const topics = useMemo(() => {
    const map = new Map<string, PracticeBankProblem[]>();
    for (const p of allProblems) {
      const list = map.get(p.topic) ?? [];
      list.push(p);
      map.set(p.topic, list);
    }
    return Array.from(map.entries()).map(([name, items]) => ({ name, items }));
  }, [allProblems]);

  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [selectedDiff, setSelectedDiff] = useState<'ALL' | DifficultyLevel>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'UNSOLVED' | 'MISSED' | 'MASTERED'>('ALL');
  const [viewMode, setViewMode] = useState<'focus' | 'sheet'>('focus');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [focusIdx, setFocusIdx] = useState<number>(0);
  const [sheetPage, setSheetPage] = useState<number>(0);

  // Reset filters when switching modules
  useEffect(() => {
    setSelectedTopic('ALL');
    setSelectedDiff('ALL');
    setSelectedStatus('ALL');
    setShuffledOrder(null);
    setFocusIdx(0);
    setSheetPage(0);
  }, [moduleId]);

  const filteredProblems = useMemo(() => {
    let base = allProblems;
    if (shuffledOrder) {
      const byId = new Map(allProblems.map((p) => [p.id, p]));
      base = shuffledOrder
        .map((id) => byId.get(id))
        .filter((p): p is PracticeBankProblem => p !== undefined);
    }
    return base.filter((p) => {
      if (selectedTopic !== 'ALL' && p.topic !== selectedTopic) return false;
      if (selectedDiff !== 'ALL' && p.difficulty !== selectedDiff) return false;
      const st = results[p.id];
      if (selectedStatus === 'UNSOLVED' && st !== undefined) return false;
      if (selectedStatus === 'MISSED' && st !== 'wrong') return false;
      if (selectedStatus === 'MASTERED' && st !== 'correct') return false;
      return true;
    });
  }, [allProblems, shuffledOrder, selectedTopic, selectedDiff, selectedStatus, results]);

  // Keep focusIdx and sheetPage in bounds whenever filter changes
  useEffect(() => {
    setFocusIdx((i) => (filteredProblems.length === 0 ? 0 : Math.min(i, filteredProblems.length - 1)));
    setSheetPage(0);
  }, [selectedTopic, selectedDiff, selectedStatus, shuffledOrder, filteredProblems.length]);

  const masteredCount = allProblems.filter((p) => results[p.id] === 'correct').length;
  const missedCount = allProblems.filter((p) => results[p.id] === 'wrong').length;
  const pct = allProblems.length > 0 ? Math.round((masteredCount / allProblems.length) * 100) : 0;

  const handleShuffle = () => {
    const ids = allProblems.map((p) => p.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setFocusIdx(0);
  };

  const handleJumpRandomUnsolved = () => {
    if (filteredProblems.length === 0) return;
    const unsolvedIndices = filteredProblems
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => results[p.id] !== 'correct')
      .map(({ idx }) => idx);
    const pool = unsolvedIndices.length > 0 ? unsolvedIndices : filteredProblems.map((_, idx) => idx);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setFocusIdx(pick);
  };

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const pageProblems = filteredProblems.slice(sheetPage * PAGE_SIZE, (sheetPage + 1) * PAGE_SIZE);
  const currentFocusProblem = filteredProblems[focusIdx];

  return (
    <section
      id={`practice-bank-${moduleId}`}
      className="space-y-5 rounded-3xl border-2 border-indigo-200/90 bg-indigo-50/30 p-5 sm:p-6 dark:border-indigo-900/60 dark:bg-indigo-950/15"
    >
      {/* Header Banner */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-700 px-3 py-0.5 text-xs font-bold text-white dark:bg-indigo-600">
              <Dumbbell className="h-3.5 w-3.5" />
              HIGH-REPETITION PRACTICE BANK • {allProblems.length} PROBLEMS
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-800 shadow-xs dark:bg-slate-900 dark:text-indigo-300">
              {masteredCount}/{allProblems.length} mastered ({pct}%)
            </span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                Streak: {streak} (Best: {bestStreak})
              </span>
            )}
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            Unit {moduleNumber}: {unitShortTitle} — Complete Variation Drill Bank
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Built directly from the <strong>Semester 1 Review Packet</strong> and{' '}
            <strong>Hughes-Hallett Calculus (6th Ed.)</strong> to drill every concept, edge case,
            and AP exam trap through repetition. Filter by sub-topic to hammer one skill or shuffle
            all {allProblems.length} problems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenToolkit('calc')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-900 shadow-xs transition hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200"
          >
            <Calculator className="h-3.5 w-3.5" />
            Calculator
          </button>
          <button
            type="button"
            onClick={() => onOpenToolkit('scratchpad')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-900 shadow-xs transition hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200"
          >
            <PenTool className="h-3.5 w-3.5" />
            Scratchpad
          </button>
          {(masteredCount > 0 || missedCount > 0) && (
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    `Reset all ${allProblems.length} Practice Bank checkmarks for Unit ${moduleNumber}?`,
                  )
                ) {
                  onResetModule(allProblems.map((p) => p.id));
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Unit
            </button>
          )}
        </div>
      </div>

      {/* Mastery Progress Bar */}
      <div className="space-y-1">
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/90 dark:bg-slate-900">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex flex-wrap justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>
            Mastered: <strong className="text-emerald-700 dark:text-emerald-400">{masteredCount}</strong> •
            Needs Retry: <strong className="text-rose-600 dark:text-rose-400">{missedCount}</strong> •
            Remaining: <strong>{allProblems.length - masteredCount}</strong>
          </span>
          <span>Showing {filteredProblems.length} matching problem(s)</span>
        </div>
      </div>

      {/* Sub-Topic Filter Pills */}
      <div className="space-y-2">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Filter by Sub-Topic ({topics.length} skill groups)
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedTopic('ALL')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              selectedTopic === 'ALL'
                ? 'bg-indigo-700 text-white shadow-xs dark:bg-indigo-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            All Topics ({allProblems.length})
          </button>
          {topics.map((t) => {
            const tMastered = t.items.filter((p) => results[p.id] === 'correct').length;
            const active = selectedTopic === t.name;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setSelectedTopic(t.name)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-700 text-white shadow-xs dark:bg-indigo-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <span>{t.name}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : tMastered === t.items.length
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tMastered}/{t.items.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar: Difficulty + Status + Shuffle + View Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {/* Difficulty */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            {(['ALL', 'Core', 'Standard', 'Challenge'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDiff(d)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  selectedDiff === d
                    ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {d === 'ALL' ? 'All Levels' : d}
              </button>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            {(
              [
                ['ALL', 'All'],
                ['UNSOLVED', 'Unsolved'],
                ['MISSED', `Missed (${missedCount})`],
                ['MASTERED', 'Mastered'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedStatus(val)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  selectedStatus === val
                    ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={shuffledOrder ? () => setShuffledOrder(null) : handleShuffle}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              shuffledOrder
                ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            {shuffledOrder ? 'Shuffled (Unshuffle)' : 'Shuffle Order'}
          </button>

          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'focus'
                  ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Focus Drill
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sheet')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'sheet'
                  ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Sheet View
            </button>
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {filteredProblems.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No problems match the current filter combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic('ALL');
              setSelectedDiff('ALL');
              setSelectedStatus('ALL');
            }}
            className="mt-3 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* FOCUS DRILL MODE (1-by-1 high-speed repetition) */}
      {viewMode === 'focus' && currentFocusProblem && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={focusIdx === 0}
                onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={focusIdx >= filteredProblems.length - 1}
                onClick={() =>
                  setFocusIdx((i) => Math.min(filteredProblems.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleJumpRandomUnsolved}
                className="inline-flex items-center gap-1 rounded-xl bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Random Unsolved
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Jump to #</span>
              <input
                type="number"
                min={1}
                max={filteredProblems.length}
                value={focusIdx + 1}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  if (Number.isFinite(n) && n >= 1 && n <= filteredProblems.length) {
                    setFocusIdx(n - 1);
                  }
                }}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <span>of {filteredProblems.length}</span>
            </div>
          </div>

          <BankProblemCard
            problem={currentFocusProblem}
            displayIndex={focusIdx + 1}
            totalInFilter={filteredProblems.length}
            savedStatus={results[currentFocusProblem.id]}
            onRecord={onRecordAnswer}
            onNext={
              focusIdx < filteredProblems.length - 1
                ? () => setFocusIdx((i) => i + 1)
                : handleJumpRandomUnsolved
            }
          />
        </div>
      )}

      {/* SHEET MODE (Paginated 15 per page) */}
      {viewMode === 'sheet' && filteredProblems.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
              Showing problems <strong>{sheetPage * PAGE_SIZE + 1}</strong>–
              <strong>
                {Math.min((sheetPage + 1) * PAGE_SIZE, filteredProblems.length)}
              </strong>{' '}
              of <strong>{filteredProblems.length}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={sheetPage === 0}
                onClick={() => setSheetPage((p) => Math.max(0, p - 1))}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Prev Page
              </button>
              <span className="px-2 font-mono font-bold">
                Page {sheetPage + 1} / {totalPages}
              </span>
              <button
                type="button"
                disabled={sheetPage >= totalPages - 1}
                onClick={() => setSheetPage((p) => Math.min(totalPages - 1, p + 1))}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Next Page
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {pageProblems.map((prob, idx) => (
              <BankProblemCard
                key={prob.id}
                problem={prob}
                displayIndex={sheetPage * PAGE_SIZE + idx + 1}
                totalInFilter={filteredProblems.length}
                savedStatus={results[prob.id]}
                onRecord={onRecordAnswer}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={sheetPage === 0}
                onClick={() => {
                  setSheetPage((p) => Math.max(0, p - 1));
                  document
                    .getElementById(`practice-bank-${moduleId}`)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                ← Previous 15
              </button>
              <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                Page {sheetPage + 1} of {totalPages}
              </span>
              <button
                type="button"
                disabled={sheetPage >= totalPages - 1}
                onClick={() => {
                  setSheetPage((p) => Math.min(totalPages - 1, p + 1));
                  document
                    .getElementById(`practice-bank-${moduleId}`)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 dark:bg-indigo-600"
              >
                Next 15 →
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
