import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  PenTool,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { TOTAL_PRACTICE_BANK_COUNT } from '../data/practiceBank';
import type { PracticeBankProblem, RouteId } from '../types/study';
import {
  difficultyBadgeClass,
  formatDuration,
  sampleSemesterExamQuestions,
} from '../utils/testSampler';
import { MathText } from '../components/MathText';
import { parseNumericExpression } from '../components/QuizEngine';

interface FinalExamPageProps {
  bestScore: number | null;
  examsCompleted: number;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
  onRecordBankAnswer: (problemId: string, correct: boolean) => void;
  onRecordExamResult: (scorePercent: number) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
  onNavigate: (route: RouteId) => void;
}

const EXAM_PRESETS = [
  {
    id: 'sem-15',
    count: 15,
    minutes: 30,
    title: 'Compact Semester Exam (15 Qs • 30 min)',
    desc: 'Balanced mix across all 6 units (2–3 random problems per unit).',
    badge: '30 min',
  },
  {
    id: 'sem-18',
    count: 18,
    minutes: 40,
    title: 'Semester 1 Practice Exam (18 Qs • 40 min)',
    desc: 'Recommended! Exactly 3 random problems from every unit (all 6 modules).',
    badge: 'Recommended',
  },
  {
    id: 'sem-20',
    count: 20,
    minutes: 45,
    title: 'Full Semester Exam (20 Qs • 45 min)',
    desc: 'Full 45-minute simulation combining all 6 units across distinct sub-topics.',
    badge: '45 min',
  },
  {
    id: 'sem-36',
    count: 36,
    minutes: 75,
    title: 'AP Endurance Mega Final (36 Qs • 75 min)',
    desc: 'Extended stamina test: 6 random problems from every single unit.',
    badge: '75 min',
  },
] as const;

type ExamPresetId = (typeof EXAM_PRESETS)[number]['id'];

export const FinalExamPage: React.FC<FinalExamPageProps> = ({
  bestScore,
  examsCompleted,
  onRecordAnswer,
  onRecordBankAnswer,
  onRecordExamResult,
  onOpenToolkit,
  onNavigate,
}) => {
  const [phase, setPhase] = useState<'setup' | 'active' | 'results'>('setup');
  const [presetId, setPresetId] = useState<ExamPresetId>('sem-18');
  const [diffMode, setDiffMode] = useState<'balanced' | 'core' | 'challenge'>('balanced');
  const [timed, setTimed] = useState<boolean>(true);
  const [secondsLeft, setSecondsLeft] = useState<number>(40 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const [examQuestions, setExamQuestions] = useState<PracticeBankProblem[]>([]);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [gradedResults, setGradedResults] = useState<Record<string, boolean>>({});

  const activePreset = EXAM_PRESETS.find((p) => p.id === presetId) ?? EXAM_PRESETS[1];

  const gradeExam = useCallback(() => {
    const results: Record<string, boolean> = {};
    let correctCount = 0;

    for (const q of examQuestions) {
      let isRight = false;
      if (q.type === 'mcq') {
        isRight = mcqAnswers[q.id] === q.correctIndex;
      } else {
        const parsed = parseNumericExpression(numAnswers[q.id] ?? '');
        const tol = q.tolerance ?? 0.015;
        isRight =
          parsed !== null &&
          q.numericAnswer !== undefined &&
          Math.abs(parsed - q.numericAnswer) <= tol;
      }
      results[q.id] = isRight;
      if (isRight) correctCount++;
      onRecordBankAnswer(q.id, isRight);
      onRecordAnswer(q.id, isRight);
    }

    const pct =
      examQuestions.length > 0 ? Math.round((correctCount / examQuestions.length) * 100) : 0;
    setGradedResults(results);
    onRecordExamResult(pct);
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    examQuestions,
    mcqAnswers,
    numAnswers,
    onRecordAnswer,
    onRecordBankAnswer,
    onRecordExamResult,
  ]);

  useEffect(() => {
    if (phase !== 'active') return;
    if (timed && secondsLeft <= 0) {
      gradeExam();
      return;
    }
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timed) {
        setSecondsLeft((s) => Math.max(0, s - 1));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timed, secondsLeft, gradeExam]);

  const startExam = () => {
    const picked = sampleSemesterExamQuestions(activePreset.count, diffMode);
    setExamQuestions(picked);
    setMcqAnswers({});
    setNumAnswers({});
    setFlagged({});
    setGradedResults({});
    setSecondsLeft(activePreset.minutes * 60);
    setElapsedSeconds(0);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = examQuestions.filter((q) =>
    q.type === 'mcq' ? mcqAnswers[q.id] !== undefined : (numAnswers[q.id] ?? '').trim().length > 0,
  ).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  // SETUP SCREEN
  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <header className="space-y-2 border-b border-slate-200 pb-5 dark:border-slate-800">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
            FULL-SEMESTER PRACTICE EXAM • 30–45 MIN
          </span>
          <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
            Cumulative Semester 1 Practice Exam
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Test your readiness across <strong>all 6 Semester 1 units combined</strong>. Every run
            randomly samples balanced problems from our {TOTAL_PRACTICE_BANK_COUNT}-problem bank
            (Hughes-Hallett 6th Ed. + Semester 1 Review Packet), with module-by-module diagnostics
            and full KaTeX worked solutions.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Exam Length &amp; Time Limit
              </h2>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                {EXAM_PRESETS.map((opt) => {
                  const selected = presetId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPresetId(opt.id)}
                      className={`rounded-xl border p-4 text-left transition ${
                        selected
                          ? 'border-navy-700 bg-navy-50/70 dark:border-blue-500 dark:bg-blue-950/30'
                          : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {opt.title}
                        </div>
                        <span
                          className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            opt.badge === 'Recommended'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {opt.badge}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {opt.desc}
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
                      ['balanced', 'Balanced Mix'],
                      ['core', 'Core Focus'],
                      ['challenge', 'AP Challenge'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setDiffMode(val)}
                      className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                        diffMode === val
                          ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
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
                  <Clock className="h-4 w-4 text-navy-700 dark:text-blue-400" />
                  <div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {activePreset.minutes}-Minute Timer
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Auto-grades at 0:00
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => setTimed(e.target.checked)}
                  className="h-5 w-5 accent-navy-700"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={startExam}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Play className="h-4 w-4" />
              Begin Random Semester Exam ({activePreset.count} Qs
              {timed ? ` • ${activePreset.minutes} min` : ''})
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                Exam History
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Best Score</span>
                  <span className="font-mono font-bold text-navy-700 dark:text-blue-400">
                    {bestScore !== null ? `${bestScore}%` : 'Not attempted'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Completed Exams</span>
                  <span className="font-mono font-bold">{examsCompleted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Question Pool</span>
                  <span className="font-mono font-bold">{TOTAL_PRACTICE_BANK_COUNT} Qs</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Tip: Numeric questions accept exact expressions like{' '}
              <code className="font-mono">10/3</code>, <code className="font-mono">-1/(2*pi)</code>,{' '}
              <code className="font-mono">2*sqrt(3)/3</code>, <code className="font-mono">e^2</code>,
              or <code className="font-mono">ln(5)</code>, as well as 3-decimal answers.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS SCREEN
  if (phase === 'results') {
    const total = examQuestions.length;
    const correct = examQuestions.filter((q) => gradedResults[q.id]).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Breakdown per module
    const byMod = MODULES.map((m) => {
      const qs = examQuestions.filter((q) => q.moduleId === m.id);
      const right = qs.filter((q) => gradedResults[q.id]).length;
      return { mod: m, total: qs.length, right };
    }).filter((row) => row.total > 0);

    return (
      <div className="space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-blue-400">
                Semester 1 Exam Report • Time Used: {formatDuration(elapsedSeconds)}
              </div>
              <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 dark:text-white">
                You scored {correct} / {total} ({pct}%)
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {pct >= 85
                  ? 'Outstanding Semester 1 mastery — you are well prepared for the final!'
                  : pct >= 70
                    ? 'Solid foundation! Click any highlighted unit below to drill its practice bank.'
                    : 'Great diagnostic run! Click the lowest-scoring units below to review and practice, then take a fresh exam.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={startExam}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Shuffle className="h-4 w-4" />
                New Random Exam
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" />
                Change Length
              </button>
            </div>
          </div>

          {/* Module Breakdown */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {byMod.map(({ mod, total: mt, right }) => {
              const mp = Math.round((right / mt) * 100);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(mod.id as RouteId)}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-navy-400 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">
                      M{mod.number}: {mod.shortTitle}
                    </span>
                    <span
                      className={`font-mono font-bold ${
                        mp >= 80
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : mp >= 50
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {right}/{mt} ({mp}%)
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full ${
                        mp >= 80 ? 'bg-emerald-500' : mp >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${mp}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Full Question-by-Question Review */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Detailed Solutions &amp; Review
          </h2>
          {examQuestions.map((q, idx) => {
            const ok = gradedResults[q.id];
            const modNum = MODULES.find((m) => m.id === q.moduleId)?.number ?? 1;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 ${
                  ok
                    ? 'border-emerald-200 bg-white dark:border-emerald-900/50 dark:bg-slate-900'
                    : 'border-rose-200 bg-white dark:border-rose-900/50 dark:bg-slate-900'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                    <span>Question {idx + 1}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Module {modNum} • {q.topic}
                    </span>
                    <span className="font-mono text-[11px] font-normal text-slate-400">
                      {q.sourceRef}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {ok ? 'Correct' : 'Needs Review'}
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
        </section>
      </div>
    );
  }

  // ACTIVE EXAM SCREEN
  return (
    <div className="space-y-6">
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-base font-bold text-slate-900 dark:text-white">
            Semester 1 Exam
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {answeredCount}/{examQuestions.length} answered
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
                secondsLeft < 180
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                  : secondsLeft < 360
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                    : 'bg-navy-50 text-navy-700 dark:bg-blue-950/60 dark:text-blue-300'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(secondsLeft)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(elapsedSeconds)}
            </span>
          )}
          <button
            type="button"
            onClick={() => onOpenToolkit('calc')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Calculator className="h-3.5 w-3.5" />
            Calc
          </button>
          <button
            type="button"
            onClick={() => onOpenToolkit('scratchpad')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <PenTool className="h-3.5 w-3.5" />
            Pad
          </button>
          <button
            type="button"
            onClick={gradeExam}
            className="rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
          >
            Submit &amp; Grade Exam
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {examQuestions.map((q, idx) => {
          const modNum = MODULES.find((m) => m.id === q.moduleId)?.number ?? 1;
          const isFlagged = Boolean(flagged[q.id]);
          return (
            <div
              key={q.id}
              className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
                isFlagged
                  ? 'border-amber-400 dark:border-amber-600'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-navy-700 dark:text-blue-400">
                    Question {idx + 1} of {examQuestions.length}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    Module {modNum} • {q.topic}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-bold ${difficultyBadgeClass(q.difficulty)}`}
                  >
                    {q.difficulty}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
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

              <div className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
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

              {q.type === 'mcq' && q.choices && (
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {q.choices.map((ch, cIdx) => {
                    const picked = mcqAnswers[q.id] === cIdx;
                    return (
                      <button
                        key={cIdx}
                        type="button"
                        onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: cIdx }))}
                        className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                          picked
                            ? 'border-navy-700 bg-navy-50 text-navy-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-100'
                            : 'border-slate-200 bg-slate-50/50 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800/40'
                        }`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-bold">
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
                    placeholder={q.unitHint ?? 'Enter fraction, decimal, pi, e, sqrt(), or ln()'}
                    className="w-72 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={gradeExam}
          className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-500"
        >
          Submit &amp; Grade Exam ({answeredCount}/{examQuestions.length} answered)
        </button>
      </div>
    </div>
  );
};
