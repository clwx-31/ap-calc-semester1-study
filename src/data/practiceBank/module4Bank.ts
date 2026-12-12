import type { PracticeBankProblem } from '../../types/study';
import { BankBuilder, fmtDec, fmtLinear } from './helpers';

export function buildModule4Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-4', 'm4-b');

  // =========================================================================
  // TOPIC 1: Even, Odd & Symmetry Analysis (16 problems)
  // =========================================================================
  {
    const topic = 'Even, Odd & Symmetry';

    // 1.1 Evaluate f(-a) from odd/even symmetry (Packet #1) — 8 problems
    const symCases: [number, number, 'odd' | 'even'][] = [
      [2, 2.8, 'odd'],   // Packet #1(b)
      [3, -4.5, 'odd'],
      [4, 7, 'odd'],
      [-5, 6.2, 'odd'],
      [2, 3.5, 'even'],
      [4, -8, 'even'],
      [-3, 9.1, 'even'],
      [6, -1.4, 'odd'],
    ];
    for (const [x0, fx0, parity] of symCases) {
      const ans = parity === 'odd' ? -fx0 : fx0;
      b.num({
        topic,
        sourceRef: 'HH §1.3 • Packet #1',
        difficulty: 'Core',
        prompt: `Suppose $f$ is an **${parity}** function and $f(${x0}) = ${fx0}$. What is $f(${-x0})$?`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: parity === 'odd' ? 'Odd functions satisfy $f(-x) = -f(x)$.' : 'Even functions satisfy $f(-x) = f(x)$.',
        explanation:
          parity === 'odd'
            ? `Since $f$ is odd, $f(${-x0}) = -f(${x0}) = ${fmtDec(ans, 2)}$.`
            : `Since $f$ is even, $f(${-x0}) = f(${x0}) = ${fmtDec(ans, 2)}$.`,
      });
    }

    // 1.2 Conceptual symmetry & derivative parity — 8 problems
    const symMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'What geometric symmetry does every **odd** function possess?',
        c: '$180^\\circ$ rotational symmetry about the origin $(0, 0)$',
        d: [
          'Reflection symmetry across the $y$-axis',
          'Reflection symmetry across the $x$-axis',
          'Reflection symmetry across $y = x$',
        ],
        h: 'An odd function maps every point $(x, y)$ to $(-x, -y)$.',
        e: '$f(-x) = -f(x)$ maps $(x, y) \\mapsto (-x, -y)$, which is $180^\\circ$ rotation about the origin.',
      },
      {
        p: 'If a differentiable function $f$ is **odd**, what is the parity of its derivative $f\'$?',
        c: '$f\'$ is an **even** function ($f\'(-x) = f\'(x)$)',
        d: [
          '$f\'$ is also an odd function',
          '$f\'$ is neither even nor odd',
          '$f\'$ is always constant',
        ],
        h: 'Differentiate both sides of $f(-x) = -f(x)$ using the Chain Rule (or test $f(x) = x^3$).',
        e: 'Differentiating $f(-x) = -f(x)$ gives $-f\'(-x) = -f\'(x) \\implies f\'(-x) = f\'(x)$ (even).',
      },
      {
        p: 'If a differentiable function $f$ is **even**, what is the parity of its derivative $f\'$?',
        c: '$f\'$ is an **odd** function ($f\'(-x) = -f\'(x)$)',
        d: [
          '$f\'$ is also an even function',
          '$f\'(0) = 1$',
          '$f\'$ has no zeros',
        ],
        h: 'Differentiate $f(-x) = f(x)$ using the Chain Rule (or test $f(x) = x^2$).',
        e: '$-f\'(-x) = f\'(x) \\implies f\'(-x) = -f\'(x)$, so $f\'$ is odd (and $f\'(0) = 0$!).',
      },
      {
        p: 'If an **odd** function $f$ is increasing on $[0, 4]$ and decreasing on $[4, 6]$, how does $f$ behave on $[-6, -4]$?',
        c: 'Decreasing on $[-6, -4]$',
        d: ['Increasing on $[-6, -4]$', 'Constant on $[-6, -4]$', 'Cannot be determined'],
        h: 'Remember $f\'$ is even! So $f\'(-x)$ has the SAME sign as $f\'(x)$.',
        e: 'Rotating $180^\\circ$ preserves slope sign: decreasing on $[4, 6]$ means also decreasing on $[-6, -4]$.',
      },
      {
        p: 'If an **even** function $f$ is increasing on $[0, 3]$, how does $f$ behave on $[-3, 0]$?',
        c: 'Decreasing on $[-3, 0]$',
        d: ['Increasing on $[-3, 0]$', 'Constant on $[-3, 0]$', 'Concave down on $[-3, 0]$'],
        h: 'Picture $f(x) = x^2$: rising on the right means falling on the left.',
        e: 'Mirror symmetry across the $y$-axis reverses slope signs ($f\'(-x) = -f\'(x)$), so $f$ is decreasing on $[-3, 0]$.',
      },
      {
        p: 'Classify $g(x) = x^3 \\cos(x)$ as even, odd, or neither.',
        c: 'Odd',
        d: ['Even', 'Neither even nor odd', 'Both even and odd'],
        h: 'Compute $g(-x) = (-x)^3 \\cos(-x)$.',
        e: '$(-x)^3 = -x^3$ and $\\cos(-x) = \\cos(x)$, so $g(-x) = -x^3\\cos x = -g(x)$ (odd).',
      },
      {
        p: 'Classify $h(x) = x \\sin(x) + x^2$ as even, odd, or neither.',
        c: 'Even',
        d: ['Odd', 'Neither even nor odd', 'Constant'],
        h: 'Compute $h(-x) = (-x)\\sin(-x) + (-x)^2$.',
        e: '$(-x)(-\\sin x) + x^2 = x\\sin x + x^2 = h(x)$, so $h$ is even.',
      },
      {
        p: 'For any odd function $f$ defined at $x = 0$, what MUST $f(0)$ equal?',
        c: '$0$',
        d: ['$1$', '$-1$', 'Any real number'],
        h: 'Plug $x = 0$ into $f(-x) = -f(x)$.',
        e: '$f(0) = -f(0) \\implies 2f(0) = 0 \\implies f(0) = 0$.',
      },
    ];
    for (const q of symMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.3 • Packet #1',
        difficulty: 'Core',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 2: Critical Numbers & First Derivative Test (20 problems)
  // =========================================================================
  {
    const topic = 'Critical Numbers & 1st Deriv Test';

    // 2.1 Cubics with exact integer critical points: f'(x) = 3(x - r1)(x - r2), r1 < r2
    // Local max at r1, local min at r2 (leading coeff > 0)
    const critCubics: [number, number, 'max' | 'min'][] = [
      [-1, 3, 'max'],
      [-1, 3, 'min'],
      [-2, 4, 'max'],
      [-2, 4, 'min'],
      [0, 4, 'max'],
      [0, 4, 'min'],
      [-3, 1, 'max'],
      [-3, 1, 'min'],
      [1, 5, 'max'],
      [1, 5, 'min'],
    ];
    for (const [r1, r2, target] of critCubics) {
      // f(x) = x^3 - 1.5(r1+r2)x^2 + 3 r1 r2 x + 5
      const b2 = (3 * (r1 + r2)) / 2;
      const c1 = 3 * r1 * r2;
      const ans = target === 'max' ? r1 : r2;
      const bTerm = b2 === 0 ? '' : b2 > 0 ? ` - ${b2}x^2` : ` + ${Math.abs(b2)}x^2`;
      const cTerm = c1 === 0 ? '' : c1 > 0 ? ` + ${c1}x` : ` - ${Math.abs(c1)}x`;
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `Find the $x$-value where $f(x) = x^3${bTerm}${cTerm} + 5$ has a **local ${target === 'max' ? 'maximum' : 'minimum'}**.`,
        answer: ans,
        display: `$x = ${ans}$`,
        hint: `Factor $f'(x) = 3(x ${r1 >= 0 ? `- ${r1}` : `+ ${Math.abs(r1)}`})(x ${r2 >= 0 ? `- ${r2}` : `+ ${Math.abs(r2)}`})$ and check the sign change of $f'$.`,
        explanation: `$f'(x) = 3(x - ${r1})(x - ${r2})$ is positive on $(-\\infty, ${r1})$, negative on $(${r1}, ${r2})$, and positive on $(${r2}, \\infty)$. Thus local max at $x = ${r1}$ and local min at $x = ${r2}$.`,
      });
    }

    // 2.2 Non-polynomial critical numbers: x e^(-kx), x + a/x, x^(2/3)(x - k) — 10 problems
    const nonPolyCrit: [string, number, string, string, string][] = [
      ['f(x) = x e^{-2x}', 0.5, '$\\frac{1}{2}$', '$f\'(x) = e^{-2x}(1 - 2x) = 0 \\implies x = \\frac{1}{2}$ (local max).', 'HH §4.1'],
      ['f(x) = x e^{-5x}', 0.2, '$\\frac{1}{5}$', '$f\'(x) = e^{-5x}(1 - 5x) = 0 \\implies x = \\frac{1}{5}$ (local max).', 'HH §4.1'],
      ['f(x) = x^2 e^{-x}', 2, '$2$', '$f\'(x) = x e^{-x}(2 - x) = 0 \\implies x = 0$ (local min), $x = 2$ (local max).', 'HH §4.1'],
      ['f(x) = x + \\frac{9}{x} \\text{ for } x > 0', 3, '$3$', '$f\'(x) = 1 - \\frac{9}{x^2} = 0 \\implies x = 3$ (local min).', 'HH §4.1'],
      ['f(x) = x + \\frac{16}{x} \\text{ for } x > 0', 4, '$4$', '$f\'(x) = 1 - \\frac{16}{x^2} = 0 \\implies x = 4$ (local min).', 'HH §4.1'],
      ['f(x) = x - 4\\ln x \\text{ for } x > 0', 4, '$4$', '$f\'(x) = 1 - \\frac{4}{x} = 0 \\implies x = 4$ (local min).', 'HH §4.1'],
      ['f(x) = x^2 - 8\\ln x \\text{ for } x > 0', 2, '$2$', '$f\'(x) = 2x - \\frac{8}{x} = 0 \\implies x^2 = 4 \\implies x = 2$.', 'HH §4.1'],
      ['f(x) = \\frac{\\ln x}{x} \\text{ for } x > 0', Math.E, '$e$', '$f\'(x) = \\frac{1 - \\ln x}{x^2} = 0 \\implies \\ln x = 1 \\implies x = e$ (local max).', 'HH §4.1'],
    ];
    for (const [fn, ans, disp, exp, ref] of nonPolyCrit) {
      b.num({
        topic,
        sourceRef: ref,
        difficulty: 'Standard',
        prompt: `Find the positive critical number $x > 0$ of $${fn}$.`,
        answer: ans,
        display: disp,
        tolerance: 0.02,
        hint: 'Compute $f\'(x)$ and solve $f\'(x) = 0$ for $x > 0$.',
        explanation: exp,
      });
    }

    b.mcq({
      topic,
      sourceRef: 'HH §4.1',
      difficulty: 'Standard',
      prompt: 'Which of the following is a critical number of $f(x) = (x - 5)^{2/3}$?',
      correct: '$x = 5$, because $f(5)$ is defined while $f\'(5)$ is undefined',
      distractors: [
        'None, because $f\'(x)$ is never equal to $0$',
        '$x = 0$, because $f(0) > 0$',
        '$x = 5$, because $f\'(5) = 0$',
      ],
      hint: 'A critical number is in the domain of $f$ where $f\'(c) = 0$ OR $f\'(c)$ DNE.',
      explanation: '$f\'(x) = \\frac{2}{3(x-5)^{1/3}}$ is undefined at $x = 5$, while $f(5) = 0$ is in the domain. Thus $x = 5$ is a critical number (and a local min!).',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §4.1',
      difficulty: 'Standard',
      prompt: 'For $f(x) = x^3$, $f\'(0) = 0$. By the First Derivative Test, what happens at $x = 0$?',
      correct: 'Neither a local maximum nor a local minimum ($f\'(x) = 3x^2 \\ge 0$ never changes sign)',
      distractors: [
        'Local minimum',
        'Local maximum',
        'Vertical asymptote',
      ],
      hint: 'Check the sign of $f\'(x) = 3x^2$ to the left and right of $0$.',
      explanation: '$f\'(x) = 3x^2 > 0$ on both sides of $0$, so $f$ keeps increasing through a flat saddle/inflection point.',
    });
  }

  // =========================================================================
  // TOPIC 3: Intervals of Increase & Decrease (16 problems)
  // =========================================================================
  {
    const topic = 'Increasing & Decreasing';

    const incMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Given $f\'(x) = (x + 2)(x - 5)$, on which interval is $f$ **decreasing**?',
        c: '$(-2, 5)$',
        d: ['$(-\\infty, -2) \\cup (5, \\infty)$', '$(-\\infty, 5)$', '$(-2, \\infty)$'],
        h: 'Find where $f\'(x) < 0$ using a sign chart with roots $-2$ and $5$.',
        e: 'Since $f\'$ is an upward-opening parabola with roots $-2$ and $5$, $f\'(x) < 0$ on $(-2, 5)$.',
      },
      {
        p: 'Given $f\'(x) = -x(x - 4)$, on which interval is $f$ **increasing**?',
        c: '$(0, 4)$',
        d: ['$(-\\infty, 0) \\cup (4, \\infty)$', '$(4, \\infty)$', '$(-\\infty, 0)$'],
        h: 'Watch the leading minus sign! Test $x = 2$: $f\'(2) = -2(-2) = +4 > 0$.',
        e: 'Downward-opening quadratic $f\'(x) > 0$ strictly between its roots $0$ and $4$.',
      },
      {
        p: 'Given $f\'(x) = (x - 1)^2 (x - 3)$, on which interval is $f$ **increasing**?',
        c: '$(3, \\infty)$',
        d: ['$(1, 3)$', '$(-\\infty, 1) \\cup (3, \\infty)$', '$(-\\infty, 3)$'],
        h: '$(x - 1)^2 \\ge 0$ everywhere, so the sign of $f\'(x)$ matches the sign of $(x - 3)$.',
        e: '$f\'(x) > 0$ only when $x > 3$, so $f$ is increasing on $(3, \\infty)$.',
      },
      {
        p: 'On what interval is $f(x) = x^2 - 6x + 11$ **increasing**?',
        c: '$(3, \\infty)$',
        d: ['$(-\\infty, 3)$', '$(6, \\infty)$', '$(-\\infty, \\infty)$'],
        h: 'Solve $f\'(x) = 2x - 6 > 0$.',
        e: '$2x - 6 > 0 \\implies x > 3$.',
      },
      {
        p: 'On what interval is $f(x) = e^{-x^2}$ **decreasing**?',
        c: '$(0, \\infty)$',
        d: ['$(-\\infty, 0)$', 'Nowhere (always increasing)', '$(-\\infty, \\infty)$'],
        h: 'Compute $f\'(x) = -2x e^{-x^2}$. Remember $e^{-x^2} > 0$ always.',
        e: '$f\'(x) = -2x e^{-x^2} < 0$ whenever $x > 0$.',
      },
      {
        p: 'On what interval ($x > 0$) is $f(x) = x \\ln x$ **decreasing**?',
        c: '$(0, e^{-1})$',
        d: ['$(e^{-1}, \\infty)$', '$(0, 1)$', '$(1, \\infty)$'],
        h: 'Compute $f\'(x) = \\ln x + 1$ and solve $\\ln x + 1 < 0$.',
        e: '$\\ln x < -1 \\implies 0 < x < e^{-1}$.',
      },
      {
        p: 'Given $f\'(x) = x^2 + 4$, how does $f$ behave on $(-\\infty, \\infty)$?',
        c: 'Strictly increasing everywhere',
        d: [
          'Has local extrema at $x = \\pm 2$',
          'Decreasing on $(-2, 2)$',
          'Concave up everywhere',
        ],
        h: 'Can $x^2 + 4$ ever be $0$ or negative for real $x$?',
        e: 'Since $f\'(x) = x^2 + 4 \\ge 4 > 0$ for all real $x$, $f$ is strictly increasing on $(-\\infty, \\infty)$.',
      },
      {
        p: 'On $[0, 2\\pi]$, where is $f(x) = \\sin x$ **decreasing**?',
        c: '$(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$',
        d: ['$(0, \\pi)$', '$(\\pi, 2\\pi)$', '$(0, \\frac{\\pi}{2}) \\cup (\\frac{3\\pi}{2}, 2\\pi)$'],
        h: 'Solve $f\'(x) = \\cos x < 0$ on $[0, 2\\pi]$.',
        e: '$\\cos x < 0$ in Quadrants II and III: $(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$.',
      },
      {
        p: 'For $f(x) = \\frac{x}{x^2 + 1}$, on which interval is $f$ **increasing**?',
        c: '$(-1, 1)$',
        d: ['$(-\\infty, -1) \\cup (1, \\infty)$', '$(0, \\infty)$', '$(-\\infty, 0)$'],
        h: 'Compute $f\'(x) = \\frac{1 - x^2}{(x^2 + 1)^2}$ and solve $1 - x^2 > 0$.',
        e: 'The denominator is always positive, so $f\'(x) > 0 \\iff 1 - x^2 > 0 \\iff -1 < x < 1$.',
      },
      {
        p: 'Given $f\'(x) = \\frac{x - 2}{x + 1}$, on which intervals is $f$ **increasing**?',
        c: '$(-\\infty, -1) \\cup (2, \\infty)$',
        d: ['$(-1, 2)$', '$(2, \\infty)$ only', '$(-\\infty, 2)$'],
        h: 'Put BOTH $x = -1$ (where $f\'$ DNE) and $x = 2$ (where $f\' = 0$) on your sign chart!',
        e: 'Sign of $\\frac{x-2}{x+1}$: $+$ on $(-\\infty,-1)$, $-$ on $(-1,2)$, $+$ on $(2,\\infty)$.',
      },
    ];
    for (const q of incMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6 numeric: length of decreasing interval for cubic f'(x) = 3(x - r1)(x - r2)
    for (const [r1, r2] of [[-2, 4], [1, 7], [-5, 3], [0, 6], [-1, 9], [2, 10]]) {
      const b2 = (3 * (r1 + r2)) / 2;
      const c1 = 3 * r1 * r2;
      const len = r2 - r1;
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `What is the **length** of the interval on which $f(x) = x^3 ${b2 === 0 ? '' : b2 > 0 ? `- ${b2}x^2` : `+ ${Math.abs(b2)}x^2`} ${c1 === 0 ? '' : c1 > 0 ? `+ ${c1}x` : `- ${Math.abs(c1)}x`}$ is decreasing?`,
        answer: len,
        display: `$${len}$`,
        hint: 'Find the two roots $r_1 < r_2$ of $f\'(x) = 0$; the decreasing interval is $(r_1, r_2)$ of length $r_2 - r_1$.',
        explanation: `$f'(x) = 3(x - ${r1})(x - ${r2}) < 0$ on $(${r1}, ${r2})$, which has length $${r2} - (${r1}) = ${len}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Concavity, Inflection Points & 2nd Deriv Test (20 problems)
  // =========================================================================
  {
    const topic = 'Concavity & Inflection Points';

    // 4.1 Cubic inflection point x = -b / (3a) — 8 problems
    const infCubics: [number, number, number][] = [
      [1, -6, 9],   // x = 2
      [1, 9, -2],   // x = -3
      [2, -12, 5],  // x = 2
      [1, -15, 1],  // x = 5
      [-1, 3, 4],   // x = 1
      [3, 18, -7],  // x = -2
      [2, 6, 1],    // x = -1
      [1, -12, 36], // x = 4
    ];
    for (const [a, bb, c] of infCubics) {
      const xInf = -bb / (3 * a);
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `Find the $x$-coordinate of the **inflection point** of $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^3 ${bb > 0 ? `+ ${bb}x^2` : `- ${Math.abs(bb)}x^2`} ${c > 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`} + 2$.`,
        answer: xInf,
        display: `$x = ${xInf}$`,
        hint: 'Compute $f\'\'(x) = 6ax + 2b$ and solve $f\'\'(x) = 0$ (check that $f\'\'$ changes sign!).',
        explanation: `$f''(x) = ${fmtLinear(6 * a, 2 * bb)} = 0 \\implies x = ${xInf}$. Since $f''$ is linear with nonzero slope, it changes sign at $x = ${xInf}$.`,
      });
    }

    // 4.2 Quartic / exp / trig concavity & 2nd Deriv Test MCQs — 12 problems
    const concMcq: { p: string; c: string; d: string[]; h: string; e: string; diff: 'Core' | 'Standard' | 'Challenge' }[] = [
      {
        p: 'How many **inflection points** does $f(x) = x^4$ have?',
        c: '$0$ ($f\'\'(x) = 12x^2 \\ge 0$ never changes sign at $x = 0$)',
        d: ['$1$ (at $x = 0$)', '$2$ (at $x = \\pm 1$)', '$4$'],
        h: 'An inflection point requires $f\'\'$ to **change sign**, not merely equal $0$!',
        e: '$f\'\'(x) = 12x^2$ is positive for all $x \\neq 0$, so $f$ is concave up everywhere with NO inflection point.',
        diff: 'Standard',
      },
      {
        p: 'Find all inflection points of $f(x) = x^4 - 6x^2 + 5$.',
        c: '$x = -1$ and $x = 1$',
        d: ['$x = 0$ only', '$x = -\\sqrt{3}$ and $x = \\sqrt{3}$', 'None'],
        h: 'Compute $f\'\'(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$.',
        e: '$f\'\'(x) = 12(x-1)(x+1)$ changes sign at both $x = -1$ and $x = 1$.',
        diff: 'Core',
      },
      {
        p: 'Find the inflection point of $f(x) = x e^{-x}$.',
        c: '$x = 2$',
        d: ['$x = 1$', '$x = 0$', '$x = -2$'],
        h: '$f\'(x) = (1 - x)e^{-x}$; differentiate once more to get $f\'\'(x) = (x - 2)e^{-x}$.',
        e: '$f\'\'(x) = (x - 2)e^{-x}$ changes sign from $-$ to $+$ at $x = 2$.',
        diff: 'Standard',
      },
      {
        p: 'Suppose $f\'(4) = 0$ and $f\'\'(4) = -7$. By the **Second Derivative Test**, what occurs at $x = 4$?',
        c: 'Local maximum (horizontal tangent on a concave-down arch)',
        d: ['Local minimum', 'Inflection point', 'Test is inconclusive'],
        h: 'Visualize $f\'\' < 0$: concave down like a frown $\\cap$.',
        e: '$f\'(4) = 0$ and $f\'\'(4) < 0$ guarantees a **local maximum** at $x = 4$.',
        diff: 'Core',
      },
      {
        p: 'Suppose $f\'(2) = 0$ and $f\'\'(2) = 5$. By the **Second Derivative Test**, what occurs at $x = 2$?',
        c: 'Local minimum (horizontal tangent in a concave-up cup)',
        d: ['Local maximum', 'Inflection point', 'Test is inconclusive'],
        h: 'Visualize $f\'\' > 0$: concave up like a smile $\\cup$.',
        e: '$f\'(2) = 0$ and $f\'\'(2) > 0$ guarantees a **local minimum** at $x = 2$.',
        diff: 'Core',
      },
      {
        p: 'Suppose $f\'(0) = 0$ and $f\'\'(0) = 0$. What does the Second Derivative Test conclude?',
        c: 'Inconclusive — you must fall back to the First Derivative Test (could be max, min, or neither)',
        d: [
          'Guaranteed inflection point',
          'Guaranteed local minimum',
          'Guaranteed local maximum',
        ],
        h: 'Compare $x^4$ (min), $-x^4$ (max), and $x^3$ (neither) — all have $f\'(0) = f\'\'(0) = 0$!',
        e: 'When $f\'\'(c) = 0$, the Second Derivative Test gives NO conclusion; use the First Derivative Test.',
        diff: 'Standard',
      },
      {
        p: 'On what interval is $f(x) = \\ln(x^2 + 1)$ concave UP?',
        c: '$(-1, 1)$',
        d: ['$(-\\infty, -1) \\cup (1, \\infty)$', '$(0, \\infty)$', '$(-\\infty, \\infty)$'],
        h: 'Compute $f\'(x) = \\frac{2x}{x^2+1}$ and $f\'\'(x) = \\frac{2(1 - x^2)}{(x^2+1)^2}$.',
        e: '$f\'\'(x) = \\frac{2(1-x^2)}{(x^2+1)^2} > 0 \\iff 1 - x^2 > 0 \\iff -1 < x < 1$.',
        diff: 'Challenge',
      },
      {
        p: 'For the bell curve $f(x) = e^{-x^2/2}$, at what $x$-values do the inflection points occur?',
        c: '$x = -1$ and $x = 1$',
        d: ['$x = 0$ only', '$x = -\\sqrt{2}$ and $x = \\sqrt{2}$', 'None'],
        h: 'Compute $f\'(x) = -x e^{-x^2/2}$ and $f\'\'(x) = (x^2 - 1)e^{-x^2/2}$.',
        e: '$f\'\'(x) = (x^2 - 1)e^{-x^2/2}$ changes sign at $x = \\pm 1$.',
        diff: 'Challenge',
      },
      {
        p: 'On $[0, 2\\pi]$, where is $f(x) = \\sin x$ concave DOWN?',
        c: '$(0, \\pi)$',
        d: ['$\\left(\\pi, 2\\pi\\right)$', '$(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$', '$(0, 2\\pi)$'],
        h: 'Compute $f\'\'(x) = -\\sin x$ and solve $-\\sin x < 0 \\iff \\sin x > 0$.',
        e: '$f\'\'(x) = -\\sin x < 0$ on $(0, \\pi)$, where the sine arch bends downward.',
        diff: 'Core',
      },
      {
        p: 'If $f\'\'(x) = (x - 2)^2(x + 3)(x - 5)$, how many inflection points does $f$ have?',
        c: '$2$ (at $x = -3$ and $x = 5$ only)',
        d: ['$3$ (at $x = -3, 2, 5$)', '$1$ (at $x = 2$ only)', '$4$'],
        h: 'Check which factors have ODD powers (sign change) vs. EVEN powers (no sign change).',
        e: '$(x - 2)^2 \\ge 0$ does not change sign at $x = 2$, so only $x = -3$ and $x = 5$ are inflection points.',
        diff: 'Standard',
      },
      {
        p: 'Where is $f(x) = x^3 - 3x^2 - 9x + 1$ **concave down**?',
        c: '$(-\\infty, 1)$',
        d: ['$(1, \\infty)$', '$(-1, 3)$', '$(-\\infty, -1)$'],
        h: 'Solve $f\'\'(x) = 6x - 6 < 0$.',
        e: '$6x - 6 < 0 \\implies x < 1$.',
        diff: 'Core',
      },
      {
        p: 'If $f\'$ is **decreasing** on $(a, b)$, then $f$ is ______ on $(a, b)$.',
        c: 'Concave down',
        d: ['Concave up', 'Decreasing', 'Constant'],
        h: 'What is the sign of $(f\')\' = f\'\'$ when $f\'$ is decreasing?',
        e: '$f\'$ decreasing $\\iff f\'\' < 0 \\iff f$ is concave down.',
        diff: 'Core',
      },
    ];
    for (const q of concMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: q.diff,
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Absolute Extrema & Candidates Test (EVT) (20 problems)
  // =========================================================================
  {
    const topic = 'Absolute Extrema (Candidates Test)';

    // 5.1 Cubic on closed interval [a, b] (Packet #22 exact + variations) — 12 problems
    // f(x) = x^3 - 3 k^2 x + d => critical points at x = +-k
    const evtCubics: [number, number, number, number, 'max' | 'min'][] = [
      [1, 1, 0, 3, 'max'],   // Packet #22: x^3 - 3x + 1 on [0, 3] => abs max 19 at x=3
      [1, 1, 0, 3, 'min'],   // Packet #22: abs min -1 at x=1
      [1, 2, -2, 2, 'max'],  // x^3 - 3x + 2 on [-2, 2]: f(-2)=0, f(-1)=4, f(1)=0, f(2)=4 => max 4
      [1, 2, -2, 2, 'min'],  // min 0
      [2, 0, 0, 4, 'max'],   // x^3 - 12x on [0, 4]: f(0)=0, f(2)=-16, f(4)=16 => max 16
      [2, 0, 0, 4, 'min'],   // min -16
      [2, 5, -3, 1, 'max'],  // x^3 - 12x + 5 on [-3, 1]: f(-3)=14, f(-2)=21, f(1)=-6 => max 21
      [2, 5, -3, 1, 'min'],  // min -6
      [1, -4, -3, 2, 'max'], // x^3 - 3x - 4 on [-3, 2]: f(-3)=-22, f(-1)=-2, f(1)=-6, f(2)=-2 => max -2
      [1, -4, -3, 2, 'min'], // min -22
      [3, 1, 0, 4, 'max'],   // x^3 - 27x + 1 on [0, 4]: f(0)=1, f(3)=-53, f(4)=-43 => max 1
      [3, 1, 0, 4, 'min'],   // min -53
    ];
    for (const [k, d, lo, hi, mode] of evtCubics) {
      const f = (x: number) => x * x * x - 3 * k * k * x + d;
      const cands = [lo, hi];
      if (-k > lo && -k < hi) cands.push(-k);
      if (k > lo && k < hi) cands.push(k);
      const vals = cands.map((x) => f(x));
      const ans = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
      const dStr = d === 0 ? '' : d > 0 ? ` + ${d}` : ` - ${Math.abs(d)}`;
      b.num({
        topic,
        sourceRef: 'HH §4.2 • Packet #22',
        difficulty: 'Standard',
        prompt: `Find the **absolute ${mode === 'max' ? 'maximum' : 'minimum'} value** (the $y$-value) of $f(x) = x^3 - ${3 * k * k}x${dStr}$ on the closed interval $[${lo}, ${hi}]$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Solve $f'(x) = 3x^2 - ${3 * k * k} = 0$, keep ONLY critical points inside $[${lo}, ${hi}]$, and test all candidates including endpoints.`,
        explanation: `Critical points of $f$ are $x = \\pm ${k}$. Testing all candidates in $[${lo}, ${hi}]$: ${cands.map((x) => `$f(${x}) = ${f(x)}$`).join(', ')}. The absolute ${mode === 'max' ? 'maximum' : 'minimum'} value is $${ans}$.`,
      });
    }

    // 5.2 Non-cubic closed-interval extrema — 8 problems
    const evtOther: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'Find the **absolute minimum value** of $f(x) = x + \\frac{4}{x}$ on $[1, 5]$.',
        ans: 4,
        disp: '$4$',
        h: 'Critical point: $1 - 4/x^2 = 0 \\implies x = 2 \\in [1, 5]$. Compare $f(1), f(2), f(5)$.',
        e: '$f(1) = 5$, $f(2) = 4$, $f(5) = 5.8$. Absolute minimum value is $4$.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = x + \\frac{4}{x}$ on $[1, 5]$.',
        ans: 5.8,
        disp: '$\\frac{29}{5} = 5.8$',
        h: 'Evaluate $f(1) = 5$, $f(2) = 4$, and $f(5) = 5 + \\frac{4}{5}$.',
        e: 'Comparing endpoints and critical point: $f(5) = 5.8$ is the largest value.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = 2x^2 - 8x + 3$ on $[0, 5]$.',
        ans: 13,
        disp: '$13$',
        h: 'Vertex is at $x = 2$. Compare $f(0), f(2), f(5)$.',
        e: '$f(0) = 3$, $f(2) = -5$, $f(5) = 50 - 40 + 3 = 13$. Absolute max is $13$.',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = x^4 - 2x^2 + 3$ on $[-2, 2]$.',
        ans: 2,
        disp: '$2$',
        h: 'Solve $f\'(x) = 4x(x^2 - 1) = 0 \\implies x = -1, 0, 1$. Test $-2, -1, 0, 1, 2$.',
        e: '$f(\\pm 2) = 11$, $f(0) = 3$, $f(\\pm 1) = 2$. Absolute minimum value is $2$.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = x^4 - 2x^2 + 3$ on $[-2, 2]$.',
        ans: 11,
        disp: '$11$',
        h: 'Compare endpoints $x = \\pm 2$ with critical points $x = 0, \\pm 1$.',
        e: '$f(\\pm 2) = 16 - 8 + 3 = 11$ is the absolute maximum.',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = |x - 3| + 2$ on $[0, 5]$.',
        ans: 2,
        disp: '$2$',
        h: '$x = 3$ is a critical number (corner where $f\'$ DNE)!',
        e: '$f(0) = 5$, $f(3) = 2$, $f(5) = 4$. Absolute minimum is $2$ (at the corner $x = 3$).',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = 6x^{2/3} - 4x$ on $[0, 8]$.',
        ans: 2,
        disp: '$2$',
        h: '$f\'(x) = 4x^{-1/3} - 4 = 0 \\implies x = 1$. Compare $f(0), f(1), f(8)$.',
        e: '$f(0) = 0$, $f(1) = 6 - 4 = 2$, $f(8) = 24 - 32 = -8$. Absolute maximum is $2$.',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = 6x^{2/3} - 4x$ on $[0, 8]$.',
        ans: -8,
        disp: '$-8$',
        h: 'Test $f(0), f(1), f(8)$.',
        e: '$f(0) = 0$, $f(1) = 2$, $f(8) = 6(4) - 32 = -8$. Absolute minimum is $-8$.',
      },
    ];
    for (const q of evtOther) {
      b.num({
        topic,
        sourceRef: 'HH §4.2 • Packet #22',
        difficulty: 'Standard',
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Mean Value Theorem (MVT) & Rolle's Theorem (20 problems)
  // =========================================================================
  {
    const topic = "MVT & Rolle's Theorem";

    // 6.1 Find c satisfying MVT for polynomials/roots/logs (Packet #23, HH §3.10) — 12 problems
    const mvtNum: { p: string; ans: number; disp: string; h: string; e: string; diff: 'Core' | 'Standard' | 'Challenge' }[] = [
      {
        p: 'Find the value $c \\in (0, 2)$ guaranteed by the Mean Value Theorem for $f(x) = x^3 + x - 1$ on $[0, 2]$.',
        ans: (2 * Math.sqrt(3)) / 3,
        disp: '$\\frac{2\\sqrt{3}}{3} \\approx 1.155$',
        h: 'Compute $\\frac{f(2)-f(0)}{2-0} = 5$ and solve $3c^2 + 1 = 5$.',
        e: '$\\frac{9 - (-1)}{2} = 5$. Setting $3c^2 + 1 = 5 \\implies c^2 = \\frac{4}{3} \\implies c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$.',
        diff: 'Standard',
      },
      {
        p: 'Find the value $c \\in (1, 5)$ guaranteed by the Mean Value Theorem for $f(x) = x^2 - 4x + 7$ on $[1, 5]$.',
        ans: 3,
        disp: '$3$',
        h: 'For ANY quadratic on $[a, b]$, MVT always lands at the exact midpoint $c = \\frac{a+b}{2}$!',
        e: '$\\frac{f(5)-f(1)}{4} = \\frac{12-4}{4} = 2$. $f\'(c) = 2c - 4 = 2 \\implies c = 3$.',
        diff: 'Core',
      },
      {
        p: 'Find the value $c \\in (0, 3)$ guaranteed by the MVT for $f(x) = x^3$ on $[0, 3]$.',
        ans: Math.sqrt(3),
        disp: '$\\sqrt{3} \\approx 1.732$',
        h: 'Set $3c^2 = \\frac{27 - 0}{3 - 0} = 9$.',
        e: '$3c^2 = 9 \\implies c^2 = 3 \\implies c = \\sqrt{3} \\approx 1.732$.',
        diff: 'Core',
      },
      {
        p: 'Find the value $c \\in (0, 4)$ guaranteed by the MVT for $f(x) = \\sqrt{x}$ on $[0, 4]$.',
        ans: 1,
        disp: '$1$',
        h: 'Set $\\frac{1}{2\\sqrt{c}} = \\frac{\\sqrt{4} - \\sqrt{0}}{4 - 0} = \\frac{1}{2}$.',
        e: '$\\frac{1}{2\\sqrt{c}} = \\frac{1}{2} \\implies \\sqrt{c} = 1 \\implies c = 1$.',
        diff: 'Core',
      },
      {
        p: 'Find the value $c \\in (1, 9)$ guaranteed by the MVT for $f(x) = \\sqrt{x}$ on $[1, 9]$.',
        ans: 4,
        disp: '$4$',
        h: 'Average slope is $\\frac{3 - 1}{9 - 1} = \\frac{1}{4}$. Solve $\\frac{1}{2\\sqrt{c}} = \\frac{1}{4}$.',
        e: '$2\\sqrt{c} = 4 \\implies \\sqrt{c} = 2 \\implies c = 4$.',
        diff: 'Standard',
      },
      {
        p: 'Find the value $c \\in (1, 4)$ guaranteed by the MVT for $f(x) = \\frac{1}{x}$ on $[1, 4]$.',
        ans: 2,
        disp: '$2$',
        h: 'Average slope is $\\frac{1/4 - 1}{4 - 1} = -\\frac{1}{4}$. Solve $-\\frac{1}{c^2} = -\\frac{1}{4}$.',
        e: '$c^2 = 4 \\implies c = 2 \\in (1, 4)$ (the geometric mean $\\sqrt{1\\cdot 4}$!).',
        diff: 'Standard',
      },
      {
        p: 'Find the value $c \\in (1, 9)$ guaranteed by the MVT for $f(x) = \\frac{6}{x}$ on $[1, 9]$.',
        ans: 3,
        disp: '$3$',
        h: 'Solve $-\\frac{6}{c^2} = \\frac{6/9 - 6}{8} = -\\frac{2}{3}$.',
        e: '$c^2 = 9 \\implies c = 3 \\in (1, 9)$.',
        diff: 'Standard',
      },
      {
        p: 'Find the value $c \\in (1, e)$ guaranteed by the MVT for $f(x) = \\ln x$ on $[1, e]$.',
        ans: Math.E - 1,
        disp: '$e - 1 \\approx 1.718$',
        h: 'Solve $\\frac{1}{c} = \\frac{\\ln e - \\ln 1}{e - 1} = \\frac{1}{e - 1}$.',
        e: '$\\frac{1}{c} = \\frac{1}{e - 1} \\implies c = e - 1 \\approx 1.718$.',
        diff: 'Standard',
      },
      {
        p: 'Find the value $c \\in (0, 2)$ guaranteed by the MVT for $f(x) = e^x$ on $[0, 2]$.',
        ans: Math.log((Math.E * Math.E - 1) / 2),
        disp: '$\\ln\\left(\\frac{e^2 - 1}{2}\\right) \\approx 1.161$',
        h: 'Set $e^c = \\frac{e^2 - 1}{2}$ and take $\\ln$ of both sides.',
        e: '$c = \\ln\\left(\\frac{e^2 - 1}{2}\\right) \\approx 1.161$.',
        diff: 'Challenge',
      },
      {
        p: 'Find the value $c \\in (0, 6)$ guaranteed by **Rolle\'s Theorem** for $f(x) = x^2 - 6x + 5$ on $[0, 6]$.',
        ans: 3,
        disp: '$3$',
        h: 'Notice $f(0) = f(6) = 5$, so Rolle\'s Theorem guarantees $f\'(c) = 0$.',
        e: '$f\'(c) = 2c - 6 = 0 \\implies c = 3$.',
        diff: 'Core',
      },
      {
        p: 'Find the value $c \\in (-2, 4)$ guaranteed by the MVT for $f(x) = 3x^2 - 5x + 1$ on $[-2, 4]$.',
        ans: 1,
        disp: '$1$',
        h: 'For any quadratic on $[a, b]$, MVT gives $c = \\frac{a+b}{2}$. Verify with $f\'(c) = 6c - 5$!',
        e: '$\\frac{f(4)-f(-2)}{6} = \\frac{29 - 23}{6} = 1$. Setting $6c - 5 = 1 \\implies c = 1$.',
        diff: 'Core',
      },
      {
        p: 'A car travels $130$ miles along a toll road in exactly $2$ hours. By the MVT, at some instant during the trip the speedometer MUST read at least how many mph?',
        ans: 65,
        disp: '$65$ mph',
        h: 'Average velocity is $\\frac{130}{2}$. MVT guarantees instantaneous velocity equals average velocity.',
        e: 'Since position is continuous and differentiable, MVT guarantees some time $c$ with $v(c) = \\frac{130}{2} = 65\\text{ mph}$.',
        diff: 'Core',
      },
    ];
    for (const q of mvtNum) {
      b.num({
        topic,
        sourceRef: 'HH §3.10 • Packet #23',
        difficulty: q.diff,
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        tolerance: 0.02,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6.2 MVT hypothesis traps & inequality consequences — 8 problems
    const mvtMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Why does the Mean Value Theorem NOT apply to $f(x) = |x - 2|$ on $[0, 4]$?',
        c: '$f$ is not differentiable at $x = 2 \\in (0, 4)$',
        d: [
          '$f$ is not continuous at $x = 2$',
          '$f(0) = f(4)$, which violates MVT',
          'MVT never applies to intervals containing $0$',
        ],
        h: 'Check BOTH hypotheses: continuous on $[a,b]$ AND differentiable on $(a,b)$.',
        e: '$|x-2|$ is continuous on $[0, 4]$, but has a sharp corner at $x = 2$, failing differentiability on $(0, 4)$.',
      },
      {
        p: 'Why does the Mean Value Theorem NOT apply to $f(x) = \\frac{1}{x - 1}$ on $[0, 3]$?',
        c: '$f$ is discontinuous (and undefined) at $x = 1 \\in [0, 3]$',
        d: [
          '$f\'(x) < 0$ everywhere',
          '$f(0)$ is negative',
          'MVT only applies to polynomials',
        ],
        h: 'Is $x = 1$ inside $[0, 3]$?',
        e: 'A vertical asymptote at $x = 1$ violates continuity on $[0, 3]$.',
      },
      {
        p: 'Suppose $f$ is differentiable everywhere, $f(1) = 4$, and $f\'(x) \\ge 3$ for all $x \\in [1, 5]$. By the MVT, what is the SMALLEST possible value of $f(5)$?',
        c: '$16$',
        d: ['$12$', '$7$', '$19$'],
        h: 'By MVT, $\\frac{f(5) - f(1)}{5 - 1} = f\'(c) \\ge 3$.',
        e: '$f(5) - 4 = 4 f\'(c) \\ge 4(3) = 12 \\implies f(5) \\ge 16$.',
      },
      {
        p: 'Suppose $f$ is differentiable everywhere, $f(0) = 10$, and $|f\'(x)| \\le 2$ for all $x$. What is the MAXIMUM possible value of $f(3)$?',
        c: '$16$',
        d: ['$12$', '$6$', '$20$'],
        h: '$f(3) - f(0) = 3 f\'(c) \\le 3(2)$.',
        e: '$f(3) \\le 10 + 3(2) = 16$.',
      },
      {
        p: 'Does $f(x) = x^{2/3}$ satisfy the hypotheses of Rolle\'s Theorem on $[-1, 1]$?',
        c: 'No, because $f\'(0)$ does not exist ($0 \\in (-1, 1)$)',
        d: [
          'Yes, because $f(-1) = f(1) = 1$',
          'No, because $f$ is discontinuous at $x = 0$',
          'Yes, with $c = 0$',
        ],
        h: 'Check $f\'(x) = \\frac{2}{3x^{1/3}}$ at $x = 0$.',
        e: 'Even though $f(-1) = f(1) = 1$ and $f$ is continuous, $f$ has a cusp at $x = 0$, failing differentiability on $(-1, 1)$.',
      },
      {
        p: 'If $f\'(x) = 0$ for every $x$ in an open interval $(a, b)$, what does the MVT prove about $f$ on $(a, b)$?',
        c: '$f(x)$ must be constant on $(a, b)$',
        d: ['$f(x) = 0$ everywhere', '$f$ has infinitely many extrema', '$f$ is linear with nonzero slope'],
        h: 'For any $x_1, x_2 \\in (a,b)$, $f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) = 0$.',
        e: 'Zero derivative throughout an interval guarantees $f(x_2) = f(x_1)$ for all points in the interval.',
      },
      {
        p: 'Does $f(x) = \\sqrt{x}$ satisfy the MVT hypotheses on $[0, 4]$ even though $f\'(0)$ is undefined?',
        c: 'Yes! MVT only requires differentiability on the OPEN interval $(0, 4)$ and continuity on $[0, 4]$',
        d: [
          'No, because $f\'(0)$ DNE',
          'No, because $\\sqrt{x}$ is not defined for $x < 0$',
          'Only if $f(0) = f(4)$',
        ],
        h: 'Notice the parentheses vs. brackets in MVT: continuous on $[a,b]$, differentiable on $(a,b)$!',
        e: 'Endpoint differentiability is NOT required by MVT! $\\sqrt{x}$ is continuous on $[0,4]$ and differentiable on $(0,4)$, so MVT holds (with $c = 1$).',
      },
      {
        p: 'A differentiable function $g$ has $g(2) = 5$ and $g(6) = 17$. Which conclusion is GUARANTEED by MVT?',
        c: 'There exists $c \\in (2, 6)$ such that $g\'(c) = 3$',
        d: [
          'There exists $c \\in (2, 6)$ such that $g\'(c) = 0$',
          'There exists $c \\in (2, 6)$ such that $g\'\'(c) = 3$',
          '$g\'(4) = 3$',
        ],
        h: 'Compute $\\frac{g(6) - g(2)}{6 - 2}$.',
        e: '$\\frac{17 - 5}{6 - 2} = \\frac{12}{4} = 3$, so MVT guarantees some $c \\in (2, 6)$ with $g\'(c) = 3$.',
      },
    ];
    for (const q of mvtMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.10 • Packet #23',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 7: Reading f' and f'' Graphs & Tables (18 problems)
  // =========================================================================
  {
    const topic = "Reading f' & f'' Graphs";

    const graphMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'You are looking at the graph of **$f\'(x)$** (NOT $f$). Where does $f$ have a **local maximum**?',
        c: 'Where the graph of $f\'$ crosses the $x$-axis from **above** ($+$) to **below** ($-$)',
        d: [
          'Where the graph of $f\'$ reaches a peak (highest point)',
          'Where the graph of $f\'$ crosses the $x$-axis from below ($-$) to above ($+$)',
          'Where $f\'$ is positive everywhere',
        ],
        h: 'Local max of $f$ means $f$ goes from increasing ($f\'>0$) to decreasing ($f\'<0$).',
        e: 'A sign change of $f\'$ from $+$ to $-$ (crossing the $x$-axis downward) corresponds to a local maximum of $f$.',
      },
      {
        p: 'You are looking at the graph of **$f\'(x)$**. Where does $f$ have an **inflection point**?',
        c: 'Where the graph of $f\'$ has a local maximum or local minimum (changes from increasing to decreasing or vice versa)',
        d: [
          'Where the graph of $f\'$ crosses the $x$-axis',
          'Where $f\'(x) > 0$',
          'Where $f\'(x)$ is linear',
        ],
        h: 'Inflection point of $f$ $\\iff$ $f\'\'$ changes sign $\\iff$ the slope of $f\'$ changes sign!',
        e: 'Peaks and valleys of $f\'$ are where $f\'\'$ changes sign, giving inflection points of $f$.',
      },
      {
        p: 'Suppose $f\'(x) > 0$ on $(0, 5)$ and $f\'$ reaches its highest value at $x = 3$. What is true about $f$ at $x = 3$?',
        c: '$f$ is increasing most steeply at $x = 3$ (inflection point of $f$)',
        d: [
          '$f$ has a local maximum at $x = 3$',
          '$f$ has a horizontal tangent at $x = 3$',
          '$f$ changes from increasing to decreasing at $x = 3$',
        ],
        h: 'A peak of $f\'$ means maximum slope of $f$, NOT maximum height of $f$!',
        e: 'Because $f\'(3)$ is a local max of $f\'$, $f$ has its steepest upward slope and an inflection point at $x = 3$.',
      },
      {
        p: 'Suppose $f$ is continuous on $[0, 6]$ and $f\'(x) < 0$ for all $x \\in (0, 6)$. Where does $f$ attain its **absolute maximum** on $[0, 6]$?',
        c: 'At the left endpoint $x = 0$',
        d: ['At the right endpoint $x = 6$', 'At $x = 3$', 'There is no absolute maximum'],
        h: 'If $f$ goes strictly downhill from $0$ to $6$, where is it highest?',
        e: 'Since $f$ decreases throughout $[0, 6]$, its highest point is at the start $x = 0$.',
      },
      {
        p: 'Suppose $f\'$ is negative on $(0, 2)$ and positive on $(2, 6)$, with $\\int_0^2 |f\'| = 5$ and $\\int_2^6 f\' = 9$. Where does $f$ attain its **absolute maximum** on $[0, 6]$?',
        c: 'At $x = 6$',
        d: ['At $x = 0$', 'At $x = 2$', 'At $x = 4$'],
        h: '$f$ drops by $5$ from $x=0$ to $x=2$, then rises by $9$ from $x=2$ to $x=6$.',
        e: 'Net change $f(6) - f(0) = -5 + 9 = +4 > 0$, so $f(6) > f(0) > f(2)$. Absolute max is at $x = 6$.',
      },
      {
        p: 'If $f(x)$ is concave UP on $(a, b)$, what must be true about the graph of $f\'(x)$ on $(a, b)$?',
        c: 'The graph of $f\'$ is **increasing** on $(a, b)$',
        d: [
          'The graph of $f\'$ is above the $x$-axis on $(a, b)$',
          'The graph of $f\'$ is concave up on $(a, b)$',
          'The graph of $f\'$ is decreasing on $(a, b)$',
        ],
        h: '$f$ concave up $\\iff f\'\' > 0 \\iff (f\')\' > 0$.',
        e: 'Positive second derivative means $f\'$ has positive slope, so $f\'$ is increasing.',
      },
      {
        p: 'Suppose $f(2) = 1$, $f\'(2) = -3$, and $f\'\'(x) > 0$ for all $x$. Which could be the value of $f(3)$?',
        c: '$-1.5$ (must be strictly greater than the tangent line value $1 - 3(1) = -2$)',
        d: ['$-2$', '$-3$', '$-5$'],
        h: 'Concave up means the curve bends **above** its tangent line $L(x) = 1 - 3(x - 2)$.',
        e: 'Tangent line predicts $L(3) = -2$; since $f\'\' > 0$, the true graph stays strictly above the tangent line, so $f(3) > -2$.',
      },
      {
        p: 'You are shown three curves: a cubic, a parabola, and a line. Which is $f$, which is $f\'$, and which is $f\'\'$?',
        c: '$f$ is the cubic, $f\'$ is the parabola, $f\'\'$ is the line',
        d: [
          '$f$ is the line, $f\'$ is the parabola, $f\'\'$ is the cubic',
          '$f$ is the parabola, $f\'$ is the cubic, $f\'\'$ is the line',
          '$f$ is the cubic, $f\'$ is the line, $f\'\'$ is the parabola',
        ],
        h: 'Each derivative of a polynomial lowers its degree by $1$.',
        e: 'Degree $3 \\to$ degree $2 \\to$ degree $1$.',
      },
      {
        p: 'If the graph of $f\'$ lies completely **below** the $x$-axis on $(1, 5)$ and is **rising** (sloping upward) on $(1, 5)$, how does $f$ look on $(1, 5)$?',
        c: 'Decreasing and concave up',
        d: ['Increasing and concave down', 'Decreasing and concave down', 'Increasing and concave up'],
        h: '$f\' < 0$ gives decreasing; $f\'$ rising gives $f\'\' > 0$ (concave up).',
        e: 'Below the axis ($f\' < 0$) $\\implies$ decreasing; rising ($f\'\' > 0$) $\\implies$ concave up.',
      },
      {
        p: 'If the graph of $f\'$ lies **above** the $x$-axis on $(2, 7)$ and is **falling** (sloping downward) on $(2, 7)$, how does $f$ look on $(2, 7)$?',
        c: 'Increasing and concave down',
        d: ['Decreasing and concave down', 'Increasing and concave up', 'Decreasing and concave up'],
        h: '$f\' > 0$ gives increasing; $f\'$ falling gives $f\'\' < 0$ (concave down).',
        e: 'Above the axis ($f\' > 0$) $\\implies$ increasing; falling ($f\'\' < 0$) $\\implies$ concave down.',
      },
      {
        p: 'Suppose $f\'$ is continuous and has zeros ONLY at $x = -2, 1, 4$, with $f\'(-3) = 2$, $f\'(0) = -1$, $f\'(2) = -3$, $f\'(5) = 4$. Where does $f$ have a **local minimum**?',
        c: '$x = 4$',
        d: ['$x = -2$', '$x = 1$', 'Both $x = 1$ and $x = 4$'],
        h: 'Trace the signs of $f\'$: $+, -, -, +$. Local min occurs at $- \\to +$.',
        e: 'At $x = -2$: $+ \\to -$ (local max). At $x = 1$: $- \\to -$ (neither). At $x = 4$: $- \\to +$ (local min).',
      },
      {
        p: 'In the same sign pattern ($f\'$ has signs $+, -, -, +$ separated by $-2, 1, 4$), what occurs at $x = 1$?',
        c: 'Neither a local max nor a local min (horizontal inflection point)',
        d: ['Local minimum', 'Local maximum', 'Vertical asymptote'],
        h: '$f\'$ stays negative on both sides of $x = 1$.',
        e: 'Because $f\'$ touches $0$ at $x = 1$ without changing sign, $f$ has no local extremum there.',
      },
    ];
    for (const q of graphMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §2.3, §4.1',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6 table-based f' / f'' sign-reading problems
    const signTable = {
      headers: ['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$', '$3$'],
      rows: [
        ["$f'(x)$", '$3$', '$0$', '$-4$', '$0$', '$2$', '$5$'],
        ["$f''(x)$", '$-5$', '$-3$', '$0$', '$4$', '$3$', '$1$'],
      ],
    };
    const tabQs: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Based on the table of continuous $f\'$ and $f\'\'$ below, what occurs at $x = -1$?',
        c: 'Local maximum of $f$',
        d: ['Local minimum of $f$', 'Inflection point of $f$', 'Discontinuity of $f$'],
        h: 'Check $f\'(-1) = 0$ and $f\'\'(-1) = -3 < 0$.',
        e: 'By the Second Derivative Test (and sign change $+ \\to -$ of $f\'$), $x = -1$ is a local maximum.',
      },
      {
        p: 'Based on the same table below, what occurs at $x = 1$?',
        c: 'Local minimum of $f$',
        d: ['Local maximum of $f$', 'Inflection point of $f$', 'Neither max nor min'],
        h: 'Check $f\'(1) = 0$ and $f\'\'(1) = 4 > 0$.',
        e: '$f\'(1) = 0$ and $f\'\'(1) = 4 > 0$ gives a local minimum at $x = 1$.',
      },
      {
        p: 'Based on the table below, at which $x$-value does $f$ have an **inflection point**?',
        c: '$x = 0$',
        d: ['$x = -1$', '$x = 1$', '$x = 2$'],
        h: 'Look for where $f\'\'(x)$ changes sign.',
        e: '$f\'\'$ changes from negative ($-3$ at $x=-1$) through $0$ at $x=0$ to positive ($4$ at $x=1$), so $x = 0$ is an inflection point.',
      },
      {
        p: 'Based on the table below, how does $f$ behave at $x = 2$?',
        c: 'Increasing and concave up',
        d: ['Decreasing and concave up', 'Increasing and concave down', 'Decreasing and concave down'],
        h: 'Read the signs of $f\'(2) = 2$ and $f\'\'(2) = 3$.',
        e: 'Both $f\'(2) > 0$ and $f\'\'(2) > 0$, so $f$ is increasing and concave up.',
      },
      {
        p: 'Based on the table below, how does $f$ behave at $x = -2$?',
        c: 'Increasing and concave down',
        d: ['Decreasing and concave down', 'Increasing and concave up', 'Decreasing and concave up'],
        h: 'Read $f\'(-2) = 3 > 0$ and $f\'\'(-2) = -5 < 0$.',
        e: '$f\'(-2) > 0$ (increasing) and $f\'\'(-2) < 0$ (concave down).',
      },
      {
        p: 'Based on the table below, on which interval is $f$ guaranteed to be **decreasing**?',
        c: '$(-1, 1)$',
        d: ['$(-2, -1)$', '$(1, 3)$', '$(0, 3)$'],
        h: 'Look where $f\'(x) < 0$.',
        e: '$f\'$ is negative between its zeros $x = -1$ and $x = 1$, so $f$ decreases on $(-1, 1)$.',
      },
    ];
    for (const q of tabQs) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: q.p,
        table: signTable,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Families of Functions & Parameters (HH §4.4) (14 problems)
  // =========================================================================
  {
    const topic = 'Families of Functions (HH §4.4)';

    // 8.1 Find parameter a so f(x) = x^3 - a x has critical point at x = r => a = 3 r^2 — 4 problems
    for (const r of [2, 3, 4, 5]) {
      const aAns = 3 * r * r;
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Standard',
        prompt: `Consider the family $f(x) = x^3 - ax$ ($a > 0$). Find the value of the parameter $a$ so that $f$ has a local minimum at $x = ${r}$.`,
        answer: aAns,
        display: `$a = ${aAns}$`,
        hint: `Compute $f'(x) = 3x^2 - a$ and set $f'(${r}) = 0$.`,
        explanation: `$f'(${r}) = 3(${r})^2 - a = 0 \\implies a = ${aAns}$ (and $f''(${r}) = ${6 * r} > 0$ confirms a local min).`,
      });
    }

    // 8.2 Find parameter k so f(x) = x^2 + k/x has local min at x = r => k = 2 r^3 — 4 problems
    for (const r of [1, 2, 3, 4]) {
      const kAns = 2 * r * r * r;
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Standard',
        prompt: `For the family $f(x) = x^2 + \\frac{k}{x}$ ($x > 0$), find the parameter $k$ that places the local minimum at $x = ${r}$.`,
        answer: kAns,
        display: `$k = ${kAns}$`,
        hint: `Set $f'(x) = 2x - \\frac{k}{x^2} = 0$ at $x = ${r}$.`,
        explanation: `$2(${r}) - \\frac{k}{${r}^2} = 0 \\implies k = 2(${r})^3 = ${kAns}$.`,
      });
    }

    // 8.3 Surge function f(t) = a t e^(-b t) (HH §4.4 signature!) — 6 problems
    for (const [bParam, ask] of [[0.2, 'max'], [0.5, 'max'], [0.25, 'inf'], [0.5, 'inf'], [2, 'max'], [4, 'inf']] as [number, 'max' | 'inf'][]) {
      const ans = ask === 'max' ? 1 / bParam : 2 / bParam;
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Challenge',
        prompt: `A drug concentration follows the surge curve $C(t) = 10t e^{-${bParam}t}$ ($t \\ge 0$). Find the time $t$ of the **${ask === 'max' ? 'maximum concentration' : 'inflection point'}**.`,
        answer: ans,
        display: `$t = ${fmtDec(ans, 2)}$`,
        hint:
          ask === 'max'
            ? `For $t e^{-bt}$, $C'(t) = 10(1 - bt)e^{-bt} = 0 \\implies t = \\frac{1}{b}$.`
            : `For $t e^{-bt}$, $C''(t) = 10b(bt - 2)e^{-bt} = 0 \\implies t = \\frac{2}{b}$.`,
        explanation:
          ask === 'max'
            ? `$C'(t) = 10(1 - ${bParam}t)e^{-${bParam}t} = 0 \\implies t = \\frac{1}{${bParam}} = ${fmtDec(ans, 2)}$.`
            : `$C''(t) = 10(${bParam})(${bParam}t - 2)e^{-${bParam}t} = 0 \\implies t = \\frac{2}{${bParam}} = ${fmtDec(ans, 2)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Theorem Synthesis (IVT, EVT, Rolle, MVT) (12 problems)
  // =========================================================================
  {
    const topic = 'Theorem Synthesis (IVT/EVT/MVT)';

    const thmTable = {
      headers: ['$x$', '$0$', '$2$', '$5$', '$8$'],
      rows: [['$f(x)$', '$-3$', '$4$', '$4$', '$10$']],
    };
    const synthMcq: { p: string; c: string; d: string[]; h: string; e: string; withTable?: boolean }[] = [
      {
        p: 'Let $f$ be twice-differentiable with values given below. Which theorem guarantees $f(c) = 0$ for some $c \\in (0, 2)$?',
        c: 'Intermediate Value Theorem (IVT)',
        d: ['Mean Value Theorem (MVT)', 'Rolle\'s Theorem', 'Extreme Value Theorem (EVT)'],
        h: 'Guaranteeing a specific output $y$-value ($f(c) = 0$) uses IVT.',
        e: 'Since $f$ is continuous and $f(0) = -3 < 0 < 4 = f(2)$, IVT guarantees a root in $(0, 2)$.',
        withTable: true,
      },
      {
        p: 'Using the same twice-differentiable function below, which theorem guarantees $f\'(c) = 0$ for some $c \\in (2, 5)$?',
        c: 'Rolle\'s Theorem (special case of MVT since $f(2) = f(5) = 4$)',
        d: ['Intermediate Value Theorem (IVT)', 'Squeeze Theorem', 'L\'Hôpital\'s Rule'],
        h: 'Notice $f(2) = 4 = f(5)$!',
        e: 'Since $f$ is differentiable and $f(2) = f(5) = 4$, Rolle\'s Theorem guarantees $f\'(c) = 0$ for some $c \\in (2, 5)$.',
        withTable: true,
      },
      {
        p: 'Using the table below, which value of $f\'(c)$ is guaranteed for some $c \\in (5, 8)$ by the MVT?',
        c: '$f\'(c) = 2$',
        d: ['$f\'(c) = 6$', '$f\'(c) = 3$', '$f\'(c) = 0$'],
        h: 'Compute $\\frac{f(8) - f(5)}{8 - 5}$.',
        e: '$\\frac{10 - 4}{8 - 5} = \\frac{6}{3} = 2$, so MVT guarantees $f\'(c) = 2$ for some $c \\in (5, 8)$.',
        withTable: true,
      },
      {
        p: 'Using the table below, what value of $f\'(c)$ is guaranteed on $(0, 8)$ by MVT?',
        c: '$f\'(c) = \\frac{13}{8}$',
        d: ['$f\'(c) = \\frac{7}{8}$', '$f\'(c) = \\frac{10}{8}$', '$f\'(c) = 13$'],
        h: 'Compute $\\frac{f(8) - f(0)}{8 - 0}$.',
        e: '$\\frac{10 - (-3)}{8 - 0} = \\frac{13}{8}$.',
        withTable: true,
      },
      {
        p: 'Which theorem guarantees that EVERY continuous function on a closed bounded interval $[a, b]$ achieves both an absolute maximum and an absolute minimum?',
        c: 'Extreme Value Theorem (EVT)',
        d: ['Mean Value Theorem (MVT)', 'Intermediate Value Theorem (IVT)', 'Fundamental Theorem of Calculus'],
        h: 'Think of the word "Extreme" (max and min).',
        e: 'The Extreme Value Theorem guarantees global max and min on closed intervals $[a,b]$ whenever $f$ is continuous.',
      },
      {
        p: 'Why can $f(x) = \\frac{1}{x}$ fail to have an absolute maximum on the OPEN interval $(0, 1)$ without violating EVT?',
        c: '$(0, 1)$ is not a closed interval (missing the endpoint $0$, where $f \\to \\infty$)',
        d: ['$f$ is not differentiable on $(0, 1)$', '$f$ is negative on $(0, 1)$', 'EVT only applies to polynomials'],
        h: 'EVT requires BOTH continuity AND a **closed** interval $[a, b]$.',
        e: 'Open intervals do not satisfy the closed-interval hypothesis of EVT.',
      },
      {
        p: 'If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, and $f\'(x) = 0$ has NO solutions in $(a, b)$, then $f$ can have at most how many roots in $[a, b]$?',
        c: 'At most $1$ root (by Rolle\'s Theorem)',
        d: ['At most $2$ roots', 'Infinitely many roots', 'Always $0$ roots'],
        h: 'What would Rolle\'s Theorem force if $f$ had TWO distinct roots?',
        e: 'Two distinct roots $r_1 < r_2$ would force some $c \\in (r_1, r_2)$ with $f\'(c) = 0$ by Rolle\'s Theorem — contradiction!',
      },
      {
        p: 'Suppose $f\'(1) = 4$ and $f\'(5) = 4$, and $f$ is twice-differentiable. Which conclusion is guaranteed on $(1, 5)$?',
        c: 'There exists $c \\in (1, 5)$ such that $f\'\'(c) = 0$ (Rolle\'s Theorem applied to $f\'$)',
        d: [
          'There exists $c \\in (1, 5)$ such that $f\'(c) = 0$',
          'There exists $c \\in (1, 5)$ such that $f(c) = 4$',
          '$f(5) - f(1) = 16$',
        ],
        h: 'Apply Rolle\'s Theorem to the function $g(x) = f\'(x)$!',
        e: 'Since $f\'$ is differentiable and $f\'(1) = f\'(5) = 4$, Rolle\'s Theorem applied to $f\'$ guarantees $f\'\'(c) = 0$ for some $c \\in (1, 5)$.',
      },
      {
        p: 'Which hypothesis is REQUIRED for MVT that is NOT required for IVT or EVT?',
        c: 'Differentiability on the open interval $(a, b)$',
        d: [
          'Continuity on the closed interval $[a, b]$',
          'Positivity of $f(a)$',
          'Having $f(a) = f(b)$',
        ],
        h: 'IVT and EVT only need continuity; MVT needs smoothness inside $(a,b)$ too.',
        e: 'MVT requires continuity on $[a,b]$ AND differentiability on $(a,b)$.',
      },
      {
        p: 'If $f(x) = x^3 + 2x + 1$, how many real roots does $f(x) = 0$ have?',
        c: 'Exactly $1$ real root (IVT gives at least one; $f\'(x) = 3x^2 + 2 > 0$ forbids more than one)',
        d: ['Exactly $3$ real roots', '$0$ real roots', 'Exactly $2$ real roots'],
        h: 'Combine IVT ($f(-1) = -2 < 0 < 1 = f(0)$) with Rolle\'s Theorem ($f\' > 0$ everywhere).',
        e: 'IVT guarantees a root in $(-1, 0)$, and since $f\'(x) = 3x^2 + 2 > 0$ everywhere, $f$ is strictly increasing so it crosses the $x$-axis only once.',
      },
      {
        p: 'If $g\'(x) = f\'(x)$ for all $x \\in \\mathbb{R}$, what does the MVT guarantee about $g(x)$ and $f(x)$?',
        c: '$g(x) = f(x) + C$ for some constant $C$',
        d: ['$g(x) = f(x)$ identically', '$g(0) = f(0)$', '$g(x) = C \\cdot f(x)$'],
        h: 'Consider $h(x) = g(x) - f(x)$, which has $h\'(x) = 0$ everywhere.',
        e: 'Since $(g - f)\'(x) = 0$ everywhere, $g(x) - f(x)$ must be a constant $C$.',
      },
      {
        p: 'To prove a continuous function $f$ has an absolute minimum on an OPEN interval $(0, \\infty)$ when it has a SINGLE critical point $c > 0$, what suffices?',
        c: 'Show $f\'(x) < 0$ for all $x < c$ and $f\'(x) > 0$ for all $x > c$ (or $f\'\'(x) > 0$ for all $x > 0$)',
        d: [
          'Show only that $f\'(c) = 0$',
          'Check $f(0)$ and $f(\\infty)$ only',
          'Apply Rolle\'s Theorem',
        ],
        h: 'Remember EVT does NOT apply to open intervals, so global sign analysis of $f\'$ or $f\'\'$ is needed!',
        e: 'If $f$ decreases everywhere to the left of $c$ and increases everywhere to the right of $c$ (or is globally concave up), then $c$ is the global minimum.',
      },
    ];
    for (const q of synthMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7, §3.10, §4.2',
        difficulty: 'Standard',
        prompt: q.p,
        table: q.withTable ? thmTable : undefined,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  return b.build();
}
