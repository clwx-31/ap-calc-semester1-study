import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { SkillTag, Unit5Progress } from '../types';
import { ANCHOR_EXAMPLES } from '../data/anchorExamples';
import { UNIT5_PRACTICE_BANK } from '../data/practiceBank';
import { AnchorExampleCard } from '../components/AnchorExampleCard';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { PropertiesSymmetryLab } from '../interactions/PropertiesSymmetryLab';
import { AverageHeightLab } from '../interactions/AverageHeightLab';
import { AreaBetweenCurvesLab } from '../interactions/AreaBetweenCurvesLab';
import { MathBlock, MathText } from '../../components/MathText';

interface Section54Props {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
}

/**
 * Interactive Graph-Matching Mini-Exercise distinguishing quantities on a graph of f
 * vs. on a graph of an antiderivative F (where F' = f).
 */
const GraphMatchFvsF: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const items = [
    {
      id: 'gm1',
      graphLabel: 'Graph of $f(x)$',
      question: 'Signed area between $f(x)$ and the $x$-axis on $[a, b]$ represents:',
      correct: 'int-f',
      options: [
        { id: 'diff-f', label: '$f(b) - f(a)$' },
        { id: 'sec-f', label: 'Secant slope of $f$' },
        { id: 'int-f', label: '$\\int_a^b f(x)\\,dx$' },
      ],
      note: 'On the graph of $f$, signed area is $\\int_a^b f(x)\\,dx$. Vertical rise $f(b)-f(a)$ equals $\\int_a^b f\'(x)\\,dx$, and secant slope is AROC of $f$!',
    },
    {
      id: 'gm2',
      graphLabel: 'Graph of Antiderivative $F(x)$ ($F\' = f$)',
      question: 'Vertical difference $F(b) - F(a)$ on the graph of $F$ equals:',
      correct: 'int-f',
      options: [
        { id: 'tan-F', label: '$f(a)$ (tangent slope at $a$)' },
        { id: 'int-f', label: '$\\int_a^b f(x)\\,dx$' },
        { id: 'avg-f', label: '$f_{\\text{avg}}$ on $[a, b]$' },
      ],
      note: 'By FTC, $F(b) - F(a) = \\int_a^b F\'(x)\\,dx = \\int_a^b f(x)\\,dx$!',
    },
    {
      id: 'gm3',
      graphLabel: 'Graph of Antiderivative $F(x)$ ($F\' = f$)',
      question: 'Secant slope $\\frac{F(b) - F(a)}{b - a}$ on the graph of $F$ equals:',
      correct: 'avg-f',
      options: [
        { id: 'tan-F', label: '$f(a)$' },
        { id: 'int-f', label: '$\\int_a^b f(x)\\,dx$' },
        { id: 'avg-f', label: '$f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$' },
      ],
      note: 'Because $F(b)-F(a) = \\int_a^b f$, dividing by $b-a$ makes the secant slope of $F$ equal the **average value of $f$**!',
    },
    {
      id: 'gm4',
      graphLabel: 'Graph of Antiderivative $F(x)$ ($F\' = f$)',
      question: 'Tangent slope of $F$ at $x = a$ equals:',
      correct: 'fa',
      options: [
        { id: 'fa', label: '$F\'(a) = f(a)$' },
        { id: 'int-f', label: '$\\int_0^a f(x)\\,dx$' },
        { id: 'avg-f', label: '$f_{\\text{avg}}$' },
      ],
      note: 'The derivative of $F$ at $a$ is $F\'(a) = f(a)$ (the value of $f$, NOT the integral!). Always check which function is on the vertical axis!',
    },
  ];

  return (
    <div className="rounded-2xl border border-navy-200 bg-white p-5 shadow-xs dark:border-blue-900/50 dark:bg-slate-900">
      <div className="text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
        Quick Graph-Matching Check • Always Check Which Function Is Graphed!
      </div>
      <h4 className="mt-1 font-serif text-lg font-bold text-slate-900 dark:text-white">
        <MathText text="Reading a Graph of $f$ vs. Reading a Graph of Antiderivative $F$ ($F' = f$)" />
      </h4>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((it) => {
          const picked = answers[it.id];
          const ok = picked === it.correct;
          return (
            <div
              key={it.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40"
            >
              <span className="inline-block rounded bg-navy-100 px-2 py-0.5 font-semibold text-navy-800 dark:bg-blue-950/60 dark:text-blue-300">
                <MathText text={it.graphLabel} />
              </span>
              <div className="mt-2 font-semibold text-slate-800 dark:text-slate-200">
                <MathText text={it.question} />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {it.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [it.id]: o.id }))}
                    className={`rounded-lg border px-2.5 py-1.5 font-medium transition ${
                      picked === o.id
                        ? o.id === it.correct
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <MathText text={o.label} />
                  </button>
                ))}
              </div>
              {picked && (
                <div className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                  )}
                  <MathText text={it.note} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Section54DeepDive: React.FC<Section54Props> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const anchors = ANCHOR_EXAMPLES.filter((e) => e.section === 'properties-54');
  const propPractice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'properties-area');
  const avgPractice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'average-value');

  return (
    <div className="space-y-7">
      {/* Part 1: Integral Properties, Symmetry, Comparison & Translation */}
      <section className="rounded-2xl border border-navy-200 bg-white p-6 shadow-xs dark:border-blue-900/50 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-navy-700 px-3 py-0.5 text-white dark:bg-blue-600">
            PRIORITY DEEP DIVE • SECTION 5.4
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            Topics 4, 5 &amp; 6
          </span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          5.4 Deep Dive: Integral Rules, Symmetry, Area Between Curves &amp; Average Value
        </h2>

        {/* Seven Core Rules */}
        <div className="mt-4 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <div className="mb-1 text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
            The 7 Algebraic Rules of Definite Integrals
          </div>
          <MathBlock math="\int_a^a f = 0, \qquad \int_b^a f = -\int_a^b f, \qquad \int_a^b f = \int_a^c f + \int_c^b f \;\text{(even if } c \notin [a,b]\text{!)}" />
          <MathBlock math="\int_a^b [f \pm g] = \int_a^b f \pm \int_a^b g, \qquad \int_a^b kf = k\int_a^b f, \qquad \int_a^b k\,dx = k(b-a)" />
        </div>

        {/* Symmetry, Translation & Comparison */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-800/40">
            <div className="font-bold text-navy-700 dark:text-blue-300">
              <MathText text="Even & Odd Symmetry ($A > 0$)" />
            </div>
            <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <li><MathText text={String.raw`• **Even ($f(-x)=f(x)$):** $\int_{-A}^A f = 2\int_0^A f$`} /></li>
              <li><MathText text={String.raw`• **Odd ($f(-x)=-f(x)$):** $\int_{-A}^A f = 0$ (signed net cancels; total area $\int_{-A}^A |f|$ is still positive!)`} /></li>
              <li><MathText text={String.raw`• **Asymmetric interval:** Split $[-2, 5] = [-2, 2] \cup [2, 5]$ to isolate the symmetric core.`} /></li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-sm font-bold text-navy-700 dark:text-blue-300">
              <MathText text="Comparison & Bounding ($a < b$)" />
            </div>
            <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <li><MathText text={String.raw`• $m \le f(x) \le M \implies m(b-a) \le \int_a^b f \le M(b-a)$`} /></li>
              <li><MathText text={String.raw`• $f(x) \le g(x)$ everywhere on $[a,b] \implies \int_a^b f \le \int_a^b g$`} /></li>
              <li><MathText text={String.raw`• **Caution:** On $(0, 1)$, squaring makes numbers SMALLER ($x^2 < x < \sqrt{x}$); multiplying by a negative constant reverses inequalities!`} /></li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-sm font-bold text-navy-700 dark:text-blue-300">Horizontal Shift vs. Scaling Input</div>
            <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <li><MathText text={String.raw`• **Shifted limits match:** $\int_{a-c}^{b-c} f(x+c)\,dx = \int_a^b f(u)\,du$`} /></li>
              <li><MathText text="• Same region slid horizontally by $c$." /></li>
              <li><MathText text={String.raw`• **Caution:** $k\,f(x)$ scales output by $k$, whereas $f(kx)$ stretches input horizontally—NOT the same!`} /></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interaction 4: Properties & Legal Move or Trap */}
      <PropertiesSymmetryLab />

      {/* Area Between Curves Teaching + Interaction 6 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Area Between Curves (Assigned in 5.4 Exercises)
        </h3>
        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="A = \int_a^b [\text{Top}(x) - \text{Bottom}(x)]\,dx \qquad (\text{split wherever } f(x) = g(x) \text{ crosses!})" />
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <MathText text={String.raw`**Why it works even below the $x$-axis:** The vertical slice height is $y_{\text{top}} - y_{\text{bottom}}$, which measures relative distance between the curves regardless of whether both $y$-values are negative!`} />
          </p>
        </div>
      </section>

      <AreaBetweenCurvesLab />

      {/* Average Value Deep Dive */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Average Value of a Function — Derivation, Weighted Averages &amp; 3-Way Comparison
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          <MathText text={String.raw`An integral $\int_a^b f(x)\,dx$ adds up infinitely many tiny slices $f(x)\,dx$ across total width $(b - a)$. Dividing that total signed accumulation by the width $(b - a)$ produces the **constant height** $f_{\text{avg}}$ that would accumulate the exact same signed area:`} />
        </p>

        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="f_{\text{avg}} = \frac{1}{b-a}\int_a^b f(x)\,dx \quad \Longleftrightarrow \quad \int_a^b f(x)\,dx = f_{\text{avg}}\cdot (b-a)" />
          <MathBlock math="\text{Unequal Adjacent Intervals } [a,c]\text{ (avg }A\text{) and } [c,b]\text{ (avg }B\text{):} \quad f_{\text{avg},[a,b]} = \frac{(c-a)A + (b-c)B}{b-a}" />
        </div>

        {/* 3-Way Comparison Table */}
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs dark:border-blue-900/50 dark:bg-blue-950/30">
            <div className="font-bold text-navy-800 dark:text-blue-300">1. Average Value of f</div>
            <MathBlock math="\frac{1}{b-a}\int_a^b f(x)\,dx" />
            <p className="text-slate-700 dark:text-slate-300">
              <MathText text="Same units as $f$. Averages all heights of $f$ across $[a, b]$." />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">2. Average Rate of Change of f</div>
            <MathBlock math="\frac{f(b) - f(a)}{b - a}" />
            <p className="text-slate-700 dark:text-slate-300">
              <MathText text="Units of $f$ per unit $x$. Secant slope connecting endpoints of $f$." />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">3. Average Value of f′</div>
            <MathBlock math="\frac{1}{b-a}\int_a^b f'(x)\,dx = \frac{f(b)-f(a)}{b-a}" />
            <p className="text-slate-700 dark:text-slate-300">
              <strong>Agrees with #2 by the FTC!</strong> (#1 answers a completely different question.)
            </p>
          </div>
        </div>
      </section>

      {/* Interaction 5: Average-Height Rectangle + f vs F Graph Matching */}
      <AverageHeightLab />
      <GraphMatchFvsF />

      {/* 5.4 Anchor Examples (7, 8, 9, 10) */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Section 5.4 Worked Anchor Examples
        </h3>
        {anchors.map((ex) => (
          <AnchorExampleCard key={ex.id} example={ex} />
        ))}
      </div>

      {/* 5.4 Practice Problems (10 Properties/Area + 6 Average Value = 16 problems) */}
      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Section 5.4 Practice Bank — Properties, Symmetry &amp; Area Between Curves (10 Problems)
        </h3>
        {propPractice.map((p) => (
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

      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Section 5.4 Practice Bank — Average Value (6 Problems)
        </h3>
        {avgPractice.map((p) => (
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
