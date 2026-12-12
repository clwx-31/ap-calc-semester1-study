import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  FunctionSquare,
  Laptop,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId, StudyProgress } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import { ALL_QUIZ_QUESTIONS } from '../data/modules';
import {
  getPracticeBankForModule,
  MODULE_BANK_COUNTS,
  TOTAL_PRACTICE_BANK_COUNT,
} from '../data/practiceBank';

interface OverviewPageProps {
  modules: ModuleMeta[];
  progress: StudyProgress;
  bankResults: Record<string, ProblemStatus>;
  getMasteryPercent: (id: ModuleId) => number;
  onNavigate: (route: RouteId) => void;
  onResetProgress: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  modules,
  progress,
  bankResults,
  getMasteryPercent,
  onNavigate,
  onResetProgress,
}) => {
  const totalQuiz = ALL_QUIZ_QUESTIONS.length;
  const totalMastered = ALL_QUIZ_QUESTIONS.filter(
    (q) => progress.quizResults[q.id] === true,
  ).length;
  const overallPercent = totalQuiz > 0 ? Math.round((totalMastered / totalQuiz) * 100) : 0;
  const totalBankMastered = Object.values(bankResults).filter((s) => s === 'correct').length;
  const packetCount = progress.completedPacket.length;
  const pdfUrl = `${import.meta.env.BASE_URL}AP-Calculus-Semester-1-Review-Packet.pdf`;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-navy-700/15 bg-gradient-to-br from-navy-800 via-navy-700 to-slate-900 p-7 text-white shadow-md sm:p-9">
        <div className="relative z-10 grid gap-6 md:grid-cols-12 md:items-center">
          <div className="space-y-3 md:col-span-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              Complete Semester 1 Final Exam Prep
            </span>
            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              AP Calculus AB — Semester 1 Interactive Study Suite
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Master Limits, Derivatives, Motion, Related Rates, Curve Sketching, MVT, Optimization,
              and Riemann Sums with 60fps interactive visualizers, step-by-step Review Packet
              solutions (all 29 problems), and <strong>{TOTAL_PRACTICE_BANK_COUNT}+</strong> high-repetition
              unit practice problems aligned to Hughes-Hallett (6th Ed.).
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('computer-only')}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-xs transition hover:bg-cyan-300"
              >
                <Laptop className="h-4 w-4" />
                Computer-Only Mode (No Paper)
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('unit-5-prep')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-xs transition hover:bg-amber-300"
              >
                <Sparkles className="h-4 w-4" />
                Unit 5 Test Prep (Ch. 5 Test)
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('module-1')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 shadow-xs transition hover:bg-blue-50"
              >
                Start Module 1
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('final-exam')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Award className="h-4 w-4" />
                Take Final Exam Mode
              </button>
              <a
                href={pdfUrl}
                download="AP-Calculus-Semester-1-Review-Packet.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-blue-100 transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Packet PDF
              </a>
            </div>
          </div>

          {/* Mastery summary card */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs md:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Your Readiness
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-bold tabular-nums">{overallPercent}%</span>
              <span className="text-xs text-blue-200">quiz mastery</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/15 pt-3 text-xs">
              <div>
                <div className="text-blue-200">Review Packet</div>
                <div className="font-mono text-sm font-bold tabular-nums">{packetCount} / 29</div>
              </div>
              <div>
                <div className="text-blue-200">Practice Bank</div>
                <div className="font-mono text-sm font-bold tabular-nums">
                  {totalBankMastered}/{TOTAL_PRACTICE_BANK_COUNT}
                </div>
              </div>
              <div>
                <div className="text-blue-200">Best Final</div>
                <div className="font-mono text-sm font-bold tabular-nums">
                  {progress.bestExamScore !== null ? `${progress.bestExamScore}%` : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tools Row */}
      <section className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('review-packet')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-navy-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
        >
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              <FileText className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Review Packet Companion
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              All 29 problems from the Semester 1 Review Packet with progressive hints, KaTeX steps,
              and a completion checklist.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-navy-700 dark:text-blue-400">
            <span>{packetCount}/29 checked off</span>
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('formula-sheet')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-navy-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
        >
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-navy-700 dark:bg-blue-900/40 dark:text-blue-300">
              <FunctionSquare className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Searchable Formula Sheet
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Instant lookup for Derivative Rules, Trig &amp; Inverse Trig, MVT, Related Rates,
              Optimization, and Riemann Sums.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-navy-700 dark:text-blue-400">
            <span>25+ essential formulas</span>
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('final-exam')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-navy-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
        >
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Semester Practice Exam
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Timed 30–45 min combined exam (15–20 random problems across all 6 units) with instant
              module-by-module diagnostics.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-navy-700 dark:text-blue-400">
            <span>{progress.examsCompleted} attempt(s) logged</span>
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </button>
      </section>

      {/* 6 Learning Modules Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              6 Core Curriculum Modules
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Every module pairs clear conceptual notes with live manipulable diagrams, worked
              packet examples, and practice questions.
            </p>
          </div>
          {(totalMastered > 0 || packetCount > 0) && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all saved quiz mastery and packet checkmarks?')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {modules.map((mod) => {
            const pct = getMasteryPercent(mod.id);
            const modBank = getPracticeBankForModule(mod.id);
            const modBankMastered = modBank.filter((p) => bankResults[p.id] === 'correct').length;
            const modBankTotal = MODULE_BANK_COUNTS[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-navy-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-2.5 py-0.5 font-mono text-xs font-bold text-navy-700 dark:bg-blue-950/60 dark:text-blue-300">
                      <BookOpen className="h-3 w-3" />
                      MODULE 0{mod.number}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {mod.packetProblems}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 transition group-hover:text-navy-700 dark:text-white dark:group-hover:text-blue-400">
                    {mod.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-400">
                      {pct === 100 && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                      Quiz Mastery
                    </span>
                    <span className="font-mono font-bold tabular-nums text-navy-700 dark:text-blue-400">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-navy-700 transition-all duration-300 dark:bg-blue-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    <span>Repetition Bank ({modBankTotal} Qs)</span>
                    <span className="font-mono tabular-nums">
                      {modBankMastered}/{modBankTotal} mastered
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
