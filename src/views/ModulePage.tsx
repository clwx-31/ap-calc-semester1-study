import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  Dumbbell,
  Laptop,
  Lightbulb,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import type { UnitTestAttempt, UnitTestModuleStats } from '../hooks/useUnitTestProgress';
import { MODULE_BANK_COUNTS } from '../data/practiceBank';
import { MathBlock, MathText } from '../components/MathText';
import { StepReveal } from '../components/StepReveal';
import { QuizEngine } from '../components/QuizEngine';
import { ElectronicUnitSection } from '../components/ElectronicUnitSection';
import { PracticeBankSection } from '../components/PracticeBankSection';
import { UnitPracticeTestSection } from '../components/UnitPracticeTestSection';
import { SecantTangentDiagram } from '../diagrams/SecantTangentDiagram';
import { PiecewiseContinuityDiagram } from '../diagrams/PiecewiseContinuityDiagram';
import { FunctionDerivativeDiagram } from '../diagrams/FunctionDerivativeDiagram';
import { ParticleMotionDiagram } from '../diagrams/ParticleMotionDiagram';
import { RelatedRatesDiagram } from '../diagrams/RelatedRatesDiagram';
import { TripleLinkedDiagram } from '../diagrams/TripleLinkedDiagram';
import { MvtExplorerDiagram } from '../diagrams/MvtExplorerDiagram';
import { OptimizationDiagram } from '../diagrams/OptimizationDiagram';
import { RiemannSumDiagram } from '../diagrams/RiemannSumDiagram';

interface ModulePageProps {
  module: ModuleMeta;
  allModules: ModuleMeta[];
  savedResults: Record<string, boolean>;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
  electronicCompletedIds: string[];
  onCompleteElectronicDrill: (id: string) => void;
  bankResults: Record<string, ProblemStatus>;
  bankStreak: number;
  bankBestStreak: number;
  onRecordBankAnswer: (problemId: string, correct: boolean) => void;
  onResetModuleBank: (problemIds: string[]) => void;
  unitTestStats: UnitTestModuleStats;
  onRecordUnitTest: (moduleId: ModuleId, attempt: Omit<UnitTestAttempt, 'timestamp'>) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
  onNavigate: (route: RouteId) => void;
}

const renderDiagramsForModule = (id: ModuleId) => {
  switch (id) {
    case 'module-1':
      return (
        <div className="space-y-6">
          <SecantTangentDiagram />
          <PiecewiseContinuityDiagram />
        </div>
      );
    case 'module-2':
      return <FunctionDerivativeDiagram />;
    case 'module-3':
      return (
        <div className="space-y-6">
          <ParticleMotionDiagram />
          <RelatedRatesDiagram />
        </div>
      );
    case 'module-4':
      return (
        <div className="space-y-6">
          <TripleLinkedDiagram />
          <MvtExplorerDiagram />
        </div>
      );
    case 'module-5':
      return <OptimizationDiagram />;
    case 'module-6':
      return <RiemannSumDiagram />;
  }
};

export const ModulePage: React.FC<ModulePageProps> = ({
  module,
  allModules,
  savedResults,
  onRecordAnswer,
  electronicCompletedIds,
  onCompleteElectronicDrill,
  bankResults,
  bankStreak,
  bankBestStreak,
  onRecordBankAnswer,
  onResetModuleBank,
  unitTestStats,
  onRecordUnitTest,
  onOpenToolkit,
  onNavigate,
}) => {
  const idx = allModules.findIndex((m) => m.id === module.id);
  const prevMod = idx > 0 ? allModules[idx - 1] : null;
  const nextMod = idx < allModules.length - 1 ? allModules[idx + 1] : null;
  const bankTotal = MODULE_BANK_COUNTS[module.id];

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-navy-700 px-3 py-0.5 font-mono text-white dark:bg-blue-600">
            MODULE 0{module.number}
          </span>
          <span className="rounded-full bg-amber-100 px-3 py-0.5 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            {module.packetProblems}
          </span>
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {module.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {module.subtitle}
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById(`unit-test-${module.id}`)
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            <ClipboardCheck className="h-4 w-4" />
            Jump to Unit {module.number} Timed Test (6–10 Qs • 15–20 min)
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById(`practice-bank-${module.id}`)
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-900 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
          >
            <Dumbbell className="h-4 w-4" />
            Jump to Unit {module.number} Practice Bank ({bankTotal} Repetition Problems)
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById(`electronic-${module.id}`)
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-50 px-3.5 py-2 text-xs font-bold text-cyan-900 transition hover:bg-cyan-100 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200"
          >
            <Laptop className="h-4 w-4" />
            Jump to Unit {module.number} Computer-Only Section (No Paper Needed)
          </button>
        </div>
      </header>

      {/* Concept Reference Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-navy-700 dark:text-blue-400" />
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Core Concepts &amp; Intuition
          </h2>
        </div>

        <div className="grid gap-4">
          {module.concepts.map((c, cIdx) => (
            <article
              key={cIdx}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-serif text-lg font-bold text-navy-800 dark:text-blue-300">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <MathText text={c.summary} />
              </p>

              {c.keyFormulas && c.keyFormulas.length > 0 && (
                <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-2 dark:border-blue-900/50 dark:bg-blue-950/30">
                  {c.keyFormulas.map((f, fIdx) => (
                    <MathBlock key={fIdx} math={f} />
                  ))}
                </div>
              )}

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {c.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-600 dark:bg-blue-400" />
                    <span>
                      <MathText text={b} />
                    </span>
                  </li>
                ))}
              </ul>

              {c.apTip && (
                <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-100">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                      AP Exam Tip:{' '}
                    </span>
                    <MathText text={c.apTip} />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Diagrams */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Interactive Visual Lab
        </h2>
        {renderDiagramsForModule(module.id)}
      </section>

      {/* Worked Step-by-Step Examples */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Worked Step-by-Step Examples
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Try each problem on scratch paper first, then reveal one step at a time.
          </p>
        </div>
        <div className="space-y-4">
          {module.examples.map((ex) => (
            <StepReveal
              key={ex.id}
              title={ex.title}
              packetRef={ex.packetRef}
              prompt={ex.prompt}
              hint={ex.hint}
              steps={ex.steps}
              finalAnswer={ex.finalAnswer}
            />
          ))}
        </div>
      </section>

      {/* Per-Unit Computer-Only / Electronic Section */}
      <ElectronicUnitSection
        moduleId={module.id}
        unitLabel={`Unit ${module.number}: ${module.shortTitle}`}
        completedIds={electronicCompletedIds}
        onCompleteDrill={onCompleteElectronicDrill}
        onOpenToolkit={onOpenToolkit}
      />

      {/* Per-Unit Timed Random Practice Test (6–10 Qs, 15–20 min) */}
      <UnitPracticeTestSection
        moduleId={module.id}
        moduleNumber={module.number}
        unitShortTitle={module.shortTitle}
        stats={unitTestStats}
        onRecordResult={onRecordUnitTest}
        onRecordBankAnswer={onRecordBankAnswer}
        onOpenToolkit={onOpenToolkit}
      />

      {/* Per-Unit Massive High-Repetition Practice Bank (150+ Problems) */}
      <PracticeBankSection
        moduleId={module.id}
        moduleNumber={module.number}
        unitShortTitle={module.shortTitle}
        results={bankResults}
        streak={bankStreak}
        bestStreak={bankBestStreak}
        onRecordAnswer={onRecordBankAnswer}
        onResetModule={onResetModuleBank}
        onOpenToolkit={onOpenToolkit}
      />

      {/* Practice Quiz */}
      <QuizEngine
        title={`Module ${module.number} Self-Check Quiz`}
        questions={module.quiz}
        savedResults={savedResults}
        onRecordAnswer={onRecordAnswer}
      />

      {/* Footer Prev / Next Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
        {prevMod ? (
          <button
            type="button"
            onClick={() => onNavigate(prevMod.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-navy-400 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Module {prevMod.number}: {prevMod.shortTitle}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </button>
        )}

        {nextMod ? (
          <button
            type="button"
            onClick={() => onNavigate(nextMod.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Module {nextMod.number}: {nextMod.shortTitle}
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('final-exam')}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Proceed to Final Exam Mode
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </nav>
    </div>
  );
};
