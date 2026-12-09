import React from 'react';
import { AlertTriangle, CheckCircle2, Printer, RefreshCw } from 'lucide-react';
import type { SkillTag, Unit5Progress } from '../types';
import { TEACHER_TOPICS } from '../data/anchorExamples';
import { UNIT5_PRACTICE_BANK, getProblemById } from '../data/practiceBank';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { MathBlock, MathText } from '../../components/MathText';

interface MistakesProps {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
}

// =========================================================================
// SECTION 9: MY MISTAKES (with Paired Transfer Problems!)
// =========================================================================
export const MistakesSection: React.FC<MistakesProps> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const allMistakes = Object.values(progress.mistakes);
  const openMistakes = allMistakes.filter((m) => !m.resolved);
  const skillEntries = Object.entries(progress.skillMissCounts).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
          <RefreshCw className="h-4 w-4" />
          Targeted Mistake Repair
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          My Mistakes &amp; Paired Transfer Drills
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Every wrong attempt logs a specific conceptual skill tag. Retry both the missed problem
          AND its paired transfer problem to confirm the fix really stuck.
        </p>

        {skillEntries.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {skillEntries.map(([tag, count]) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-200"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {tag}: <span className="font-mono">{count}</span>
              </span>
            ))}
          </div>
        )}
      </section>

      {openMistakes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
          <h3 className="mt-2 font-serif text-lg font-bold text-slate-900 dark:text-white">
            No Open Mistakes Logged Yet
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try the 10-question diagnostic or 5.3–5.4 practice banks. Any missed problem will appear
            here automatically alongside a closely related transfer problem.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {openMistakes.map((rec) => {
            const orig = getProblemById(rec.problemId);
            if (!orig) return null;
            const transfer = orig.transferProblemId ? getProblemById(orig.transferProblemId) : undefined;
            return (
              <div
                key={rec.problemId}
                className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50/25 p-4 dark:border-rose-900/40 dark:bg-rose-950/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-rose-700 dark:text-rose-300">
                    Missed Skill: {rec.skillTag} ({rec.attempts} miss{rec.attempts > 1 ? 'es' : ''})
                  </span>
                </div>
                <Unit5ProblemCard
                  problem={orig}
                  isIndependentMastered={progress.independentCorrect.includes(orig.id)}
                  isStudied={progress.studiedIds.includes(orig.id)}
                  onAttempt={(ok, rev, tag) => onAttempt(orig.id, ok, rev, tag)}
                  onHintUsed={() => onHintUsed(orig.id)}
                  onStudied={() => onStudied(orig.id)}
                />
                {transfer && (
                  <div className="pl-3 border-l-2 border-navy-400">
                    <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
                      Closely Related Transfer Problem (Confirm Mastery!)
                    </div>
                    <Unit5ProblemCard
                      problem={transfer}
                      isIndependentMastered={progress.independentCorrect.includes(transfer.id)}
                      isStudied={progress.studiedIds.includes(transfer.id)}
                      onAttempt={(ok, rev, tag) => onAttempt(transfer.id, ok, rev, tag)}
                      onHintUsed={() => onHintUsed(transfer.id)}
                      onStudied={() => onStudied(transfer.id)}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// SECTION 10: FINAL PRINTABLE REVIEW SHEET
// =========================================================================
export const FinalReviewSheetSection: React.FC<{ progress: Unit5Progress }> = ({ progress }) => {
  const decisionRows = [
    { asking: '“Estimate total gallons / distance from a table”', use: '$L, R, M,$ or $T$ sum — compute each $\\Delta t_i$ individually if uneven!' },
    { asking: '“Exact net change from rate $Q\'(t)$”', use: '$\\int_a^b Q\'(t)\\,dt = Q(b) - Q(a)$ (no initial value)' },
    { asking: '“Final amount at $t = b$”', use: '$Q(b) = Q(a) + \\int_a^b Q\'(t)\\,dt$ (or $Q(a) - \\int_a^b R(t)\\,dt$ for removal rate $R \\ge 0$)' },
    { asking: '“Displacement vs. Total Distance”', use: 'Disp $= \\int_a^b v(t)\\,dt$; Distance $= \\int_a^b |v(t)|\\,dt$ (split at sign changes of $v$!)' },
    { asking: '“Area between $f(x)$ and $g(x)$”', use: '$\\int_a^b (\\text{Top} - \\text{Bottom})\\,dx$ (split wherever curves cross!)' },
    { asking: '“Average value of $f$ on $[a,b]$”', use: '$\\frac{1}{b-a}\\int_a^b f(x)\\,dx$ (same units as $f$; NOT $\\frac{f(b)-f(a)}{b-a}$!)' },
    { asking: '“Average rate of change of $f$” (or avg value of $f\'$)', use: '$\\frac{f(b)-f(a)}{b-a} = \\frac{1}{b-a}\\int_a^b f\'(x)\\,dx$' },
    { asking: '“Explain $\\int_a^b r(t)\\,dt$ in words”', use: '“Total/net change in [quantity] from [a] to [b], in [output × input units].”' },
  ];

  const topicReadiness = TEACHER_TOPICS.map((t) => {
    const matching = UNIT5_PRACTICE_BANK.filter((p) => p.topics.includes(t.id));
    const indep = matching.filter((p) => progress.independentCorrect.includes(p.id)).length;
    const studied = matching.filter((p) => progress.studiedIds.includes(p.id)).length;
    return { t, total: matching.length, indep, studied };
  });

  return (
    <div className="unit5-printable space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs print:border-none print:p-0 print:shadow-none dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-blue-400">
            Chapter 5: Definite Integrals • Print-Ready Reference
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Final Night-Before Review Sheet
          </h2>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-600 print:hidden dark:bg-blue-600"
        >
          <Printer className="h-4 w-4" />
          Print Review Sheet
        </button>
      </div>

      {/* Decision Aid */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-lg font-bold text-navy-800 dark:text-blue-300">
          “What Is the Question Asking?” Quick Decision Aid
        </h3>
        <div className="mt-2.5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                <th className="px-3 py-2 font-bold">If the Problem Asks For…</th>
                <th className="px-3 py-2 font-bold">Write / Use This Expression</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {decisionRows.map((row, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                    <MathText text={row.asking} />
                  </td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                    <MathText text={row.use} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Core Formulas Compact Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-serif text-base font-bold text-navy-800 dark:text-blue-300">
            1. Numerical Methods &amp; Over/Under Rules
          </h3>
          <MathBlock math="L=\sum f(x_{i-1})\Delta x_i, \; R=\sum f(x_i)\Delta x_i, \; T=\sum \frac{f(x_{i-1})+f(x_i)}{2}\Delta x_i = \frac{L+R}{2}" />
          <ul className="space-y-2 text-slate-700 dark:text-slate-200">
            <li><MathText text={String.raw`• **Increasing:** $L \le \int f \le R$ | **Decreasing:** $R \le \int f \le L$`} /></li>
            <li><MathText text={String.raw`• **Concave Up:** $M \le \int f \le T$ | **Concave Down:** $T \le \int f \le M$`} /></li>
            <li><MathText text={String.raw`• **Monotone Gap:** $|R_n - L_n| = \Delta x\,|f(b)-f(a)|$. Midpoint requires actual midpoint inputs!`} /></li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-serif text-base font-bold text-navy-800 dark:text-blue-300">
            2. Geometry, Signed Area &amp; FTC
          </h3>
          <MathBlock math="\int_a^b f = A_{\text{above}} - A_{\text{below}}, \quad \int_a^b |f| = A_{\text{above}} + A_{\text{below}}, \quad Q(b)=Q(a)+\int_a^b Q'" />
          <ul className="space-y-2 text-slate-700 dark:text-slate-200">
            <li><MathText text={String.raw`• Triangle $\frac{1}{2}bh$, Trapezoid $\frac{h_1+h_2}{2}w$, Semicircle $\frac{1}{2}\pi r^2$, Quarter circle $\frac{1}{4}\pi r^2$.`} /></li>
            <li><MathText text={String.raw`• **FTC:** $F'=f \implies \int_a^b f = F(b)-F(a)$ (NEVER $f(b)-f(a)$!).`} /></li>
            <li><MathText text="• **Motion:** Solve $v(t)=0$ & check sign change before splitting for distance." /></li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-serif text-base font-bold text-navy-800 dark:text-blue-300">
            3. Integral Rules, Symmetry &amp; Average Value
          </h3>
          <MathBlock math="\int_b^a f = -\int_a^b f, \quad \int_a^b k\,dx = k(b-a), \quad \int_{a-c}^{b-c} f(x+c)\,dx = \int_a^b f(u)\,du" />
          <ul className="space-y-2 text-slate-700 dark:text-slate-200">
            <li><MathText text={String.raw`• **Even:** $\int_{-A}^A f = 2\int_0^A f$ | **Odd:** $\int_{-A}^A f = 0$ (symmetric limits only!).`} /></li>
            <li><MathText text={String.raw`• **Weighted Avg:** $f_{\text{avg},[a,b]} = \frac{(c-a)A + (b-c)B}{b-a}$.`} /></li>
            <li><MathText text={String.raw`• **Illegal traps:** $\int fg \neq (\int f)(\int g)$, $\int f^2 \neq (\int f)^2$, $\int \sqrt{f} \neq \sqrt{\int f}$.`} /></li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-serif text-base font-bold text-rose-700 dark:text-rose-400">
            4. Units Checklist &amp; Top Sign/Width Traps
          </h3>
          <ul className="mt-2 space-y-2 text-slate-700 dark:text-slate-200">
            <li><MathText text={String.raw`• **Integral units:** (integrand units) $\times$ (input units). **Average value units:** same as integrand!`} /></li>
            <li><MathText text={String.raw`• **Uneven tables:** Multiply each slice by its OWN width $\Delta x_i$.`} /></li>
            <li><MathText text="• **Time units:** Match mph with hours, not minutes." /></li>
            <li><MathText text={String.raw`• **Removal rate $R \ge 0$:** Remaining $= Q(0) - \int R$.`} /></li>
            <li><MathText text="• **Context frame:** “Net change / total [quantity] from [a] to [b], in [units].”" /></li>
          </ul>
        </section>
      </div>

      {/* Honest 7-Topic Readiness Check (Non-printed or cleanly shown) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
          Honest 7-Topic Readiness Check
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Demonstrated understanding requires <strong>independent</strong> correct answers (without revealing solutions first).
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {topicReadiness.map(({ t, total, indep, studied }) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
            >
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Topic {t.id}: {t.shortTitle}
              </span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {indep}/{total} indep.{studied > 0 ? ` (+${studied} studied)` : ''}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
