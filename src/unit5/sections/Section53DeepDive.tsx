import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { SkillTag, Unit5Progress } from '../types';
import { ANCHOR_EXAMPLES } from '../data/anchorExamples';
import { UNIT5_PRACTICE_BANK } from '../data/practiceBank';
import { AnchorExampleCard } from '../components/AnchorExampleCard';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { AccumulationMotionLab } from '../interactions/AccumulationMotionLab';
import { MathBlock, MathText } from '../../components/MathText';

interface Section53Props {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
}

const ANTIDERIVATIVE_ROWS = [
  {
    integrand: String.raw`$x^n\;(n \neq -1)$`,
    anti: String.raw`$\frac{x^{n+1}}{n+1}$`,
    note: 'Raise the power by 1, then divide by the new power.',
  },
  {
    integrand: String.raw`$\frac{1}{x}$`,
    anti: String.raw`$\ln x$`,
    note: String.raw`Requires $x > 0$ on the entire interval.`,
  },
  {
    integrand: String.raw`$e^{kx}$`,
    anti: String.raw`$\frac{1}{k}e^{kx}$`,
    note: String.raw`Divide by inner slope $k$ (watch out: $e^0 = 1$, not $0$!).`,
  },
  {
    integrand: String.raw`$\cos x,\;\sin x$`,
    anti: String.raw`$\sin x,\;-\cos x$`,
    note: 'Always evaluate trig integrals in **radians**!',
  },
  {
    integrand: String.raw`$(ax+b)^n$`,
    anti: String.raw`$\frac{1}{a(n+1)}(ax+b)^{n+1}$`,
    note: String.raw`Chain-rule check: differentiate $F(x)$ to verify $a$ cancels.`,
  },
];

const SIGN_RULES = [
  String.raw`**Signed net rate $Q'(t)$:** Can be $+$ or $-$. Add $\int_a^b Q'(t)\,dt$ directly to $Q(a)$.`,
  String.raw`**Nonnegative removal / leak rate $R(t) \ge 0$:** Amount *removed* is $+\int_a^b R(t)\,dt$; change in amount *remaining* is $-\int_a^b R(t)\,dt$; remaining $= Q(a) - \int_a^b R(t)\,dt$.`,
  String.raw`**Inflow $I(t)$ & Outflow $O(t)$:** Net change is $\int_a^b [I(t) - O(t)]\,dt$ — NEVER replace with $|I - O|$!`,
  String.raw`**Missing initial value:** You CAN find net change and average rate, but you CANNOT find final amount $Q(b)$.`,
];

const RATE_DICTIONARY: { left: string; right: string }[] = [
  { left: 'Velocity (m/s) over time (s)', right: 'Displacement (m)' },
  { left: String.raw`Acceleration ($\text{m/s}^2$) over time (s)`, right: 'Change in velocity (m/s)' },
  { left: 'Flow rate (gal/min) over time (min)', right: 'Change in volume (gal)' },
  { left: 'Marginal cost ($/unit) over units', right: 'Additional cost ($)' },
  { left: 'Concentration gradient ((mg/L)/m) over depth (m)', right: 'Change in concentration (mg/L)' },
  { left: 'Force (N) along displacement (m)', right: String.raw`Work ($\text{N}\cdot\text{m} = \text{J}$)` },
];

export const Section53DeepDive: React.FC<Section53Props> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const anchors = ANCHOR_EXAMPLES.filter((e) => e.section === 'ftc-53');
  const practice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'ftc-motion');

  return (
    <div className="space-y-7">
      {/* Header & Core Conceptual Narrative */}
      <section className="rounded-2xl border border-navy-200 bg-white p-6 shadow-xs dark:border-blue-900/50 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-navy-700 px-3 py-0.5 text-white dark:bg-blue-600">
            PRIORITY DEEP DIVE • SECTION 5.3
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            Topics 1, 6 &amp; 7
          </span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          5.3 Deep Dive: The Fundamental Theorem &amp; Accumulation
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          <MathText
            text={String.raw`**The Big Question:** If you know how fast a quantity is changing at every instant (its derivative $F'(x)$), how much did the original quantity $F(x)$ change from $x = a$ to $x = b$? Accumulating every tiny change $F'(x)\,dx$ adds up to the exact net change $F(b) - F(a)$!`}
          />
        </p>

        {/* Two Forms of FTC */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
            <div className="text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
              Net-Change Form (Physical Meaning)
            </div>
            <MathBlock math="\int_a^b F'(x)\,dx = F(b) - F(a)" />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <MathText
                text={String.raw`Integrating a **rate** $F'$ gives the **net change** in the underlying quantity $F$.`}
              />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              Computational Form (Antiderivative)
            </div>
            <MathBlock math="F' = f \implies \int_a^b f(x)\,dx = F(b) - F(a)" />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <MathText
                text={String.raw`To integrate $f$, find a function $F$ whose derivative is $f$ (**check by differentiating!**), then subtract $F(b) - F(a)$.`}
              />
            </p>
          </div>
        </div>

        {/* F vs f Warning */}
        <div className="mt-4 flex gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-sm leading-relaxed text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/35 dark:text-rose-100">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <div>
            <MathText
              text={String.raw`**#1 FTC Trap — Using $f(b) - f(a)$ Instead of $F(b) - F(a)$:** If the question asks for $\int_1^3 (3x^2 - 2)\,dx$, plugging $3$ and $1$ into $f(x) = 3x^2 - 2$ gives $25 - 1 = 24$ (WRONG — that equals $\int_1^3 f'(x)\,dx$ and has the wrong units!). You MUST step UP to an antiderivative $F(x) = x^3 - 2x$ so $F(3) - F(1) = 21 - (-1) = 22$.`}
            />
          </div>
        </div>

        {/* Antiderivative Quick Recognition Table */}
        <div className="mt-6">
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            Essential Antiderivatives to Recognize (Always Check by Differentiating!)
          </h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100">
                  <th className="whitespace-nowrap px-4 py-3 font-semibold">
                    <MathText text="Integrand $f(x)$" />
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 font-semibold">
                    <MathText text="Antiderivative $F(x)$" />
                  </th>
                  <th className="px-4 py-3 font-semibold">Domain / Check Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {ANTIDERIVATIVE_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className="bg-white transition-colors hover:bg-slate-50/70 dark:bg-slate-900 dark:hover:bg-slate-800/40"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-900 dark:text-slate-100">
                      <MathText text={row.integrand} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-900 dark:text-blue-200">
                      <MathText text={row.anti} />
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      <MathText text={row.note} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Initial Value & Sign Conventions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Initial Values, Signed Rates vs. Removal Rates &amp; Contexts
        </h3>
        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="Q(b) = Q(a) + \int_a^b Q'(t)\,dt, \qquad V(b) = V(a) + \int_a^b [I(t) - O(t)]\,dt" />
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-sm font-bold text-navy-700 dark:text-blue-300">
              Sign Rules That Save Points on Every Word Problem
            </div>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {SIGN_RULES.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-600 dark:bg-blue-400" />
                  <span>
                    <MathText text={rule} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-sm font-bold text-navy-700 dark:text-blue-300">
              Rate → Accumulation Dictionary (Not Always Time!)
            </div>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {RATE_DICTIONARY.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>
                    <MathText text={item.left} />{' '}
                    <span className="mx-1 font-semibold text-navy-700 dark:text-blue-300">→</span>{' '}
                    <span className="whitespace-nowrap font-semibold text-slate-900 dark:text-white">
                      <MathText text={item.right} />
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Motion Decision Process */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Motion: The 6-Step Direction-Reversal Decision Process
        </h3>
        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="\text{Displacement} = \int_a^b v(t)\,dt, \qquad \text{Distance} = \int_a^b |v(t)|\,dt, \qquad v_{\text{avg}} = \frac{1}{b-a}\int_a^b v(t)\,dt, \qquad \text{Avg Speed} = \frac{1}{b-a}\int_a^b |v(t)|\,dt" />
        </div>
        <ol className="mt-4 grid gap-3 text-sm sm:grid-cols-2 md:grid-cols-3">
          {[
            String.raw`**1.** Identify the exact interval $[a, b]$ being studied.`,
            String.raw`**2.** Solve $v(t) = 0$ algebraically (e.g., $8 - 2t = 0 \implies t = 4$; never guess!).`,
            String.raw`**3.** Keep only roots strictly inside $(a, b)$.`,
            String.raw`**4.** Check signs of $v(t)$ on both sides! A root like $(t-2)^2$ touches $0$ WITHOUT reversing.`,
            '**5.** Split at true sign changes: add positive magnitudes for distance, subtract for displacement.',
            String.raw`**6.** To find max position, compare $s(a)$, $s(b)$, and every sign-change time—not just every zero.`,
          ].map((step, i) => (
            <li
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200"
            >
              <MathText text={step} />
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-sm leading-relaxed text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100">
          <CheckCircle2 className="mr-1.5 inline h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <MathText
            text={String.raw`**Three Readings of One Velocity Graph $v(t)$:** Height/sign of $v$ = direction; Slope of $v$ = acceleration $a(t)$; Signed area under $v$ = change in position $s(b)-s(a)$!`}
          />
        </div>
      </section>

      {/* Interactive Motion Lab */}
      <AccumulationMotionLab />

      {/* 5.3 Anchor Examples (4, 5, 6, 11) */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Section 5.3 Worked Anchor Examples
        </h3>
        {anchors.map((ex) => (
          <AnchorExampleCard key={ex.id} example={ex} />
        ))}
      </div>

      {/* 5.3 Practice Problems (12 problems) */}
      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Section 5.3 Practice Bank (12 Targeted Problems)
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
