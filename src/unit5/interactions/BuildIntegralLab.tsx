import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathBlock, MathText } from '../../components/MathText';

interface BuildScenario {
  id: string;
  category: string;
  prompt: string;
  prefixOptions: { id: string; latex: string; label: string }[];
  boundOptions: { id: string; lower: string; upper: string; label: string }[];
  integrandOptions: { id: string; latex: string; label: string }[];
  correct: { prefix: string; bounds: string; integrand: string };
  prefixErrors: Record<string, string>;
  boundErrors: Record<string, string>;
  integrandErrors: Record<string, string>;
  successSentence: string;
}

const SCENARIOS: BuildScenario[] = [
  {
    id: 'change',
    category: '1. Net Change',
    prompt:
      'A tank’s volume changes at signed net rate $Q\'(t)$ liters/min (initial volume $Q(0)=20\\text{ L}$). Build the integral for the **net change in volume** from $t = 2$ to $t = 6\\text{ min}$.',
    prefixOptions: [
      { id: 'none', latex: '', label: 'None (just the integral)' },
      { id: 'init', latex: '20 + ', label: '20 + (add initial value)' },
      { id: 'avg', latex: '\\frac{1}{4}', label: '1/4 (divide by length)' },
    ],
    boundOptions: [
      { id: '2-6', lower: '2', upper: '6', label: 'a = 2, b = 6' },
      { id: '0-6', lower: '0', upper: '6', label: 'a = 0, b = 6' },
      { id: '6-2', lower: '6', upper: '2', label: 'a = 6, b = 2' },
    ],
    integrandOptions: [
      { id: 'qprime', latex: "Q'(t)\\,dt", label: "Q'(t) dt" },
      { id: 'absq', latex: "|Q'(t)|\\,dt", label: "|Q'(t)| dt" },
      { id: 'q', latex: 'Q(t)\\,dt', label: 'Q(t) dt' },
    ],
    correct: { prefix: 'none', bounds: '2-6', integrand: 'qprime' },
    prefixErrors: {
      init: 'Adding $20$ gives a final amount (from $t=0$), NOT the net change between $t=2$ and $t=6$!',
      avg: 'Dividing by $4$ gives the **average flow rate** (L/min), not the net change in liters.',
    },
    boundErrors: {
      '0-6': 'The question asks specifically for the change from $t=2$ to $t=6$, not starting at $t=0$.',
      '6-2': 'Reversed limits negate the net change! Put the earlier time at the bottom.',
    },
    integrandErrors: {
      absq: 'Integrating $|Q\'(t)|$ computes total activity (in + out), losing the sign of net change.',
      q: 'Integrating $Q(t)$ (liters) over minutes gives liter-minutes—wrong units! Integrate the rate $Q\'(t)$.',
    },
    successSentence:
      'Exact! $\\int_2^6 Q\'(t)\\,dt$ gives the net change in liters from $t=2$ to $t=6$ minutes.',
  },
  {
    id: 'final-amt',
    category: '2. Final Amount',
    prompt:
      'A reservoir starts with $500\\text{ gal}$ at $t=0$. Water enters at nonnegative rate $I(t)$ and drains at nonnegative rate $O(t)$ (gal/hr). Build the expression for the **amount in the reservoir at $t = 8\\text{ hr}$**.',
    prefixOptions: [
      { id: 'init', latex: '500 + ', label: '500 + (initial volume)' },
      { id: 'none', latex: '', label: 'None' },
      { id: 'avg', latex: '\\frac{1}{8}', label: '1/8 (average factor)' },
    ],
    boundOptions: [
      { id: '0-8', lower: '0', upper: '8', label: 'a = 0, b = 8' },
      { id: '8-0', lower: '8', upper: '0', label: 'a = 8, b = 0' },
    ],
    integrandOptions: [
      { id: 'in-out', latex: '[I(t) - O(t)]\\,dt', label: '[I(t) − O(t)] dt' },
      { id: 'abs-io', latex: '|I(t) - O(t)|\\,dt', label: '|I(t) − O(t)| dt' },
      { id: 'in-only', latex: 'I(t)\\,dt', label: 'I(t) dt' },
    ],
    correct: { prefix: 'init', bounds: '0-8', integrand: 'in-out' },
    prefixErrors: {
      none: 'Missing the initial value! Without $+500$, the integral alone gives only the net change.',
      avg: 'Dividing by $8$ gives average net flow rate (gal/hr), not final volume (gal).',
    },
    boundErrors: {
      '8-0': 'Reversing limits from $8$ to $0$ flips the sign of net flow.',
    },
    integrandErrors: {
      'abs-io': 'Do NOT take $|I - O|$—when outflow exceeds inflow, the net rate must stay negative!',
      'in-only': 'Integrating only $I(t)$ ignores all water draining out via $O(t)$.',
    },
    successSentence:
      'Spot on! $V(8) = 500 + \\int_0^8 [I(t) - O(t)]\\,dt$ combines initial amount with signed net accumulation.',
  },
  {
    id: 'distance',
    category: '3. Total Distance',
    prompt:
      'A particle moves with velocity $v(t)$ m/s (which changes sign) and starts at $s(0) = -3\\text{ m}$. Build the integral for **total distance traveled** on $[0, 7]$.',
    prefixOptions: [
      { id: 'none', latex: '', label: 'None' },
      { id: 'init', latex: '-3 + ', label: '−3 + (initial position)' },
      { id: 'avg', latex: '\\frac{1}{7}', label: '1/7 (divide by 7)' },
    ],
    boundOptions: [
      { id: '0-7', lower: '0', upper: '7', label: 'a = 0, b = 7' },
      { id: '0-5', lower: '0', upper: '5', label: 'a = 0, b = 5' },
    ],
    integrandOptions: [
      { id: 'absv', latex: '|v(t)|\\,dt', label: '|v(t)| dt (speed)' },
      { id: 'v', latex: 'v(t)\\,dt', label: 'v(t) dt (velocity)' },
      { id: 'a', latex: 'a(t)\\,dt', label: 'a(t) dt (acceleration)' },
    ],
    correct: { prefix: 'none', bounds: '0-7', integrand: 'absv' },
    prefixErrors: {
      init: 'Distance traveled does NOT depend on starting position $s(0)=-3$!',
      avg: 'Dividing by $7$ gives **average speed** (m/s), not total distance (m).',
    },
    boundErrors: {
      '0-5': 'Don’t stop at $t=5$—the question asks for the full interval $[0, 7]$.',
    },
    integrandErrors: {
      v: 'Integrating $v(t)$ without absolute value gives signed **displacement**, where backward motion cancels forward motion!',
      a: 'Integrating acceleration gives change in velocity (m/s), not distance (m).',
    },
    successSentence:
      'Yes! $\\int_0^7 |v(t)|\\,dt$ integrates speed so forward and backward legs both add positively.',
  },
  {
    id: 'removed',
    category: '4. Amount Remaining After Removal',
    prompt:
      'A bin starts with $100\\text{ kg}$ of sand. Sand is removed at a **nonnegative** removal rate $R(t)$ kg/hr (no sand added). Build the expression for the **amount remaining** at $t = 5\\text{ hr}$.',
    prefixOptions: [
      { id: '100-minus', latex: '100 - ', label: '100 − (subtract removed)' },
      { id: '100-plus', latex: '100 + ', label: '100 + (add integral)' },
      { id: 'none', latex: '', label: 'None (just integral)' },
    ],
    boundOptions: [
      { id: '0-5', lower: '0', upper: '5', label: 'a = 0, b = 5' },
      { id: '5-0', lower: '5', upper: '0', label: 'a = 5, b = 0' },
    ],
    integrandOptions: [
      { id: 'R', latex: 'R(t)\\,dt', label: 'R(t) dt' },
      { id: 'Rprime', latex: "R'(t)\\,dt", label: "R'(t) dt" },
    ],
    correct: { prefix: '100-minus', bounds: '0-5', integrand: 'R' },
    prefixErrors: {
      '100-plus': 'Since $R(t) \\ge 0$ is a **removal** rate, adding $\\int R$ would increase the pile instead of decreasing it!',
      none: '$\\int_0^5 R(t)\\,dt$ alone is the positive **amount removed**, not the amount *remaining*.',
    },
    boundErrors: {
      '5-0': 'Keep bounds $0$ to $5$ and put the minus sign clearly in front of the integral.',
    },
    integrandErrors: {
      Rprime: '$R\'(t)$ is the rate of change of the removal rate ($\\text{kg/hr}^2$), not the removal rate itself!',
    },
    successSentence:
      'Correct! $100 - \\int_0^5 R(t)\\,dt$ subtracts total kg removed from the starting $100\\text{ kg}$.',
  },
  {
    id: 'average',
    category: '5. Average Value',
    prompt:
      'Temperature $T(t)$ (in $^\\circ\\text{C}$) varies continuously from $t = 2$ to $t = 10$ hours. Build the expression for the **average temperature** on $[2, 10]$.',
    prefixOptions: [
      { id: 'div8', latex: '\\frac{1}{10 - 2}', label: '1 / (10 − 2)' },
      { id: 'div10', latex: '\\frac{1}{10}', label: '1 / 10' },
      { id: 'none', latex: '', label: 'None' },
    ],
    boundOptions: [
      { id: '2-10', lower: '2', upper: '10', label: 'a = 2, b = 10' },
      { id: '0-10', lower: '0', upper: '10', label: 'a = 0, b = 10' },
    ],
    integrandOptions: [
      { id: 'T', latex: 'T(t)\\,dt', label: 'T(t) dt' },
      { id: 'Tprime', latex: "T'(t)\\,dt", label: "T'(t) dt" },
    ],
    correct: { prefix: 'div8', bounds: '2-10', integrand: 'T' },
    prefixErrors: {
      div10: 'Divide by $b - a = 10 - 2 = 8$, NOT automatically by $b = 10$!',
      none: 'Without $\\frac{1}{b-a}$, you have degree-hours instead of average temperature ($^\\circ\\text{C}$).',
    },
    boundErrors: {
      '0-10': 'The requested interval is $[2, 10]$, not $[0, 10]$.',
    },
    integrandErrors: {
      Tprime: '$\\frac{1}{8}\\int_2^{10} T\'(t)\\,dt$ is the **average rate of change** ($^\\circ\\text{C/hr}$), NOT the average temperature ($^\\circ\\text{C}$)!',
    },
    successSentence:
      'Exact! $\\frac{1}{10-2}\\int_2^{10} T(t)\\,dt$ gives the average temperature in $^\\circ\\text{C}$.',
  },
  {
    id: 'area-curves',
    category: '6. Area Between Curves',
    prompt:
      'On $[-1, 2]$, the line $y = x + 2$ lies above the parabola $y = x^2$. Build the definite integral for the **enclosed area**.',
    prefixOptions: [
      { id: 'none', latex: '', label: 'None' },
      { id: 'avg', latex: '\\frac{1}{3}', label: '1 / 3 (divide by length)' },
    ],
    boundOptions: [
      { id: '-1-2', lower: '-1', upper: '2', label: 'a = −1, b = 2' },
      { id: '0-2', lower: '0', upper: '2', label: 'a = 0, b = 2' },
    ],
    integrandOptions: [
      { id: 'top-bot', latex: '[(x + 2) - x^2]\\,dx', label: '[(x + 2) − x²] dx' },
      { id: 'bot-top', latex: '[x^2 - (x + 2)]\\,dx', label: '[x² − (x + 2)] dx' },
      { id: 'sum', latex: '[(x + 2) + x^2]\\,dx', label: '[(x + 2) + x²] dx' },
    ],
    correct: { prefix: 'none', bounds: '-1-2', integrand: 'top-bot' },
    prefixErrors: {
      avg: 'Dividing by $3$ gives the average vertical gap, not the enclosed area.',
    },
    boundErrors: {
      '0-2': 'Check the intersections of $x+2 = x^2$: they are $x = -1$ and $x = 2$, not $0$ and $2$!',
    },
    integrandErrors: {
      'bot-top': 'Subtracting Bottom minus Top produces a negative number instead of positive area!',
      sum: 'Adding the functions does not measure vertical height between them—subtract Top minus Bottom.',
    },
    successSentence:
      'Clean! $\\int_{-1}^2 [(x+2) - x^2]\\,dx = \\frac{9}{2}$ square units.',
  },
];

export const BuildIntegralLab: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const sc = SCENARIOS[scenarioIdx];

  const [prefix, setPrefix] = useState(sc.prefixOptions[0].id);
  const [bounds, setBounds] = useState(sc.boundOptions[0].id);
  const [integrand, setIntegrand] = useState(sc.integrandOptions[0].id);
  const [checked, setChecked] = useState(false);

  const loadScenario = (idx: number) => {
    const next = SCENARIOS[idx];
    setScenarioIdx(idx);
    setPrefix(next.prefixOptions[0].id);
    setBounds(next.boundOptions[0].id);
    setIntegrand(next.integrandOptions[0].id);
    setChecked(false);
  };

  const pObj = sc.prefixOptions.find((o) => o.id === prefix) ?? sc.prefixOptions[0];
  const bObj = sc.boundOptions.find((o) => o.id === bounds) ?? sc.boundOptions[0];
  const iObj = sc.integrandOptions.find((o) => o.id === integrand) ?? sc.integrandOptions[0];

  const previewLatex = `${pObj.latex}\\int_{${bObj.lower}}^{${bObj.upper}} ${iObj.latex}`;

  const errors: string[] = [];
  if (prefix !== sc.correct.prefix && sc.prefixErrors[prefix]) errors.push(sc.prefixErrors[prefix]);
  if (bounds !== sc.correct.bounds && sc.boundErrors[bounds]) errors.push(sc.boundErrors[bounds]);
  if (integrand !== sc.correct.integrand && sc.integrandErrors[integrand]) {
    errors.push(sc.integrandErrors[integrand]);
  }
  const allCorrect = errors.length === 0;

  return (
    <InteractiveCard
      badge="Interaction 3 • Topics 6 & 7"
      title="Build the Definite Integral"
      subtitle="Assemble the exact prefix, limits, and integrand for each context—and get piece-by-piece feedback explaining what any mistaken choice computes instead."
      onReset={() => loadScenario(scenarioIdx)}
    >
      {/* Scenario Selector */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {SCENARIOS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => loadScenario(idx)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              idx === scenarioIdx
                ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {s.category}
          </button>
        ))}
      </div>

      {/* Prompt */}
      <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200">
        <MathText text={sc.prompt} />
      </div>

      {/* Live Assembled Formula Preview */}
      <div className="mb-5 rounded-xl border-2 border-navy-200 bg-white px-4 py-3 text-center dark:border-blue-900/60 dark:bg-slate-950/60">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Your Assembled Expression
        </div>
        <MathBlock math={previewLatex} />
      </div>

      {/* Three Piece Selectors */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            1. Prefix / Initial Value / Factor
          </div>
          {sc.prefixOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setPrefix(opt.id);
                setChecked(false);
              }}
              className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                prefix === opt.id
                  ? 'border-navy-700 bg-navy-50 text-navy-900 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            2. Integration Bounds
          </div>
          {sc.boundOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setBounds(opt.id);
                setChecked(false);
              }}
              className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                bounds === opt.id
                  ? 'border-navy-700 bg-navy-50 text-navy-900 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            3. Integrand
          </div>
          {sc.integrandOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setIntegrand(opt.id);
                setChecked(false);
              }}
              className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                integrand === opt.id
                  ? 'border-navy-700 bg-navy-50 text-navy-900 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-xl bg-navy-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Check My Setup
        </button>
        {scenarioIdx < SCENARIOS.length - 1 && checked && allCorrect && (
          <button
            type="button"
            onClick={() => loadScenario(scenarioIdx + 1)}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            Next Context →
          </button>
        )}
      </div>

      {checked && (
        <div
          className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
            allCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
              : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
          }`}
        >
          {allCorrect ? (
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <MathText text={sc.successSentence} />
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold">
                <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                Specific piece(s) to fix:
              </div>
              <ul className="list-disc space-y-1 pl-5">
                {errors.map((err, i) => (
                  <li key={i}>
                    <MathText text={err} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </InteractiveCard>
  );
};
