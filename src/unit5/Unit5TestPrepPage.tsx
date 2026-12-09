import React from 'react';
import type { Unit5SectionId } from './types';
import { useUnit5Progress } from './useUnit5Progress';
import { StartDiagnosticSection } from './sections/StartDiagnosticSection';
import {
  FoundationsSection,
  GeometryAreaSection,
  RiemannLabSection,
} from './sections/FoundationsGeometrySections';
import { Section53DeepDive } from './sections/Section53DeepDive';
import { Section54DeepDive } from './sections/Section54DeepDive';
import { SetupInterpretSection } from './sections/SetupInterpretSection';
import { PracticeMockSection } from './sections/PracticeMockSection';
import { FinalReviewSheetSection, MistakesSection } from './sections/MistakesAndReviewSections';
import { SatPdfReviewSection } from './sections/SatPdfReviewSection';

const SECTIONS: {
  id: Unit5SectionId;
  shortLabel: string;
  priority?: boolean;
}[] = [
  { id: 'start', shortLabel: '1. Start / Diagnostic' },
  { id: 'sat-pdf-review', shortLabel: '★ PDF Review (SAT Mode)', priority: true },
  { id: 'foundations', shortLabel: '2. 5.1–5.2 Foundations' },
  { id: 'riemann-lab', shortLabel: '3. Riemann Sums Lab' },
  { id: 'geometry', shortLabel: '4. Geometry & Signed Area' },
  { id: 'ftc-53', shortLabel: '5. 5.3 Deep Dive (FTC)', priority: true },
  { id: 'properties-54', shortLabel: '6. 5.4 Deep Dive (Rules & Avg)', priority: true },
  { id: 'setup-interpret', shortLabel: '7. Set Up & Interpret' },
  { id: 'practice-mock', shortLabel: '8. Practice / Mock Test' },
  { id: 'mistakes', shortLabel: '9. My Mistakes' },
  { id: 'review-sheet', shortLabel: '10. Final Review Sheet' },
];

export const Unit5TestPrepPage: React.FC = () => {
  const {
    progress,
    visitSection,
    recordHintUsed,
    recordStudied,
    recordAttempt,
    recordDiagnosticAnswer,
    recordMockScore,
    resetUnit5Progress,
  } = useUnit5Progress();

  const activeSection = progress.lastSection;
  const openMistakesCount = Object.values(progress.mistakes).filter((m) => !m.resolved).length;

  const selectSection = (sec: Unit5SectionId) => {
    visitSection(sec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <header className="space-y-1 border-b border-slate-200 pb-4 print:hidden dark:border-slate-800">
        <div className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-blue-400">
          Unit 5 Test Prep
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Chapter 5: Definite Integrals
        </h1>
      </header>

      {/* Persistent Internal 10-Section Sub-Navigation */}
      <nav
        aria-label="Chapter 5 sections"
        className="sticky top-14 z-20 -mx-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-xs backdrop-blur-md print:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        <div className="flex flex-wrap gap-1.5">
          {SECTIONS.map((sec) => {
            const active = activeSection === sec.id;
            const visited = progress.visitedSections.includes(sec.id);
            const showMistakeBadge = sec.id === 'mistakes' && openMistakesCount > 0;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => selectSection(sec.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                    : sec.priority
                      ? 'border border-amber-300/80 bg-amber-50/70 text-amber-950 hover:border-amber-400 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200'
                      : 'border border-transparent bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span>{sec.shortLabel}</span>
                {visited && !active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title="Visited" />
                )}
                {showMistakeBadge && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold ${
                      active ? 'bg-white/25 text-white' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {openMistakesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Section Content */}
      {activeSection === 'start' && (
        <StartDiagnosticSection
          progress={progress}
          onSelectSection={selectSection}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
          onDiagnosticAnswer={recordDiagnosticAnswer}
          onResetUnit5={resetUnit5Progress}
        />
      )}

      {activeSection === 'sat-pdf-review' && <SatPdfReviewSection />}

      {activeSection === 'foundations' && (
        <FoundationsSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'riemann-lab' && (
        <RiemannLabSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'geometry' && (
        <GeometryAreaSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'ftc-53' && (
        <Section53DeepDive
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'properties-54' && (
        <Section54DeepDive
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'setup-interpret' && (
        <SetupInterpretSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'practice-mock' && (
        <PracticeMockSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
          onRecordMockScore={recordMockScore}
        />
      )}

      {activeSection === 'mistakes' && (
        <MistakesSection
          progress={progress}
          onAttempt={recordAttempt}
          onHintUsed={recordHintUsed}
          onStudied={recordStudied}
        />
      )}

      {activeSection === 'review-sheet' && <FinalReviewSheetSection progress={progress} />}
    </div>
  );
};
