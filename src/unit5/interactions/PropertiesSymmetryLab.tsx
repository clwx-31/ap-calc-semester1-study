import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathText } from '../../components/MathText';

interface PropertyChallenge {
  id: string;
  label: string;
  givens: string;
  target: string;
  moves: { id: string; text: string; isCorrect: boolean; explanation: string }[];
}

const CHALLENGES: PropertyChallenge[] = [
  {
    id: 'rev-sub',
    label: '1. Reversed + Subtraction',
    givens: '$\\int_0^2 f(x)\\,dx = 5$ and $\\int_0^5 f(x)\\,dx = 2$',
    target: 'Find $\\int_5^2 f(x)\\,dx$',
    moves: [
      {
        id: 'm1',
        text: '$\\int_5^2 f = -(\\int_0^5 f - \\int_0^2 f) = -(2 - 5) = +3$',
        isCorrect: true,
        explanation:
          'Exact! $\\int_2^5 f = 2 - 5 = -3$, and reversing the limits from $[2,5]$ to $[5,2]$ flips the sign to $+3$.',
      },
      {
        id: 'm2',
        text: '$\\int_5^2 f = \\int_0^5 f - \\int_0^2 f = 2 - 5 = -3$',
        isCorrect: false,
        explanation: 'Close—that equals $\\int_2^5 f(x)\\,dx$, NOT the reversed integral $\\int_5^2 f(x)\\,dx$!',
      },
      {
        id: 'm3',
        text: '$\\int_5^2 f = 5 + 2 = 7$',
        isCorrect: false,
        explanation: 'Adding overlapping intervals $[0,2]$ and $[0,5]$ double-counts $[0,2]$.',
      },
    ],
  },
  {
    id: 'linear-const',
    label: '2. Constants + Linearity',
    givens: '$\\int_0^5 f(x)\\,dx = 2$',
    target: 'Find $\\int_0^5 [3f(x) + 2]\\,dx$',
    moves: [
      {
        id: 'm1',
        text: '$3(2) + 2(5 - 0) = 6 + 10 = 16$',
        isCorrect: true,
        explanation: 'Correct! Pull $3$ out of $\\int f$, and integrate the constant $2$ over length $5 - 0 = 5$.',
      },
      {
        id: 'm2',
        text: '$3(2) + 2 = 8$',
        isCorrect: false,
        explanation: 'Classic trap: $\\int_0^5 2\\,dx = 2(5-0) = 10$, NOT $2$!',
      },
      {
        id: 'm3',
        text: 'Insufficient information',
        isCorrect: false,
        explanation: 'Linearity + constant integration gives an exact answer ($16$) with no extra info needed!',
      },
    ],
  },
  {
    id: 'odd-split',
    label: '3. Odd Symmetry Split',
    givens: '$k$ is **odd** and $\\int_{-2}^5 k(x)\\,dx = 9$',
    target: 'Find $\\int_2^5 k(x)\\,dx$',
    moves: [
      {
        id: 'm1',
        text: 'Split $[-2,5] = [-2,2] \\cup [2,5]$: $9 = 0 + \\int_2^5 k \\implies 9$',
        isCorrect: true,
        explanation: 'Exact! Because $k$ is odd, $\\int_{-2}^2 k(x)\\,dx = 0$, leaving $\\int_2^5 k(x)\\,dx = 9$.',
      },
      {
        id: 'm2',
        text: '$0$ (because $k$ is odd)',
        isCorrect: false,
        explanation: 'An odd function only integrates to $0$ on a **symmetric** interval $[-A, A]$, NOT on $[2, 5]$!',
      },
      {
        id: 'm3',
        text: 'Insufficient information',
        isCorrect: false,
        explanation: 'Splitting off the symmetric core $[-2, 2]$ determines $\\int_2^5 k = 9$ completely!',
      },
    ],
  },
  {
    id: 'shift',
    label: '4. Horizontal Shift',
    givens: '$\\int_0^4 p(u)\\,du = 9$',
    target: 'Find $\\int_{-3}^1 p(x + 3)\\,dx$',
    moves: [
      {
        id: 'm1',
        text: 'Set $u = x+3$: bounds $-3 \\to 0$ and $1 \\to 4$, so $\\int_0^4 p(u)\\,du = 9$',
        isCorrect: true,
        explanation: 'Exact! Both the curve and the integration window shifted left by $3$, capturing the identical region.',
      },
      {
        id: 'm2',
        text: '$9 + 3(4) = 21$',
        isCorrect: false,
        explanation: '$p(x+3)$ is a horizontal input shift, NOT adding $+3$ vertically to $p(x)$!',
      },
      {
        id: 'm3',
        text: 'Insufficient information',
        isCorrect: false,
        explanation: 'Because the limits shifted by the matching $-3$, this integral is completely determined ($9$).',
      },
    ],
  },
  {
    id: 'insufficient',
    label: '5. Insufficient Information',
    givens: '$\\int_0^4 p(x)\\,dx = 9$',
    target: 'Find $\\int_0^2 p(x)\\,dx$ and $\\int_0^4 [p(x)]^2\\,dx$',
    moves: [
      {
        id: 'm1',
        text: 'NEITHER is determined without more information about $p(x)$',
        isCorrect: true,
        explanation:
          'Spot on! Half the interval does NOT guarantee half the integral (unless $p$ is constant or symmetric), and $\\int p^2 \\neq (\\int p)^2$!',
      },
      {
        id: 'm2',
        text: '$\\int_0^2 p = 4.5$ and $\\int_0^4 p^2 = 81$',
        isCorrect: false,
        explanation: 'Both steps are illegal traps! Test $p(x) = \\frac{9}{8}x$ on $[0, 4]$: $\\int_0^4 p = 9$, yet $\\int_0^2 p = 2.25 \\neq 4.5$ and $\\int_0^4 p^2 = 27 \\neq 81$.',
      },
    ],
  },
];

interface TrapItem {
  id: string;
  statement: string;
  isLegal: boolean;
  counterexample: string;
}

const LEGAL_OR_TRAP: TrapItem[] = [
  {
    id: 't1',
    statement: '$\\int_a^b f(x)g(x)\\,dx = \\left(\\int_a^b f(x)\\,dx\\right)\\left(\\int_a^b g(x)\\,dx\\right)$',
    isLegal: false,
    counterexample:
      '**TRAP!** Let $f(x)=x, g(x)=x$ on $[0,1]$: $\\int_0^1 x^2\\,dx = \\frac{1}{3}$, while $(\\int_0^1 x\\,dx)^2 = \\frac{1}{4}$.',
  },
  {
    id: 't2',
    statement: '$\\int_a^b \\frac{f(x)}{g(x)}\\,dx = \\frac{\\int_a^b f(x)\\,dx}{\\int_a^b g(x)\\,dx}$',
    isLegal: false,
    counterexample:
      '**TRAP!** Let $f(x)=1, g(x)=1$ on $[0,2]$: LHS $= \\int_0^2 1\\,dx = 2$, while RHS $= \\frac{2}{2} = 1$.',
  },
  {
    id: 't3',
    statement: '$\\int_a^b [f(x)]^2\\,dx = \\left(\\int_a^b f(x)\\,dx\\right)^2$',
    isLegal: false,
    counterexample:
      '**TRAP!** Let $f(x)=1$ on $[0,2]$: $\\int_0^2 1^2\\,dx = 2$, while $(\\int_0^2 1\\,dx)^2 = 4$.',
  },
  {
    id: 't4',
    statement: '$\\int_a^b [kf(x)]^2\\,dx = k^2 \\int_a^b [f(x)]^2\\,dx$',
    isLegal: true,
    counterexample:
      '**LEGAL!** Expanding $(kf)^2 = k^2 f^2$ lets you pull the constant $k^2$ outside (NOT $k$!).',
  },
  {
    id: 't5',
    statement: '$\\int_a^b \\sqrt{f(x)}\\,dx = \\sqrt{\\int_a^b f(x)\\,dx}$',
    isLegal: false,
    counterexample:
      '**TRAP!** Let $f(x)=1$ on $[0,4]$: $\\int_0^4 1\\,dx = 4$, while $\\sqrt{\\int_0^4 1\\,dx} = \\sqrt{4} = 2$. (Outside $\\sqrt{\\int f}$ is legal to compute if $\\int f$ is known, but it does NOT equal $\\int \\sqrt{f}$!)',
  },
  {
    id: 't6',
    statement: 'If $\\int_0^4 f(x)\\,dx = 10$, then $\\int_0^2 f(x)\\,dx = 5$.',
    isLegal: false,
    counterexample:
      '**TRAP!** Half the interval does NOT mean half the integral. If $f(x) = \\frac{5}{4}x$, $\\int_0^4 f = 10$ but $\\int_0^2 f = 2.5$.',
  },
  {
    id: 't7',
    statement: 'If $\\int_0^4 f(x)\\,dx > 0$, then $f(x) > 0$ everywhere on $[0, 4]$.',
    isLegal: false,
    counterexample:
      '**TRAP!** $f(x) = x - 1$ on $[0, 4]$ has $\\int_0^4 (x-1)\\,dx = 4 > 0$, even though $f(x) < 0$ on $[0, 1)$.',
  },
  {
    id: 't8',
    statement: 'If $\\int_{-2}^2 f(x)\\,dx = 0$, then $f(x) = 0$ everywhere on $[-2, 2]$.',
    isLegal: false,
    counterexample:
      '**TRAP!** Any odd function like $f(x) = x$ has $\\int_{-2}^2 x\\,dx = 0$ without being identically zero!',
  },
];

export const PropertiesSymmetryLab: React.FC = () => {
  const [subTab, setSubTab] = useState<'puzzle' | 'traps'>('puzzle');
  const [chIdx, setChIdx] = useState(0);
  const [pickedMove, setPickedMove] = useState<string | null>(null);
  const [trapAnswers, setTrapAnswers] = useState<Record<string, boolean>>({});

  const ch = CHALLENGES[chIdx];
  const selectedMoveObj = ch.moves.find((m) => m.id === pickedMove);

  return (
    <InteractiveCard
      badge="Interaction 4 • Section 5.4 Deep Dive"
      title="Integral Properties, Symmetry & “Legal Move or Trap?”"
      subtitle="Keyboard-accessible expression builder for legal integral moves plus counterexample drills for all 8 classic 5.4 traps."
      onReset={() => {
        setPickedMove(null);
        setTrapAnswers({});
      }}
    >
      <div className="mb-4 flex gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setSubTab('puzzle')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
            subTab === 'puzzle'
              ? 'bg-navy-700 text-white dark:bg-blue-600'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Part A: Legal-Move Puzzle Builder (5 Cases)
        </button>
        <button
          type="button"
          onClick={() => setSubTab('traps')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
            subTab === 'traps'
              ? 'bg-navy-700 text-white dark:bg-blue-600'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Part B: Legal Move or Trap? (8 Rules)
        </button>
      </div>

      {subTab === 'puzzle' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {CHALLENGES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setChIdx(idx);
                  setPickedMove(null);
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  idx === chIdx
                    ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">Given</div>
            <div className="mt-1">
              <MathText text={ch.givens} />
            </div>
            <div className="mt-3 text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
              Goal
            </div>
            <div className="mt-1 font-semibold">
              <MathText text={ch.target} />
            </div>
          </div>

          <div className="space-y-2">
            {ch.moves.map((m) => {
              const picked = pickedMove === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPickedMove(m.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                    picked
                      ? m.isCorrect
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
                      : 'border-slate-200 bg-white hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900'
                  }`}
                >
                  <MathText text={m.text} />
                </button>
              );
            })}
          </div>

          {selectedMoveObj && (
            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                selectedMoveObj.isCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
              }`}
            >
              <MathText text={selectedMoveObj.explanation} />
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {LEGAL_OR_TRAP.map((item) => {
            const answered = trapAnswers[item.id] !== undefined;
            const userSaidLegal = trapAnswers[item.id];
            const gotRight = answered && userSaidLegal === item.isLegal;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  <MathText text={item.statement} />
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTrapAnswers((prev) => ({ ...prev, [item.id]: true }))}
                    className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                      answered && userSaidLegal
                        ? 'border-navy-700 bg-navy-700 text-white dark:bg-blue-600'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Legal Rule
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrapAnswers((prev) => ({ ...prev, [item.id]: false }))}
                    className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                      answered && !userSaidLegal
                        ? 'border-navy-700 bg-navy-700 text-white dark:bg-blue-600'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Trap (False!)
                  </button>
                </div>
                {answered && (
                  <div
                    className={`mt-3 rounded-lg border p-2.5 text-xs leading-relaxed ${
                      gotRight
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                        : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
                    }`}
                  >
                    <div className="mb-0.5 flex items-center gap-1 font-bold">
                      {gotRight ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-600" />
                      )}
                      {gotRight ? 'Nice catch!' : 'Careful!'}
                    </div>
                    <MathText text={item.counterexample} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </InteractiveCard>
  );
};
