import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { SkillTag, Unit5Progress } from '../types';
import { ANCHOR_EXAMPLES } from '../data/anchorExamples';
import { UNIT5_PRACTICE_BANK } from '../data/practiceBank';
import { AnchorExampleCard } from '../components/AnchorExampleCard';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { Unit5RiemannLab } from '../interactions/Unit5RiemannLab';
import { MathBlock, MathText } from '../../components/MathText';

interface SectionCommonProps {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
}

// =========================================================================
// SECTION 2: 5.1–5.2 FOUNDATIONS
// =========================================================================
export const FoundationsSection: React.FC<SectionCommonProps> = () => {
  const jackQuestions = [
    {
      q: 'Why is the starting velocity that number?',
      a: 'Read the initial value from the **vertical axis at $t = 0$**, or plug $t = 0$ into the velocity formula (e.g., for $v(t) = 10 - 2t$, $v(0) = 10$).',
    },
    {
      q: 'Where did the coefficient of t come from?',
      a: 'For a straight-line velocity graph, the coefficient of $t$ is the **slope** $\\frac{v(t_2)-v(t_1)}{t_2-t_1}$ (which is the acceleration $a$). Use point-slope form $v(t) = v(t_1) + m(t - t_1)$.',
    },
    {
      q: 'Why is the rectangle width 1 in some examples and not others?',
      a: 'NEVER assume $\\Delta x = 1$! Always derive width from $\\Delta x = \\frac{b - a}{n}$ (equal spacing) or $\\Delta x_i = x_i - x_{i-1}$ (unequal table spacing). For $[0,4]$ with $n=4$, $\\Delta x = \\frac{4-0}{4} = 1$ only because $b-a = n$.',
    },
    {
      q: 'How many rectangles do 4 table entries make?',
      a: '**3 rectangles (subintervals)**, NOT 4! Four endpoints $x_0, x_1, x_2, x_3$ create $n = 3$ gaps $[x_0, x_1], [x_1, x_2], [x_2, x_3]$.',
    },
    {
      q: 'Does splitting a graph at a time automatically mean velocity turns negative there?',
      a: 'NO! A **partition point** chosen for approximation is NOT a zero of velocity. Only solving $v(t) = 0$ AND verifying a sign change on both sides tells you direction reversed.',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-blue-400">
          Sections 5.1 &amp; 5.2 • Prerequisite Refresher
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          What a Definite Integral Actually Means
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <MathText text="You already know how derivatives measure **instantaneous rates** ($v(t) = s'(t)$). Chapter 5 runs that bridge in reverse: given a **rate** $f(t)$ over an interval $[a, b]$, how much total quantity accumulates?" />
        </p>

        {/* Rate x Small Interval Intuition */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-navy-700 dark:text-blue-300">1. One Tiny Slice</div>
            <p className="mt-1.5 text-slate-700 dark:text-slate-200">
              <MathText text={String.raw`Over a short duration $\Delta t$, a changing rate $r(t)$ stays nearly constant, so $\text{change} \approx r(t_i^*)\cdot\Delta t$.`} />
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-navy-700 dark:text-blue-300">2. Sum the Slices (Riemann Sum)</div>
            <p className="mt-1.5 text-slate-700 dark:text-slate-200">
              <MathText text={String.raw`Add $n$ slices across $[a, b]$: $\sum_{i=1}^n f(x_i^*)\Delta x = f(x_1^*)\Delta x + \dots + f(x_n^*)\Delta x$. This is an **approximation**.`} />
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-navy-700 dark:text-blue-300">3. Take the Limit (Exact Integral)</div>
            <p className="mt-1.5 text-slate-700 dark:text-slate-200">
              <MathText text={String.raw`For continuous $f$ on $[a, b]$, letting $n \to \infty$ ($\Delta x \to 0$) defines the **exact** number $\int_a^b f(x)\,dx$.`} />
            </p>
          </div>
        </div>

        {/* Notation Anatomy */}
        <div className="mt-5 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="\Delta x = \frac{b-a}{n}, \quad x_i = a + i\Delta x, \qquad \int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i^*)\Delta x" />
          <div className="mt-3 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-200">
            <div>
              <MathText text="• **$a, b$ (limits):** input endpoints on the horizontal axis—**NOT** $y$-heights!" />
            </div>
            <div>
              <MathText text="• **$f(x)$ (integrand):** the rate or height being accumulated." />
            </div>
            <div>
              <MathText text={String.raw`• **$x$ (dummy variable):** $\int_1^4 f(x)\,dx = \int_1^4 f(t)\,dt$ (renaming never changes the value).`} />
            </div>
            <div>
              <MathText text={String.raw`• **Output type & units:** A definite integral is a **single number** (positive, negative, or $0$) with units $(\text{output units of } f)\times(\text{input units of } x)$.`} />
            </div>
          </div>
        </div>

        {/* Short Sigma Expansion */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
          <strong className="text-slate-900 dark:text-white">Quick Sigma Check:</strong>{' '}
          <MathText text={String.raw`$\sum_{i=1}^{3} f(x_i)\Delta x$ simply means $f(x_1)\Delta x + f(x_2)\Delta x + f(x_3)\Delta x$. Also note: continuous functions on finite closed $[a, b]$ are guaranteed integrable; watch out for singularities (like $1/x$ across $0$) where ordinary FTC does not apply.`} />
        </div>
      </section>

      {/* Direct Answers to Jack's Recurring Questions */}
      <section className="rounded-2xl border border-amber-200 bg-white p-6 shadow-xs dark:border-amber-900/50 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            Clearing Up Common Sticking Points
          </h3>
        </div>
        <div className="mt-3 space-y-2.5">
          {jackQuestions.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed sm:text-sm dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="font-bold text-navy-800 dark:text-blue-300">Q: {item.q}</div>
              <div className="mt-1 text-slate-700 dark:text-slate-300">
                <MathText text={item.a} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// =========================================================================
// SECTION 3: RIEMANN SUMS LAB (5.1, 5.2, 7.5)
// =========================================================================
export const RiemannLabSection: React.FC<SectionCommonProps> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const anchors = ANCHOR_EXAMPLES.filter((e) => e.section === 'riemann-lab');
  const practice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'numerical');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-blue-400">
          Sections 5.1, 5.2 &amp; 7.5 (p. 392) • Topics 1 &amp; 3
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Left, Right, Midpoint &amp; Trapezoid Sums
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <MathText text="For any partition $a = x_0 < x_1 < \cdots < x_n = b$ (even with **unequal** table widths $\Delta x_i = x_i - x_{i-1}$):" />
        </p>
        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="L = \sum_{i=1}^n f(x_{i-1})\Delta x_i, \quad R = \sum_{i=1}^n f(x_i)\Delta x_i, \quad M = \sum_{i=1}^n f\!\left(\frac{x_{i-1}+x_i}{2}\right)\Delta x_i, \quad T = \sum_{i=1}^n \frac{f(x_{i-1})+f(x_i)}{2}\Delta x_i" />
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <MathText text={String.raw`Notice **$T = \frac{L + R}{2}$** holds on EVERY partition (uniform or nonuniform!) whenever $L, R, T$ use the exact same endpoints. For uniform spacing $\Delta x$, composite Trapezoid weights interior endpoints twice: $T_n = \frac{\Delta x}{2}[f(x_0) + 2f(x_1) + \dots + 2f(x_{n-1}) + f(x_n)]$.`} />
          </p>
        </div>

        {/* Over / Under Error Direction Table */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80">
                  <th className="px-4 py-3 font-bold">Known Behavior on [a, b]</th>
                  <th className="px-4 py-3 font-bold">Guaranteed Numerical Order</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 font-semibold">Increasing</td>
                  <td className="whitespace-nowrap px-4 py-3"><MathText text={String.raw`$L_n \le \int_a^b f \le R_n$`} /></td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 font-semibold">Decreasing</td>
                  <td className="whitespace-nowrap px-4 py-3"><MathText text={String.raw`$R_n \le \int_a^b f \le L_n$`} /></td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 font-semibold">Concave Up</td>
                  <td className="whitespace-nowrap px-4 py-3"><MathText text={String.raw`$M_n \le \int_a^b f \le T_n$`} /></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Concave Down</td>
                  <td className="whitespace-nowrap px-4 py-3"><MathText text={String.raw`$T_n \le \int_a^b f \le M_n$`} /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-navy-700 dark:text-blue-300">
              What Should I Recognize on the Test?
            </div>
            <ul className="list-disc space-y-2 pl-4 text-slate-700 dark:text-slate-200">
              <li><MathText text="**Monotonicity** controls Left/Right; **concavity** controls Midpoint/Trapezoid. Increasing does NOT mean concave up!" /></li>
              <li><MathText text={String.raw`**Monotone gap:** $|R_n - L_n| = \Delta x\,|f(b) - f(a)|$. Using $L_n$ or $R_n$ has max error $\le \text{gap}$; using their average $T_n$ cuts max error in HALF ($\le \frac{1}{2}\text{gap}$).`} /></li>
              <li><MathText text={String.raw`**Time units:** Check if rate is mph while table is in minutes (convert $\Delta t$!).`} /></li>
              <li><MathText text="**Table limits:** Ignore table rows outside $[a, b]$, and check if midpoint inputs actually exist." /></li>
            </ul>
          </div>
        </div>
      </section>

      <Unit5RiemannLab />

      <div className="space-y-4">
        {anchors.map((ex) => (
          <AnchorExampleCard key={ex.id} example={ex} />
        ))}
      </div>

      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Numerical Sums Practice (8 Problems)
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

// =========================================================================
// SECTION 4: GEOMETRY & SIGNED AREA (5.2)
// =========================================================================
export const GeometryAreaSection: React.FC<SectionCommonProps> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const anchors = ANCHOR_EXAMPLES.filter((e) => e.section === 'geometry');
  const practice = UNIT5_PRACTICE_BANK.filter((p) => p.category === 'geometry');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-blue-400">
          Section 5.2 • Topic 2
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Geometry &amp; Signed Area
        </h2>
        <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <MathBlock math="\int_a^b f(x)\,dx = A_{\text{above}} - A_{\text{below}}, \qquad \text{Total Geometric Area} = \int_a^b |f(x)|\,dx = A_{\text{above}} + A_{\text{below}}" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-navy-700 dark:text-blue-300">Essential Area Magnitudes</div>
            <ul className="mt-2 space-y-2 text-slate-700 dark:text-slate-200">
              <li><MathText text={String.raw`• **Rectangle:** $b \times h$`} /></li>
              <li><MathText text={String.raw`• **Triangle:** $\frac{1}{2}bh$ (read base from $x$-coordinates, height from $y$-coordinates!)`} /></li>
              <li><MathText text={String.raw`• **Trapezoid:** $\frac{h_1 + h_2}{2}\cdot w$`} /></li>
              <li><MathText text={String.raw`• **Semicircle / Quarter Circle:** $\frac{1}{2}\pi r^2$ and $\frac{1}{4}\pi r^2$ (careful: radius $r = \text{diameter}/2$!)`} /></li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-bold text-rose-700 dark:text-rose-400">Three Classic Traps to Avoid</div>
            <ul className="mt-2 space-y-2 text-slate-700 dark:text-slate-200">
              <li><MathText text={String.raw`• **$|\int_a^b f|$ vs. $\int_a^b |f|$:** Outside $|\cdot|$ takes magnitude of net cancellation; inside $|\cdot|$ adds ALL magnitudes.`} /></li>
              <li><MathText text="• **Reversed limits ($b < a$):** Compute left-to-right FIRST, then flip the sign!" /></li>
              <li><MathText text="• **Different axis scales:** Never count raw grid squares—always read actual axis numbers!" /></li>
            </ul>
          </div>
        </div>
      </section>

      {anchors.map((ex) => (
        <AnchorExampleCard key={ex.id} example={ex} />
      ))}

      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          Geometry &amp; Signed Area Practice (6 Problems)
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
