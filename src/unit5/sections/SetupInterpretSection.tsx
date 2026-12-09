import React from 'react';
import type { SkillTag, Unit5Progress } from '../types';
import { UNIT5_PRACTICE_BANK } from '../data/practiceBank';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { BuildIntegralLab } from '../interactions/BuildIntegralLab';
import { MathText } from '../../components/MathText';

interface SetupInterpretProps {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
}

export const SetupInterpretSection: React.FC<SetupInterpretProps> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const practice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'setup-interpret');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-blue-400">
          Dedicated Focus • Teacher Topics 6 &amp; 7
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Setting Up &amp; Interpreting Definite Integrals
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {/* 8-Step Setup Recipe */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-800/40">
            <div className="font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
              Topic 6: 8-Step Integral Setup Procedure
            </div>
            <ol className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <li>1. Identify the exact target quantity (change, final amount, distance, average, area).</li>
              <li>2. Identify the given rate, derivative, density, or curve.</li>
              <li>3. Confirm the independent variable (time, depth, distance, units).</li>
              <li><MathText text={String.raw`4. Convert mismatched units and calendar years (e.g., 2020 → $t = 0$).`} /></li>
              <li><MathText text="5. Choose lower and upper bounds $[a, b]$." /></li>
              <li><MathText text={String.raw`6. Pick integrand: $f$, $|f|$, $I - O$, or $\text{Top} - \text{Bottom}$.`} /></li>
              <li><MathText text={String.raw`7. Add initial value $Q(a)$ (for final amount) OR multiply by $\frac{1}{b-a}$ (for average).`} /></li>
              <li>8. Check output units and sign!</li>
            </ol>
          </div>

          {/* Topic 7 Sentence Frame */}
          <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs leading-relaxed dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div>
              <div className="font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                Topic 7: Exact Sentence Frame for “Explain in Words”
              </div>
              <blockquote className="mt-2 rounded-lg border-l-4 border-emerald-600 bg-white/80 p-3 font-medium text-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
                “The integral represents the <strong>[net change / total accumulation]</strong> in{' '}
                <strong>[specific quantity]</strong> from <strong>[starting input with units]</strong>{' '}
                to <strong>[ending input with units]</strong>, measured in{' '}
                <strong>[result units]</strong>.”
              </blockquote>
            </div>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
              <MathText text={String.raw`**Never write only “area under the curve”!** Watch for: rate at one instant vs. accumulation over an interval, net change vs. final amount, amount removed vs. remaining, and whether $\frac{1}{b-a}$ turns the units back into an average rate.`} />
            </p>
          </div>
        </div>
      </section>

      <BuildIntegralLab />

      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Setup &amp; Interpretation Practice (8 Problems)
        </h3>
        {practice.map((p) => (
          <Unit5ProblemCard
            key={p.id}
            problem={p}
            isIndependentMastered={progress.independentCorrect.includes(p.id)}
            isStudied={progress.studiedIds.includes(p.id)}
            onAttempt={(ok, rev, tag) => onAttempt(p.id, ok, rev, tag)}
            onHintUsed={() => onHintUsed(p.id)}
            onStudied={() => onStudied(p.id)}
          />
        ))}
      </section>
    </div>
  );
};
