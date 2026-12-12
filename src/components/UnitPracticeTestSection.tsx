import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  PenTool,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { ModuleId, PracticeBankProblem } from '../types/study';
import type { UnitTestAttempt, UnitTestModuleStats } from '../hooks/useUnitTestProgress';
import { MODULE_BANK_COUNTS } from '../data/practiceBank';
import {
  difficultyBadgeClass,
  formatDuration,
  sampleUnitTestQuestions,
} from '../utils/testSampler';
import { MathText } from './MathText';
import { parseNumericExpression } from './QuizEngine';

interface UnitPracticeTestSectionProps {
  moduleId: ModuleId;
  moduleNumber: number;
  unitShortTitle: string;
  stats: UnitTestModuleStats;
  onRecordResult: (moduleId: ModuleId, attempt: Omit<UnitTestAttempt, 'timestamp'>) => void;
  onRecordBankAnswer: (problemId: string, correct: boolean) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
}

const PRESETS = [
  {
    id: 'quick',
    count: 6,
    minutes: 15,
    title: 'Quick Unit Test (6 Qs)',
    desc: '15 min • 6 distinct sub-topics',
  },
  {
    id: 'standard',
    count: 8,
    minutes: 18,
    title: 'Standard Unit Test (8 Qs)',
    desc: '18 min • Recommended pacing',
  },
  {
    id: 'full',
    count: 10,
    minutes: 20,
    title: 'Full Unit Test (10 Qs)',
    desc: '20 min • Broadest unit coverage',
  },
] as const;

type PresetId = (typeof PRESETS)[number]['id'];

export const UnitPracticeTestSection: React.FC<UnitPracticeTestSectionProps> = ({
  moduleId,
  moduleNumber,
  unitShortTitle,
  stats,
  onRecordResult,
  onRecordBankAnswer,
  onOpenToolkit,
}) => {
  const [phase, setPhase] = useState<'setup' | 'active' | 'results'>('setup');
  const [presetId, setPresetId] = useState<PresetId>('standard');
  const [diffMode, setDiffMode] = useState<'balanced' | 'core' | 'challenge'>('balanced');
  const [timed, setTimed] = useState<boolean>(true);

  const [questions, setQuestions] = useState<PracticeBankProblem[]>([]);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [graded, setGraded] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(18 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[1];
  const bankTotal = MODULE_BANK_COUNTS[moduleId];

  // Reset test screen when switching modules
  useEffect(() => {
    setPhase('setup');
    setQuestions([]);
    setMcqAnswers({});
    setNumAnswers({});
    setFlagged({});
    setGraded({});
  }, [moduleId]);

  const gradeTest = useCallback(() => {
    const results: Record<string, boolean> = {};
    let rightCount = 0;

    for (const q of questions) {
      let ok = false;
      if (q.type === 'mcq') {
        ok = mcqAnswers[q.id] === q.correctIndex;
      } else {
        const parsed = parseNumericExpression(numAnswers[q.id] ?? '');
        const tol = q.tolerance ?? 0.015;
        ok =
          parsed !== null &&
          q.numericAnswer !== undefined &&
          Math.abs(parsed - q.numericAnswer) <= tol;
      }
      results[q.id] = ok;
      if (ok) rightCount++;
      onRecordBankAnswer(q.id, ok);
    }

    const total = questions.length;
    const pct = total > 0 ? Math.round((rightCount / total) * 100) : 0;
    setGraded(results);
    onRecordResult(moduleId, {
      scorePercent: pct,
      correct: rightCount,
      total,
      secondsUsed: elapsedSeconds,
    });
    setPhase('results');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [
    questions,
    mcqAnswers,
    numAnswers,
    elapsedSeconds,
    moduleId,
    onRecordBankAnswer,
    onRecordResult,
  ]);

  // Countdown & elapsed timer during active test
  useEffect(() => {
    if (phase !== 'active') return;
    if (timed && secondsLeft <= 0) {
      gradeTest();
      return;
    }
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timed) {
        setSecondsLeft((s) => Math.max(0, s - 1));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timed, secondsLeft, gradeTest]);

  const startTest = () => {
    const sampled = sampleUnitTestQuestions(moduleId, activePreset.count, diffMode);
    setQuestions(sampled);
    setMcqAnswers({});
    setNumAnswers({});
    setFlagged({});
    setGraded({});
    setSecondsLeft(activePreset.minutes * 60);
    setElapsedSeconds(0);
    setPhase('active');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const answeredCount = questions.filter((q) =>
    q.type === 'mcq' ? mcqAnswers[q.id] !== undefined : (numAnswers[q.id] ?? '').trim().length > 0,
  ).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  return (
    <section
      ref={sectionRef}
      id={`unit-test-${moduleId}`}
      className="space-y-5 rounded-3xl border-2 border-emerald-200/90 bg-emerald-50/30 p-5 sm:p-6 dark:border-emerald-900/60 dark:bg-emerald-950/15"
    >
      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-0.5 text-xs font-bold text-white dark:bg-emerald-600">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  TIMED UNIT PRACTICE TEST • 15–20 MIN
                </span>
                {stats.bestScore !== null && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800 shadow-xs dark:bg-slate-900 dark:text-emerald-300">
                    Best: {stats.bestScore}% ({stats.attempts} taken)
                  </span>
                )}
              </div>
              <h2 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                Unit {moduleNumber}: {unitShortTitle} — Random Practice Test
              </h2>
              <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
                Simulate a real 15–20 minute quiz on Unit {moduleNumber}. Each test randomly draws{' '}
                <strong>6–10 stratified questions</strong> from across all sub-topics in this
                unit&apos;s {bankTotal}-problem bank—with no answer peeking until you submit.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenToolkit('calc')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-900 shadow-xs transition hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
              >
                <Calculator className="h-3.5 w-3.5" />
                Calculator
              </button>
              <button
                type="button"
                onClick={() => onOpenToolkit('scratchpad')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-900 shadow-xs transition hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
              >
                <PenTool className="h-3.5 w-3.5" />
                Scratchpad
              </button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Configuration Panel */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Test Length &amp; Time Limit
                </div>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {PRESETS.map((p) => {
                    const selected = presetId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPresetId(p.id)}
                        className={`rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/35'
                            : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {p.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {p.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Difficulty Mix
                  </div>
                  <div className="mt-1.5 flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                    {(
                      [
                        ['balanced', 'Balanced'],
                        ['core', 'Core Focus'],
                        ['challenge', 'AP Challenge'],
                      ] as const
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDiffMode(val)}
                        className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                          diffMode === val
                            ? 'bg-white text-emerald-800 shadow-xs dark:bg-slate-900 dark:text-emerald-300'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {activePreset.minutes}-Minute Timer
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Auto-grades at 0:00
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={timed}
                    onChange={(e) => setTimed(e.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={startTest}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Play className="h-4 w-4" />
                Start Random Unit {moduleNumber} Test ({activePreset.count} Qs
                {timed ? ` • ${activePreset.minutes} min` : ''})
              </button>
            </div>

            {/* History Summary */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Unit {moduleNumber} Test History
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <div className="text-slate-500 dark:text-slate-400">Best Score</div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400">
                      {stats.bestScore !== null ? `${stats.bestScore}%` : '—'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <div className="text-slate-500 dark:text-slate-400">Tests Taken</div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                      {stats.attempts}
                    </div>
                  </div>
                </div>

                {stats.recent.length > 0 ? (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Recent Attempts
                    </div>
                    {stats.recent.slice(0, 3).map((att, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-slate-100 px-2.5 py-1.5 text-xs dark:border-slate-800"
                      >
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                          {att.correct}/{att.total} ({att.scorePercent}%)
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {formatDuration(att.secondsUsed)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    No Unit {moduleNumber} tests completed yet. Every run generates a fresh
                    randomized set from all {bankTotal} problems in this unit.
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ACTIVE TEST PHASE */}
      {phase === 'active' && (
        <div className="space-y-4">
          <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-emerald-800 dark:bg-slate-900/95">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-serif text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                Unit {moduleNumber} Timed Test
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {answeredCount}/{questions.length} answered
              </span>
              {flaggedCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                  <Flag className="h-3 w-3" />
                  {flaggedCount}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {timed ? (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-bold tabular-nums ${
                    secondsLeft <= 60
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                      : secondsLeft <= 180
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                        : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(secondsLeft)}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(elapsedSeconds)}
                </span>
              )}
              <button
                type="button"
                onClick={() => onOpenToolkit('calc')}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Calc
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Exit this practice test without grading?')) {
                    setPhase('setup');
                  }
                }}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:text-slate-400"
              >
                Exit
              </button>
              <button
                type="button"
                onClick={gradeTest}
                className="rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                Submit &amp; Grade
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {questions.map((q, idx) => {
              const isFlagged = Boolean(flagged[q.id]);
              return (
                <article
                  key={q.id}
                  className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
                    isFlagged
                      ? 'border-amber-400 dark:border-amber-600'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-emerald-800 dark:text-emerald-400">
                        Question {idx + 1} of {questions.length}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {q.topic}
                      </span>
                      <span className={`rounded px-2 py-0.5 text-[11px] font-bold ${difficultyBadgeClass(q.difficulty)}`}>
                        {q.difficulty}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                        isFlagged
                          ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-slate-200 text-slate-500 hover:border-amber-300 dark:border-slate-700 dark:text-slate-400'
                      }`}
                    >
                      <Flag className="h-3 w-3" />
                      {isFlagged ? 'Flagged' : 'Flag'}
                    </button>
                  </div>

                  <div className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                    <MathText text={q.prompt} />
                  </div>

                  {q.table && (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                            {q.table.headers.map((h, i) => (
                              <th key={i} className="px-3 py-1.5 font-semibold">
                                <MathText text={h} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {q.table.rows.map((row, rIdx) => (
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

                  {q.type === 'mcq' && q.choices && (
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {q.choices.map((ch, cIdx) => {
                        const picked = mcqAnswers[q.id] === cIdx;
                        return (
                          <button
                            key={cIdx}
                            type="button"
                            onClick={() =>
                              setMcqAnswers((prev) => ({ ...prev, [q.id]: cIdx }))
                            }
                            className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                              picked
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100'
                                : 'border-slate-200 bg-slate-50/50 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800/40'
                            }`}
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                              {String.fromCharCode(65 + cIdx)}
                            </span>
                            <span className="min-w-0 flex-1">
                              <MathText text={ch} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'numeric' && (
                    <div className="mt-4">
                      <input
                        type="text"
                        value={numAnswers[q.id] ?? ''}
                        onChange={(e) =>
                          setNumAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        placeholder={
                          q.unitHint ?? 'Enter fraction, decimal, pi, e, sqrt(), or ln()'
                        }
                        className="w-72 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={gradeTest}
              className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-500"
            >
              Submit &amp; Grade Unit {moduleNumber} Test ({answeredCount}/{questions.length}{' '}
              answered)
            </button>
          </div>
        </div>
      )}

      {/* RESULTS PHASE */}
      {phase === 'results' && (
        <div className="space-y-6">
          {(() => {
            const total = questions.length;
            const correct = questions.filter((q) => graded[q.id]).length;
            const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

            // Group by sub-topic
            const topicMap = new Map<string, { right: number; total: number }>();
            for (const q of questions) {
              const cur = topicMap.get(q.topic) ?? { right: 0, total: 0 };
              cur.total++;
              if (graded[q.id]) cur.right++;
              topicMap.set(q.topic, cur);
            }
            const topicBreakdown = Array.from(topicMap.entries());

            return (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        Unit {moduleNumber} Practice Test Report • Time: {formatDuration(elapsedSeconds)}
                      </div>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                        Score: {correct} / {total} ({pct}%)
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {pct >= 85
                          ? `Strong Unit ${moduleNumber} command! Try another random test or move on to the next unit.`
                          : pct >= 65
                            ? 'Solid progress! Drill the missed sub-topics in the Practice Bank below, then retake.'
                            : 'Great diagnostic run! Review the worked solutions below and drill those sub-topics in the Practice Bank.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={startTest}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-600 dark:bg-emerald-600"
                      >
                        <Shuffle className="h-4 w-4" />
                        New Random Test
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhase('setup')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Change Settings
                      </button>
                    </div>
                  </div>

                  {/* Sub-Topic Breakdown */}
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {topicBreakdown.map(([topicName, info]) => {
                      const tp = Math.round((info.right / info.total) * 100);
                      return (
                        <div
                          key={topicName}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                            <span className="truncate text-slate-700 dark:text-slate-200">
                              {topicName}
                            </span>
                            <span
                              className={`shrink-0 font-mono font-bold ${
                                tp === 100
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : tp >= 50
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {info.right}/{info.total}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Detailed Worked Solutions */}
                <div className="space-y-3.5">
                  <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                    Question-by-Question Review
                  </h4>
                  {questions.map((q, idx) => {
                    const ok = graded[q.id];
                    return (
                      <div
                        key={q.id}
                        className={`rounded-2xl border bg-white p-5 dark:bg-slate-900 ${
                          ok
                            ? 'border-emerald-200 dark:border-emerald-900/50'
                            : 'border-rose-200 dark:border-rose-900/50'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2 font-bold">
                            {ok ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <XCircle className="h-4 w-4 text-rose-600" />
                            )}
                            <span>Question {idx + 1}</span>
                            <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                              {q.topic}
                            </span>
                            <span className="font-mono text-[11px] font-normal text-slate-400">
                              {q.sourceRef}
                            </span>
                          </div>
                          <span
                            className={`font-semibold ${
                              ok
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {ok ? 'Correct' : 'Missed'}
                          </span>
                        </div>

                        <div className="mt-2.5 text-sm text-slate-800 dark:text-slate-200">
                          <MathText text={q.prompt} />
                        </div>

                        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                          {q.type === 'mcq' && q.choices && q.correctIndex !== undefined && (
                            <div className="mb-1.5 space-y-0.5">
                              <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                                Correct Answer: <MathText text={q.choices[q.correctIndex]} />
                              </div>
                              {!ok && (
                                <div className="text-rose-600 dark:text-rose-400">
                                  Your Selection:{' '}
                                  {mcqAnswers[q.id] !== undefined ? (
                                    <MathText text={q.choices[mcqAnswers[q.id]]} />
                                  ) : (
                                    'No answer selected'
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                          {q.type === 'numeric' && q.numericDisplay && (
                            <div className="mb-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                              Correct Answer: <MathText text={q.numericDisplay} /> (Your entry:{' '}
                              <span className="font-mono">{numAnswers[q.id] || 'blank'}</span>)
                            </div>
                          )}
                          <MathText text={q.explanation} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      )}
    </section>
  );
};
