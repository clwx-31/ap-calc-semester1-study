import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import type { SkillTag, Unit5Progress, Unit5SectionId } from '../types';
import { SCHEDULE_ROWS, TEACHER_TOPICS } from '../data/anchorExamples';
import { DIAGNOSTIC_PROBLEM_IDS, UNIT5_PRACTICE_BANK, getProblemById } from '../data/practiceBank';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { MathText } from '../../components/MathText';

interface StartDiagnosticSectionProps {
  progress: Unit5Progress;
  onSelectSection: (sec: Unit5SectionId) => void;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
  onDiagnosticAnswer: (id: string, correct: boolean) => void;
  onResetUnit5: () => void;
}

const FOCUS_53_54_TOPICS: {
  id: string;
  title: string;
  keyFormula: string;
  target: Unit5SectionId;
  problemIds: string[];
}[] = [
  {
    id: 'ftc-init',
    title: '1. FTC (F vs. f) & Initial Value',
    keyFormula: '$Q(b) = Q(a) + \\int_a^b Q\'(t)\\,dt$',
    target: 'ftc-53',
    problemIds: ['u5-ftc-1', 'u5-ftc-2', 'u5-ftc-3', 'u5-ftc-4', 'u5-ftc-5', 'u5-ftc-6', 'u5-ftc-7', 'u5-ftc-8', 'u5-ftc-9'],
  },
  {
    id: 'motion',
    title: '2. Motion: Distance & Zero-Crossings',
    keyFormula: '$\\int |v(t)|\\,dt$ (solve $v(t)=0$ & check sign!)',
    target: 'ftc-53',
    problemIds: ['u5-ftc-10', 'u5-ftc-11', 'u5-ftc-12'],
  },
  {
    id: 'rules-sym',
    title: '3. Integral Rules, Traps & Symmetry',
    keyFormula: '$\\int_{-A}^A \\text{odd} = 0$, $\\int_a^b k = k(b-a)$',
    target: 'properties-54',
    problemIds: ['u5-prop-1', 'u5-prop-2', 'u5-prop-3', 'u5-prop-4', 'u5-prop-5', 'u5-prop-6', 'u5-prop-7', 'u5-prop-8'],
  },
  {
    id: 'area-curves',
    title: '4. Area Between Curves & Switches',
    keyFormula: '$\\int_a^b (\\text{Top} - \\text{Bottom})\\,dx$',
    target: 'properties-54',
    problemIds: ['u5-prop-9', 'u5-prop-10', 'u5-set-7'],
  },
  {
    id: 'avg-val',
    title: '5. Avg Value vs. AROC & Weighted Avg',
    keyFormula: '$\\frac{1}{b-a}\\int_a^b f(x)\\,dx \\neq \\frac{f(b)-f(a)}{b-a}$',
    target: 'properties-54',
    problemIds: ['u5-avg-1', 'u5-avg-2', 'u5-avg-3', 'u5-avg-4', 'u5-avg-5', 'u5-avg-6'],
  },
  {
    id: 'setup-words',
    title: '6. Integral Setups & Word Meanings',
    keyFormula: 'Bounds + integrand + units sentence',
    target: 'setup-interpret',
    problemIds: ['u5-set-1', 'u5-set-2', 'u5-set-3', 'u5-set-4', 'u5-set-5', 'u5-set-6', 'u5-set-8'],
  },
];

const STUDY_PATHS = [
  {
    id: '45',
    minutes: '45 min',
    label: 'Limited Time',
    steps: [
      { label: '5 min: Skim 7-Topic Checklist & Common Traps', target: 'review-sheet' as Unit5SectionId },
      { label: '15 min: 5.3 Deep Dive (FTC, Initial Value & Motion)', target: 'ftc-53' as Unit5SectionId },
      { label: '15 min: 5.4 Deep Dive (Rules, Area & Average Value)', target: 'properties-54' as Unit5SectionId },
      { label: '10 min: Build-the-Integral + Quick Mixed Drills', target: 'setup-interpret' as Unit5SectionId },
    ],
  },
  {
    id: '90',
    minutes: '90 min',
    label: 'Focused Prep',
    steps: [
      { label: '8 min: 10-Question Quick Diagnostic', target: 'start' as Unit5SectionId },
      { label: '10 min: Riemann Lab (Nonuniform Table & Error Direction)', target: 'riemann-lab' as Unit5SectionId },
      { label: '28 min: 5.3 Deep Dive + Motion Lab', target: 'ftc-53' as Unit5SectionId },
      { label: '28 min: 5.4 Deep Dive + Properties/Avg/Area Labs', target: 'properties-54' as Unit5SectionId },
      { label: '16 min: Setup/Interpret + Retry Mistakes', target: 'mistakes' as Unit5SectionId },
    ],
  },
  {
    id: '120',
    minutes: '120 min',
    label: 'Full Default Plan',
    steps: [
      { label: '8 min: 10-Question Diagnostic', target: 'start' as Unit5SectionId },
      { label: '12 min: Targeted 5.1–5.2 Foundations & Geometry Repair', target: 'foundations' as Unit5SectionId },
      { label: '35 min: 5.3 Deep Dive (FTC, Signs, Motion & Units)', target: 'ftc-53' as Unit5SectionId },
      { label: '35 min: 5.4 Deep Dive (Rules, Symmetry, Area & Average Value)', target: 'properties-54' as Unit5SectionId },
      { label: '25 min: Mixed Practice & Original Mock Test', target: 'practice-mock' as Unit5SectionId },
      { label: '5 min: Retry My Mistakes & Print Final Review Sheet', target: 'review-sheet' as Unit5SectionId },
    ],
  },
];

export const StartDiagnosticSection: React.FC<StartDiagnosticSectionProps> = ({
  progress,
  onSelectSection,
  onAttempt,
  onHintUsed,
  onStudied,
  onDiagnosticAnswer,
  onResetUnit5,
}) => {
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [selectedPath, setSelectedPath] = useState('120');

  const diagnosticProblems = DIAGNOSTIC_PROBLEM_IDS.map((id) => getProblemById(id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  const diagDone = Object.keys(progress.diagnosticResults).length;
  const diagCorrect = Object.values(progress.diagnosticResults).filter(Boolean).length;
  const pdfUrl = `${import.meta.env.BASE_URL}Chapter_5_Full_Questions_and_Solutions.pdf`;

  const topicStats = TEACHER_TOPICS.map((topic) => {
    const matching = UNIT5_PRACTICE_BANK.filter((p) => p.topics.includes(topic.id));
    const independent = matching.filter((p) => progress.independentCorrect.includes(p.id)).length;
    const studied = matching.filter(
      (p) => progress.studiedIds.includes(p.id) && !progress.independentCorrect.includes(p.id),
    ).length;
    return { topic, total: matching.length, independent, studied };
  });

  const activePath = STUDY_PATHS.find((p) => p.id === selectedPath) ?? STUDY_PATHS[2];

  return (
    <div className="space-y-6">
      {/* Compact Action Strip (No decorative hero blocking learning) */}
      <section className="rounded-2xl border border-navy-200 bg-white p-5 shadow-xs dark:border-blue-900/50 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-navy-700 px-2.5 py-0.5 text-white dark:bg-blue-600">
                CHAPTER 5 TEST • WED DEC 9
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                Hughes-Hallett 6th Ed: Sec 5.1–5.4 + 7.5
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Focused on <strong>Definite Integrals</strong> (accumulation, numerical sums, geometry,
              FTC, integral rules, area between curves, average value, and contextual interpretations)—with
              extra guided depth on <strong>5.3 and 5.4</strong>. Jump to any section in any order.
            </p>
          </div>

          <a
            href={pdfUrl}
            download="Chapter_5_Full_Questions_and_Solutions.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-navy-400 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            Homework Packet PDF
          </a>
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSelectSection('sat-pdf-review')}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-xs transition hover:bg-amber-400"
          >
            <Sparkles className="h-4 w-4" />
            PDF Review — SAT Mode (24 Mon/Tue Qs)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('ftc-53')}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Sparkles className="h-4 w-4" />
            Start with 5.3–5.4 Deep Dive
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowDiagnostic((s) => !s)}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <Target className="h-4 w-4" />
            {showDiagnostic ? 'Hide 10-Question Diagnostic' : 'Quick Diagnostic (10 Qs)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPath('45');
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
          >
            <Clock className="h-4 w-4" />
            I Have Limited Time (45 min)
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('practice-mock')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <FileCheck2 className="h-4 w-4" />
            Mock Test (12 + 3 FRQ)
          </button>
        </div>

        {/* Honest Progress Summary Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
          <div className="flex flex-wrap gap-4 text-slate-600 dark:text-slate-400">
            <span>
              Sections visited:{' '}
              <strong className="font-mono text-slate-900 dark:text-white">
                {progress.visitedSections.length}/10
              </strong>
            </span>
            <span>
              Independent mastery:{' '}
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                {progress.independentCorrect.length}/{UNIT5_PRACTICE_BANK.length}
              </strong>
            </span>
            <span>
              Studied (revealed):{' '}
              <strong className="font-mono text-blue-600 dark:text-blue-400">
                {progress.studiedIds.length}
              </strong>
            </span>
            <span>
              Open mistakes:{' '}
              <strong className="font-mono text-rose-600 dark:text-rose-400">
                {Object.values(progress.mistakes).filter((m) => !m.resolved).length}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset ONLY your Unit 5 Test Prep saved progress? (Other tabs are unaffected.)')) {
                onResetUnit5();
              }
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Unit 5 Only
          </button>
        </div>
      </section>

      {/* Expandable 10-Question Quick Diagnostic */}
      {showDiagnostic && (
        <section className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/30 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/15">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                10-Question Chapter 5 Diagnostic
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Covers all 7 test topics with extra emphasis on 5.3–5.4. Missed items automatically log
                to <strong>My Mistakes</strong> with specific skill tags.
              </p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400">
              {diagCorrect}/{diagDone} correct ({diagDone}/10 attempted)
            </span>
          </div>

          <div className="space-y-4">
            {diagnosticProblems.map((prob) => (
              <Unit5ProblemCard
                key={prob.id}
                problem={prob}
                isIndependentMastered={progress.independentCorrect.includes(prob.id)}
                isStudied={progress.studiedIds.includes(prob.id)}
                onAttempt={(ok, rev, tag) => {
                  onAttempt(prob.id, ok, rev, tag);
                  onDiagnosticAnswer(prob.id, ok);
                }}
                onHintUsed={() => onHintUsed(prob.id)}
                onStudied={() => onStudied(prob.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* All 6 High-Priority 5.3–5.4 Focus Areas Spotlight */}
      <section className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs dark:border-amber-900/50 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              All 6 High-Priority 5.3–5.4 Focus Areas
            </div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Direct Jump &amp; Mastery Tracker for Every 5.3–5.4 Skill
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click any card to jump straight to its lesson, lab &amp; drills
          </span>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_53_54_TOPICS.map((ft) => {
            const done = ft.problemIds.filter((id) =>
              progress.independentCorrect.includes(id),
            ).length;
            const total = ft.problemIds.length;
            const pct = Math.round((done / total) * 100);
            return (
              <button
                key={ft.id}
                type="button"
                onClick={() => onSelectSection(ft.target)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-navy-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-500/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 group-hover:text-navy-700 dark:text-white dark:group-hover:text-blue-300">
                      {ft.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5" />
                  </div>
                  <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <MathText text={ft.keyFormula} />
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">Indep. mastery</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {done}/{total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column Grid: 7-Topic Checklist + Study Paths */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* 7-Topic Checklist */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            Teacher’s 7 Assessed Chapter 5 Test Topics
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Green counts show <strong>independent</strong> correct answers (without revealing the solution first).
          </p>
          <div className="mt-3 space-y-2.5">
            {topicStats.map(({ topic, total, independent, studied }) => (
              <div
                key={topic.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                      independent >= 2
                        ? 'bg-emerald-600 text-white'
                        : 'bg-navy-700 text-white dark:bg-blue-600'
                    }`}
                  >
                    {independent >= 2 ? <CheckCircle2 className="h-3.5 w-3.5" /> : topic.id}
                  </span>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      <MathText text={topic.fullText} />
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Primary section: {topic.primarySection}
                    </div>
                  </div>
                </div>
                <div className="shrink-0 text-right font-mono text-[11px]">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400">
                    {independent}/{total} indep.
                  </div>
                  {studied > 0 && (
                    <div className="text-blue-600 dark:text-blue-400">+{studied} studied</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Suggested 45 / 90 / 120-min Study Paths */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Suggested Study Paths
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Flexible pacing guides (no forced timers). Roughly two-thirds focuses on 5.3–5.4.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {STUDY_PATHS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSelectedPath(sp.id)}
                  className={`rounded-xl border px-2.5 py-2 text-center transition ${
                    selectedPath === sp.id
                      ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <div className="font-mono text-xs font-bold">{sp.minutes}</div>
                  <div className="text-[10px] opacity-85">{sp.label}</div>
                </button>
              ))}
            </div>

            <ol className="mt-4 space-y-2">
              {activePath.steps.map((st, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(st.target)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 transition hover:border-navy-400 hover:text-navy-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200"
                  >
                    <span>{st.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-[11px] text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
            Note: Practice items are labeled <strong>Original practice</strong> or{' '}
            <strong>Adapted practice</strong> honestly—aligned to your Hughes-Hallett 6th Ed.
            homework schedule (including Sec. 7.5 p. 392 numerical methods).
          </div>
        </section>
      </div>

      {/* Teacher's Assigned Exercise Scope Reference */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
          Class Lesson Schedule &amp; Homework Scope (Hughes-Hallett 6th Ed.)
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                <th className="px-3 py-2 font-semibold">Date</th>
                <th className="px-3 py-2 font-semibold">Lesson</th>
                <th className="px-3 py-2 font-semibold">Assigned Exercises</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_ROWS.map((r, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-none dark:border-slate-800">
                  <td className="px-3 py-2 whitespace-nowrap font-mono text-slate-500 dark:text-slate-400">
                    {r.date}
                  </td>
                  <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">{r.lesson}</td>
                  <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-400">{r.exercises}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
