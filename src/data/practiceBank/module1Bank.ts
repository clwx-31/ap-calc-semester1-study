import type { PracticeBankProblem } from '../../types/study';
import {
  BankBuilder,
  fmtDec,
  fmtFrac,
  fmtLinear,
  fmtQuad,
  fmtShift,
} from './helpers';

export function buildModule1Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-1', 'm1-b');

  // =========================================================================
  // TOPIC 1: Avg & Inst Rate of Change (18 problems)
  // =========================================================================
  {
    const topic = 'Avg & Inst Rate of Change';

    // 1.1 Quadratic projectile average velocity (Packet #2, HH §2.1) — 8 problems
    const projCases: [number, number, number, number, string][] = [
      [58, 0.83, 1, 2, 'Core'],
      [58, 0.83, 1, 1.5, 'Core'],
      [58, 0.83, 1, 1.1, 'Standard'],
      [80, 16, 1, 3, 'Core'],
      [64, 16, 0.5, 2, 'Standard'],
      [40, 4.9, 1, 2, 'Standard'],
      [96, 16, 2, 4, 'Standard'],
      [50, 5, 1, 1.2, 'Challenge'],
    ];
    for (const [v0, g, t1, t2, diff] of projCases) {
      const h = (t: number) => v0 * t - g * t * t;
      const avg = (h(t2) - h(t1)) / (t2 - t1);
      b.num({
        topic,
        sourceRef: 'HH §2.1 • Packet #2',
        difficulty: diff as 'Core' | 'Standard' | 'Challenge',
        prompt: `A projectile's height is modeled by $h(t) = ${v0}t - ${g}t^2$. Compute the average velocity over the interval $[${t1}, ${t2}]$.`,
        answer: avg,
        display: `$${fmtDec(avg, 3)}$`,
        tolerance: 0.02,
        unitHint: 'Round to 3 decimal places if needed',
        hint: `Compute $\\frac{h(${t2}) - h(${t1})}{${t2} - ${t1}}$, or simplify to $${v0} - ${g}(t_1 + t_2)$.`,
        explanation: `$h(${t2}) = ${fmtDec(h(t2), 4)}$ and $h(${t1}) = ${fmtDec(h(t1), 4)}$. Therefore, $\\frac{h(${t2}) - h(${t1})}{${t2} - ${t1}} = ${v0} - ${g}(${t1} + ${t2}) = ${fmtDec(avg, 3)}$.`,
      });
    }

    // 1.2 Tabular average rate & symmetric difference quotient (Packet #3 & #10, HH §1.1, §2.1) — 6 problems
    const tabCases: {
      vals: number[];
      idxA: number;
      idxB: number;
      mode: 'avg' | 'sym';
      unit: string;
      ctx: string;
      diff: 'Core' | 'Standard' | 'Challenge';
    }[] = [
      { vals: [0, 10, 32, 70, 119, 178], idxA: 2, idxB: 4, mode: 'avg', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Core' },
      { vals: [0, 10, 32, 70, 119, 178], idxA: 2, idxB: 5, mode: 'avg', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Core' },
      { vals: [0, 10, 32, 70, 119, 178], idxA: 1, idxB: 3, mode: 'sym', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Standard' },
      { vals: [4, 15, 34, 61, 96, 139], idxA: 2, idxB: 4, mode: 'sym', unit: 'm/s', ctx: 'runner distance $s(t)$ (m)', diff: 'Standard' },
      { vals: [120, 138, 162, 195, 236, 285], idxA: 1, idxB: 4, mode: 'avg', unit: 'gal/min', ctx: 'tank volume $V(t)$ (gal)', diff: 'Core' },
      { vals: [120, 138, 162, 195, 236, 285], idxA: 2, idxB: 4, mode: 'sym', unit: 'gal/min', ctx: 'tank volume $V(t)$ (gal)', diff: 'Standard' },
    ];
    for (const tc of tabCases) {
      const ans = (tc.vals[tc.idxB] - tc.vals[tc.idxA]) / (tc.idxB - tc.idxA);
      const mid = (tc.idxA + tc.idxB) / 2;
      const prompt =
        tc.mode === 'avg'
          ? `Using the table of ${tc.ctx}, find the average rate of change over $[${tc.idxA}, ${tc.idxB}]$ (in ${tc.unit}).`
          : `Using the table of ${tc.ctx}, estimate the instantaneous rate of change at $t = ${mid}$ using the symmetric difference quotient on $[${tc.idxA}, ${tc.idxB}]$ (in ${tc.unit}).`;
      b.num({
        topic,
        sourceRef: 'HH §2.1 • Packet #3 & #10',
        difficulty: tc.diff,
        prompt,
        table: {
          headers: ['$t$', '0', '1', '2', '3', '4', '5'],
          rows: [['Value', ...tc.vals.map(String)]],
        },
        answer: ans,
        display: `$${fmtFrac(tc.vals[tc.idxB] - tc.vals[tc.idxA], tc.idxB - tc.idxA)} \\approx ${fmtDec(ans, 3)}$`,
        tolerance: 0.02,
        unitHint: `Value in ${tc.unit}`,
        hint: `Compute $\\frac{f(${tc.idxB}) - f(${tc.idxA})}{${tc.idxB} - ${tc.idxA}}$.`,
        explanation: `$\\frac{${tc.vals[tc.idxB]} - ${tc.vals[tc.idxA]}}{${tc.idxB} - ${tc.idxA}} = \\frac{${tc.vals[tc.idxB] - tc.vals[tc.idxA]}}{${tc.idxB - tc.idxA}} = ${fmtDec(ans, 3)}\\text{ ${tc.unit}}$.`,
      });
    }

    // 1.3 Population scaling & HH §1.1–1.4 conceptual rate problems — 4 problems
    const popTables: [number[], number, number][] = [
      [[793, 820, 839, 874], 1, 2],
      [[410, 445, 490, 524], 0, 2],
    ];
    for (const [P, i1, i2] of popTables) {
      const years = [1991, 1993, 1995, 1997];
      const rateThousands = (P[i2] - P[i1]) / (years[i2] - years[i1]);
      const ratePeople = rateThousands * 1000;
      b.num({
        topic,
        sourceRef: 'HH §1.1 • Packet #10',
        difficulty: 'Standard',
        prompt: `A city's population $P$ (in **thousands**) is listed below. Find the average rate of growth over $[${years[i1]}, ${years[i2]}]$ in **people per year**.`,
        table: {
          headers: ['Year', ...years.map(String)],
          rows: [['$P$ (thousands)', ...P.map(String)]],
        },
        answer: ratePeople,
        display: `$${ratePeople}$ people/yr`,
        tolerance: 1,
        unitHint: 'Enter in people/year (multiply thousands by 1000)',
        hint: 'Watch the units! $P$ is given in thousands, so multiply your slope by $1000$.',
        explanation: `$\\frac{${P[i2]} - ${P[i1]}}{${years[i2]} - ${years[i1]}} = ${fmtDec(rateThousands, 3)}\\text{ thousand/yr} = ${ratePeople}\\text{ people/yr}$.`,
      });
    }

    b.mcq({
      topic,
      sourceRef: 'HH §1.2 & §1.4',
      difficulty: 'Standard',
      prompt: 'A bacterial culture doubles every $4$ hours: $P(t) = 100 \\cdot 2^{t/4}$. What is the exact continuous growth rate constant $k$ if rewritten as $P(t) = 100e^{kt}$?',
      correct: '$k = \\frac{\\ln 2}{4}$',
      distractors: ['$k = \\frac{4}{\\ln 2}$', '$k = 4\\ln 2$', '$k = \\frac{1}{2}$'],
      hint: 'Set $e^{4k} = 2$ and take the natural logarithm of both sides.',
      explanation: '$2^{t/4} = (e^{\\ln 2})^{t/4} = e^{(\\frac{\\ln 2}{4})t}$, so $k = \\frac{\\ln 2}{4}$.',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §2.1 • Packet #2',
      difficulty: 'Core',
      prompt: 'Geometrically, the average rate of change $\\frac{f(b)-f(a)}{b-a}$ represents the slope of the ______, while $\\lim_{b\\to a}\\frac{f(b)-f(a)}{b-a}$ represents the slope of the ______.',
      correct: 'secant line through $(a,f(a))$ and $(b,f(b))$; tangent line at $x=a$',
      distractors: [
        'tangent line at $x=a$; secant line through $(a,f(a))$ and $(b,f(b))$',
        'normal line at $x=a$; horizontal asymptote of $f$',
        'secant line; area under $f$ on $[a,b]$',
      ],
      hint: 'Two distinct points determine a secant line; collapsing them into one point yields a tangent line.',
      explanation: 'A secant line connects two points on the curve; taking the limit as the second point approaches the first yields the tangent line at $x=a$.',
    });
  }

  // =========================================================================
  // TOPIC 2: Limit Laws & Direct Evaluation (16 problems)
  // =========================================================================
  {
    const topic = 'Limit Laws & Direct Eval';

    // 2.1 Limit laws from given values (Packet #4, HH §1.8) — 8 problems
    const lawCases: [number, number, number, number][] = [
      [2, 5, 3, -1],
      [-3, 4, 2, 1],
      [6, -2, 1, 4],
      [4, 9, -2, 3],
    ];
    for (const [L, M, c, k] of lawCases) {
      const ans1 = 2 * L - 3 * M + k;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #4',
        difficulty: 'Core',
        prompt: `Suppose $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$. Evaluate $\\lim_{x\\to ${c}} \\bigl(2f(x) - 3g(x) ${k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`}\\bigr)$.`,
        answer: ans1,
        display: `$${ans1}$`,
        hint: 'Use the Constant Multiple and Sum/Difference Limit Laws.',
        explanation: `$2(${L}) - 3(${M}) ${k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`} = ${2 * L} ${-3 * M >= 0 ? `+ ${-3 * M}` : `- ${Math.abs(3 * M)}`} ${k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`} = ${ans1}$.`,
      });

      const rad = L * L + M + 5;
      const sqrtVal = Math.sqrt(rad);
      const ans2 = c * c * L + M;
      if (Number.isInteger(sqrtVal)) {
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #4(c)',
          difficulty: 'Core',
          prompt: `Given $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$, evaluate $\\lim_{x\\to ${c}} \\sqrt{[f(x)]^2 + g(x) + 5}$.`,
          answer: sqrtVal,
          display: `$${sqrtVal}$`,
          hint: 'Pass the limit inside the square root since the radicand approaches a positive number.',
          explanation: `$\\sqrt{(${L})^2 + (${M}) + 5} = \\sqrt{${rad}} = ${sqrtVal}$.`,
        });
      } else {
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #4(b)',
          difficulty: 'Core',
          prompt: `Given $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$, evaluate $\\lim_{x\\to ${c}} \\bigl(x^2 f(x) + g(x)\\bigr)$.`,
          answer: ans2,
          display: `$${ans2}$`,
          hint: 'Apply the Product and Sum Limit Laws directly.',
          explanation: `$(${c})^2(${L}) + (${M}) = ${c * c * L} + (${M}) = ${ans2}$.`,
        });
      }
    }

    // 2.2 Direct substitution (polynomial, rational, trig, log, abs) — 8 problems
    const directCases: { expr: string; pt: string; ans: number; disp: string; exp: string; diff: 'Core' | 'Standard' }[] = [
      { expr: '|x + 4|', pt: '-4', ans: 0, disp: '$0$', exp: 'Direct substitution: $|-4 + 4| = |0| = 0$.', diff: 'Core' },
      { expr: '|2x - 7|', pt: '2', ans: 3, disp: '$3$', exp: 'Direct substitution: $|2(2) - 7| = |-3| = 3$.', diff: 'Core' },
      { expr: '\\frac{x^2 + 5}{x + 3}', pt: '1', ans: 1.5, disp: '$\\frac{3}{2}$', exp: '$\\frac{1^2 + 5}{1 + 3} = \\frac{6}{4} = \\frac{3}{2}$.', diff: 'Core' },
      { expr: '\\cos(2x) + x', pt: '0', ans: 1, disp: '$1$', exp: '$\\cos(0) + 0 = 1 + 0 = 1$.', diff: 'Core' },
      { expr: 'e^{x-2} + 3x', pt: '2', ans: 7, disp: '$7$', exp: '$e^{2-2} + 3(2) = e^0 + 6 = 1 + 6 = 7$.', diff: 'Core' },
      { expr: '\\ln(x^2 + e)', pt: '0', ans: 1, disp: '$1$', exp: '$\\ln(0 + e) = \\ln(e) = 1$.', diff: 'Standard' },
      { expr: '\\frac{\\sin x}{\\cos x + 1}', pt: '\\pi/2', ans: 1, disp: '$1$', exp: '$\\frac{\\sin(\\pi/2)}{\\cos(\\pi/2) + 1} = \\frac{1}{0 + 1} = 1$.', diff: 'Standard' },
      { expr: '\\sqrt{3x^2 - 2x + 1}', pt: '-2', ans: Math.sqrt(17), disp: '$\\sqrt{17}$', exp: '$\\sqrt{3(-2)^2 - 2(-2) + 1} = \\sqrt{12 + 4 + 1} = \\sqrt{17}$.', diff: 'Standard' },
    ];
    for (const dc of directCases) {
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(d)',
        difficulty: dc.diff,
        prompt: `Evaluate $\\lim_{x\\to ${dc.pt}} ${dc.expr}$.`,
        answer: dc.ans,
        display: dc.disp,
        hint: 'Check whether direct substitution produces a valid defined value before trying algebraic tricks.',
        explanation: dc.exp,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Factoring & Cancellation Limits (20 problems)
  // =========================================================================
  {
    const topic = 'Factoring & Cancellation';

    // 3.1 Quadratic over linear (Packet #5c) — 10 problems
    const qlCases: [number, number][] = [
      [-3, 4],
      [2, -5],
      [5, 2],
      [-4, -1],
      [6, -3],
      [-2, 7],
      [3, 8],
      [-5, 2],
      [4, -6],
      [7, 1],
    ];
    for (const [r, s] of qlCases) {
      // (x - r)(x - s) = x^2 - (r+s)x + r*s
      const numLatex = fmtQuad(1, -(r + s), r * s);
      const denLatex = fmtShift(r);
      const ans = r - s;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(c)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{x\\to ${r}} \\frac{${numLatex}}{${denLatex}}$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Direct substitution yields $0/0$. Factor the numerator to cancel $(${denLatex})$.`,
        explanation: `Factor: $\\frac{(${fmtShift(r)})(${fmtShift(s)})}{${fmtShift(r)}} = ${fmtShift(s)}$ for $x\\neq ${r}$. Substituting $x = ${r}$ gives $${r} - (${s}) = ${ans}$.`,
      });
    }

    // 3.2 Quadratic over quadratic — 5 problems
    const qqCases: [number, number, number][] = [
      [2, -3, 5],
      [-1, 4, -6],
      [3, 7, -2],
      [-4, 1, 2],
      [5, -1, 3],
    ];
    for (const [r, p, q] of qqCases) {
      const numL = fmtQuad(1, -(r + p), r * p);
      const denL = fmtQuad(1, -(r + q), r * q);
      const ansNum = r - p;
      const ansDen = r - q;
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${r}} \\frac{${numL}}{${denL}}$.`,
        answer: ansNum / ansDen,
        display: `$${fmtFrac(ansNum, ansDen)}$`,
        hint: `Factor both numerator and denominator to cancel $(${fmtShift(r)})$.`,
        explanation: `$\\frac{(${fmtShift(r)})(${fmtShift(p)})}{(${fmtShift(r)})(${fmtShift(q)})} = \\frac{${fmtShift(p)}}{${fmtShift(q)}}$. At $x = ${r}$, this equals $${fmtFrac(ansNum, ansDen)}$.`,
      });
    }

    // 3.3 Difference/sum of cubes & higher powers — 5 problems
    const cubeCases: [number, number][] = [
      [2, 1],
      [3, 1],
      [-2, 1],
      [4, 1],
      [5, 2],
    ];
    for (const [a, mult] of cubeCases) {
      const a3 = a * a * a;
      const ans = mult * 3 * a * a;
      const numLatex = a > 0 ? `${mult === 1 ? '' : mult}(x^3 - ${a3})` : `${mult === 1 ? '' : mult}(x^3 + ${Math.abs(a3)})`;
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${a}} \\frac{${numLatex}}{${fmtShift(a)}}$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Factor $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$ (or recognize $f'(${a})$ for $f(x) = ${mult === 1 ? '' : mult}x^3$).`,
        explanation: `Canceling $(${fmtShift(a)})$ leaves $${mult === 1 ? '' : `${mult}(`}x^2 ${a > 0 ? `+ ${a}x` : `- ${Math.abs(a)}x`} + ${a * a}${mult === 1 ? '' : ')'}$. Substituting $x = ${a}$ gives $${mult === 1 ? '' : `${mult} \\cdot `}3(${a})^2 = ${ans}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Conjugates & Complex Fractions (20 problems)
  // =========================================================================
  {
    const topic = 'Conjugates & Complex Frac';

    // 4.1 Packet #5(a) family: (a^2 - t)/(a - sqrt(t)) — 6 problems
    for (const a of [2, 3, 4, 5, 6, 7]) {
      const a2 = a * a;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(a)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{t\\to ${a2}} \\frac{${a2} - t}{${a} - \\sqrt{t}}$.`,
        answer: 2 * a,
        display: `$${2 * a}$`,
        hint: `Factor $${a2} - t = (${a} - \\sqrt{t})(${a} + \\sqrt{t})$ or multiply by the conjugate $${a} + \\sqrt{t}$.`,
        explanation: `$\\frac{(${a} - \\sqrt{t})(${a} + \\sqrt{t})}{${a} - \\sqrt{t}} = ${a} + \\sqrt{t} \\xrightarrow{t\\to ${a2}} ${a} + ${a} = ${2 * a}$.`,
      });
    }

    // 4.2 Radical conjugate limits: (sqrt(x + k) - c) / (x - x0) — 6 problems
    const conjCases: [number, number][] = [
      [5, 3], // x0 = 4, sqrt(x+5)-3 / (x-4) -> 1/6
      [7, 4], // x0 = 9 -> 1/8
      [1, 2], // x0 = 3 -> 1/4
      [9, 3], // x0 = 0 -> 1/6
      [16, 5], // x0 = 9 -> 1/10
      [11, 6], // x0 = 25 -> 1/12
    ];
    for (const [k, c] of conjCases) {
      const x0 = c * c - k;
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${x0}} \\frac{\\sqrt{x + ${k}} - ${c}}{${fmtShift(x0)}}$.`,
        answer: 1 / (2 * c),
        display: `$${fmtFrac(1, 2 * c)}$`,
        hint: `Multiply numerator and denominator by the conjugate $\\sqrt{x + ${k}} + ${c}$.`,
        explanation: `$\\frac{(x+${k}) - ${c * c}}{(${fmtShift(x0)})(\\sqrt{x+${k}} + ${c})} = \\frac{1}{\\sqrt{x+${k}} + ${c}} \\to \\frac{1}{${c} + ${c}} = \\frac{1}{${2 * c}}$.`,
      });
    }

    // 4.3 Packet #5(b) family: complex fractions — 8 problems
    const cfCases: [number, number][] = [
      [2, 1],
      [3, 1],
      [4, 1],
      [5, 1],
      [-2, 1],
      [-3, 1],
      [2, 3],
      [4, 5],
    ];
    for (const [a, mult] of cfCases) {
      const ansNum = -mult;
      const ansDen = a * a;
      const aStr = a < 0 ? `(${a})` : `${a}`;
      const expr =
        a > 0
          ? `\\frac{\\frac{${mult}}{x} - \\frac{${mult}}{${a}}}{x - ${a}}`
          : `\\frac{\\frac{${mult}}{x} + \\frac{${mult}}{${Math.abs(a)}}}{x + ${Math.abs(a)}}`;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(b)',
        difficulty: mult > 1 || a < 0 ? 'Standard' : 'Core',
        prompt: `Evaluate $\\lim_{x\\to ${a}} ${expr}$.`,
        answer: ansNum / ansDen,
        display: `$${fmtFrac(ansNum, ansDen)}$`,
        hint: 'Combine the numerator over a common denominator, then cancel the $(x - a)$ factor.',
        explanation: `Clearing fractions gives $\\frac{${mult}(${a} - x)}{${aStr}x(${fmtShift(a)})} = \\frac{-${mult}}{${aStr}x} \\xrightarrow{x\\to ${a}} ${fmtFrac(ansNum, ansDen)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: One-Sided, Absolute Value & Piecewise Limits (20 problems)
  // =========================================================================
  {
    const topic = 'One-Sided & Piecewise Limits';

    // 5.1 Absolute value one-sided & two-sided (Packet #5e) — 8 problems
    const absCases: [number, number, '+' | '-' | 'both'][] = [
      [2, 1, '+'],
      [2, 1, '-'],
      [2, 1, 'both'],
      [-3, 4, '+'],
      [-3, 4, '-'],
      [5, -2, '+'],
      [5, -2, '-'],
      [-1, 3, 'both'],
    ];
    for (const [a, k, side] of absCases) {
      const coef = k === 1 ? '' : k === -1 ? '-' : `${k}`;
      const expr = `\\frac{${coef}|${fmtShift(a)}|}{${fmtShift(a)}}`;
      if (side === 'both') {
        b.mcq({
          topic,
          sourceRef: 'HH §1.8 • Packet #5(e)',
          difficulty: 'Core',
          prompt: `Evaluate the two-sided limit $\\lim_{x\\to ${a}} ${expr}$.`,
          correct: 'Does Not Exist (DNE)',
          distractors: [`$${k}$`, `$${-k}$`, '$0$'],
          hint: `Compare the left-hand limit ($x < ${a}$) and the right-hand limit ($x > ${a}$).`,
          explanation: `For $x > ${a}$, the ratio is $${k}$; for $x < ${a}$, it is $${-k}$. Since $${k} \\neq ${-k}$, the two-sided limit **DNE**.`,
        });
      } else {
        const val = side === '+' ? k : -k;
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #5(e)',
          difficulty: 'Core',
          prompt: `Evaluate the one-sided limit $\\lim_{x\\to ${a}^{${side}}} ${expr}$.`,
          answer: val,
          display: `$${val}$`,
          hint: side === '+' ? `For $x > ${a}$, $|${fmtShift(a)}| = ${fmtShift(a)}$.` : `For $x < ${a}$, $|${fmtShift(a)}| = -(${fmtShift(a)})$.`,
          explanation:
            side === '+'
              ? `As $x \\to ${a}^+$, $|${fmtShift(a)}| = ${fmtShift(a)}$, so the ratio simplifies to $${val}$.`
              : `As $x \\to ${a}^-$, $|${fmtShift(a)}| = -(${fmtShift(a)})$, so the ratio simplifies to $${val}$.`,
        });
      }
    }

    // 5.2 Piecewise function limits (Packet #6, HH §1.8) — 12 problems
    const pwCases: [number, number, number, number, number, '+' | '-' | 'both'][] = [
      [2, 1, 1, 3, 2, '-'],
      [2, 1, 1, 3, 2, '+'],
      [2, 1, 1, 3, 2, 'both'],
      [3, -2, 1, 0, 1, 'both'], // 3(1)-2=1, 1^2+0=1 -> exists!
      [2, 3, 1, 3, 0, 'both'], // 3 and 3 -> exists!
      [-1, 5, 2, 1, 2, '-'],
      [-1, 5, 2, 1, 2, '+'],
      [-1, 5, 2, 1, 2, 'both'],
      [4, -1, 1, 2, -1, '-'],
      [4, -1, 1, 2, -1, '+'],
      [2, 0, 1, 0, 2, 'both'], // 4 and 4 -> exists!
      [3, 1, 1, -2, 3, 'both'], // 10 vs 7 -> DNE
    ];
    for (const [m, b0, a2, c2, cut, side] of pwCases) {
      const leftExpr = fmtLinear(m, b0);
      const rightExpr = fmtQuad(a2, 0, c2);
      const L = m * cut + b0;
      const R = a2 * cut * cut + c2;
      const fnDef = `f(x) = \\begin{cases} ${leftExpr} & x < ${cut} \\\\ ${rightExpr} & x > ${cut} \\end{cases}`;
      if (side === 'both') {
        const exists = L === R;
        b.mcq({
          topic,
          sourceRef: 'HH §1.8 • Packet #6',
          difficulty: 'Standard',
          prompt: `Let $${fnDef}$. Evaluate $\\lim_{x\\to ${cut}} f(x)$.`,
          correct: exists ? `$${L}$` : 'Does Not Exist (DNE)',
          distractors: exists
            ? ['Does Not Exist (DNE)', `$${L + 2}$`, `$${L - 1}$`]
            : [`$${L}$`, `$${R}$`, `$${L + R}$`],
          hint: `Compute both $L^- = \\lim_{x\\to ${cut}^-}(${leftExpr})$ and $L^+ = \\lim_{x\\to ${cut}^+}(${rightExpr})$ and check if they agree.`,
          explanation: `$L^- = ${L}$ and $L^+ = ${R}$. ${exists ? `Since $L^- = L^+ = ${L}$, the two-sided limit equals $${L}$ (even though $f(${cut})$ is omitted!).` : `Since $${L} \\neq ${R}$, the two-sided limit **DNE**.`}`,
        });
      } else {
        const val = side === '-' ? L : R;
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #6',
          difficulty: 'Core',
          prompt: `Let $${fnDef}$. Evaluate $\\lim_{x\\to ${cut}^{${side}}} f(x)$.`,
          answer: val,
          display: `$${val}$`,
          hint: side === '-' ? `Use the left branch $x < ${cut}$.` : `Use the right branch $x > ${cut}$.`,
          explanation:
            side === '-'
              ? `Using the $x < ${cut}$ branch: $${leftExpr}$ at $x = ${cut}$ gives $${L}$.`
              : `Using the $x > ${cut}$ branch: $${rightExpr}$ at $x = ${cut}$ gives $${R}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 6: Continuity, Discontinuities & IVT (20 problems)
  // =========================================================================
  {
    const topic = 'Continuity & IVT';

    // 6.1 Solve for k to make piecewise continuous (HH §1.7) — 8 problems
    const contK: [number, number, number, number][] = [
      [2, 3, 1, 2],   // k*x + 3 = x^2 + 2 at x=2 => 2k+3=6 => k=3/2 -> let's pick clean integer k!
      [1, 4, 2, -1],
      [3, -2, 1, 5],
      [2, 1, 3, 3],
      [-2, 5, 1, 1],
      [4, -3, 1, 1],
      [3, 2, 2, -4],
      [-1, 6, 2, 2],
    ];
    for (const [c, b0, a2, c2] of contK) {
      // left: k x + b0, right: a2 x^2 + c2 at x = c (c != 0)
      const rhs = a2 * c * c + c2;
      const kNum = rhs - b0;
      const kVal = kNum / c;
      b.num({
        topic,
        sourceRef: 'HH §1.7',
        difficulty: 'Standard',
        prompt: `Find the value of the constant $k$ that makes $f(x) = \\begin{cases} kx ${b0 >= 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`} & x \\le ${c} \\\\ ${fmtQuad(a2, 0, c2)} & x > ${c} \\end{cases}$ continuous at $x = ${c}$.`,
        answer: kVal,
        display: `$${fmtFrac(kNum, c)}$`,
        hint: `Set the left-hand limit at $x=${c}$ equal to the right-hand limit at $x=${c}$.`,
        explanation: `Match branches at $x = ${c}$: $k(${c}) ${b0 >= 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`} = ${a2}(${c})^2 ${c2 >= 0 ? `+ ${c2}` : `- ${Math.abs(c2)}`} = ${rhs} \\implies ${c}k = ${kNum} \\implies k = ${fmtFrac(kNum, c)}$.`,
      });
    }

    // 6.2 Classify discontinuity & one-sided continuity (Packet #7, HH §1.7) — 6 problems
    const discCases: {
      prompt: string;
      correct: string;
      distractors: string[];
      hint: string;
      exp: string;
    }[] = [
      {
        prompt: 'At $x = 3$, what type of discontinuity does $f(x) = \\frac{x^2 - 9}{x - 3}$ have?',
        correct: 'Removable discontinuity (hole)',
        distractors: ['Jump discontinuity', 'Infinite discontinuity (vertical asymptote)', 'Continuous at $x = 3$'],
        hint: 'Check if $(x - 3)$ cancels out cleanly.',
        exp: 'Since $\\frac{(x-3)(x+3)}{x-3} = x+3$ for $x\\neq 3$, the limit exists ($6$) while $f(3)$ is undefined — a removable discontinuity.',
      },
      {
        prompt: 'At $x = -2$, what type of discontinuity does $g(x) = \\frac{x + 5}{x + 2}$ have?',
        correct: 'Infinite discontinuity (vertical asymptote)',
        distractors: ['Removable discontinuity (hole)', 'Jump discontinuity', 'Oscillating discontinuity'],
        hint: 'Direct substitution gives $3/0$ (nonzero over zero).',
        exp: 'Nonzero numerator ($3$) over zero denominator produces a vertical asymptote (infinite discontinuity) at $x = -2$.',
      },
      {
        prompt: 'For $f(x) = \\begin{cases} 2x + 1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x - 1 & x \\ge 1 \\end{cases}$, how is $f$ behaving at $x = -1$?',
        correct: 'Jump discontinuity; continuous from the left',
        distractors: [
          'Jump discontinuity; continuous from the right',
          'Removable discontinuity; neither left- nor right-continuous',
          'Continuous at $x = -1$',
        ],
        hint: 'Compare $L^- = -1$, $L^+ = -3$, and $f(-1) = -1$.',
        exp: '$L^- = -1 = f(-1)$ while $L^+ = -3$, so $f$ has a jump discontinuity and is **left-continuous** at $x = -1$.',
      },
      {
        prompt: 'For $f(x) = \\begin{cases} 2x + 1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x - 1 & x \\ge 1 \\end{cases}$, how is $f$ behaving at $x = 1$?',
        correct: 'Jump discontinuity; continuous from the right',
        distractors: [
          'Jump discontinuity; continuous from the left',
          'Infinite discontinuity',
          'Continuous at $x = 1$',
        ],
        hint: 'Compare $L^- = 3$, $L^+ = 1$, and $f(1) = 1$.',
        exp: '$L^+ = 1 = f(1)$ while $L^- = 3$, so $f$ has a jump discontinuity and is **right-continuous** at $x = 1$.',
      },
      {
        prompt: 'At $x = 0$, what type of discontinuity does $h(x) = \\frac{|x|}{x}$ have?',
        correct: 'Jump discontinuity',
        distractors: ['Removable discontinuity', 'Infinite discontinuity', 'Continuous everywhere'],
        hint: 'Left limit is $-1$ and right limit is $+1$.',
        exp: 'Both one-sided limits are finite but unequal ($-1 \\neq 1$), which defines a jump discontinuity.',
      },
      {
        prompt: 'Which three conditions must ALL hold for $f$ to be continuous at $x = c$?',
        correct: '$f(c)$ is defined, $\\lim_{x\\to c} f(x)$ exists, and $\\lim_{x\\to c} f(x) = f(c)$',
        distractors: [
          '$f(c)$ is defined, $f\'(c)$ exists, and $f\'(c) = 0$',
          '$\\lim_{x\\to c^-} f(x)$ exists and $f(c) > 0$',
          '$f(c) = 0$ and $\\lim_{x\\to c} f(x) = 0$',
        ],
        hint: 'Recall the 3-part definition of continuity at a point.',
        exp: 'Continuity at $c$ requires: (1) $f(c)$ exists, (2) $\\lim_{x\\to c} f(x)$ exists, and (3) $\\lim_{x\\to c} f(x) = f(c)$. Differentiability is NOT required.',
      },
    ];
    for (const dc of discCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7 • Packet #7',
        difficulty: 'Core',
        prompt: dc.prompt,
        correct: dc.correct,
        distractors: dc.distractors,
        hint: dc.hint,
        explanation: dc.exp,
      });
    }

    // 6.3 IVT problems (HH §1.7) — 6 problems
    const ivtCases: { p: string; c: string; d: string[]; h: string; e: string; diff: 'Core' | 'Standard' | 'Challenge' }[] = [
      {
        p: 'Let $f(x) = x^3 + x - 5$. By the Intermediate Value Theorem, on which interval is $f$ guaranteed to have a root ($f(c) = 0$)?',
        c: '$[1, 2]$',
        d: ['$[0, 1]$', '$[2, 3]$', '$[-2, -1]$'],
        h: 'Evaluate $f$ at the endpoints and look for a sign change.',
        e: '$f$ is a polynomial (continuous everywhere). $f(1) = -3 < 0$ and $f(2) = 5 > 0$, so by IVT there is a root in $(1, 2)$.',
        diff: 'Core',
      },
      {
        p: 'A continuous function $g$ satisfies $g(0) = -4$, $g(2) = 3$, and $g(5) = -1$. What is the MINIMUM number of solutions to $g(x) = 0$ on $[0, 5]$ guaranteed by IVT?',
        c: '$2$',
        d: ['$0$', '$1$', '$3$'],
        h: 'Count the sign changes across consecutive known points.',
        e: '$g$ changes sign on $(0, 2)$ (from $-4$ to $3$) and again on $(2, 5)$ (from $3$ to $-1$), guaranteeing at least $2$ zeros.',
        diff: 'Standard',
      },
      {
        p: 'Suppose $h(x) = \\frac{1}{x - 1}$ on $[0, 2]$. Notice $h(0) = -1 < 0$ and $h(2) = 1 > 0$, yet $h(x) = 0$ has NO solution. Why does this NOT contradict IVT?',
        c: '$h$ is not continuous on $[0, 2]$ (discontinuous at $x = 1$)',
        d: [
          '$h$ is not differentiable at $x = 0$',
          'IVT only applies to polynomials',
          'IVT requires $h(0) > 0$',
        ],
        h: 'Check the hypothesis of the Intermediate Value Theorem on $[0, 2]$.',
        e: 'IVT requires continuity on the entire closed interval $[a, b]$. Here $h$ has a vertical asymptote at $x = 1 \\in [0, 2]$.',
        diff: 'Standard',
      },
      {
        p: 'Let $f(x) = \\cos x - x$. On which interval does IVT guarantee a solution to $\\cos x = x$?',
        c: '$[0, \\pi/2]$',
        d: ['$[\\pi/2, \\pi]$', '$[\\pi, 2\\pi]$', '$[-\\pi, -\\pi/2]$'],
        h: 'Check the signs of $f(0)$ and $f(\\pi/2)$.',
        e: '$f(0) = 1 > 0$ and $f(\\pi/2) = -\\pi/2 < 0$. Since $f$ is continuous, IVT guarantees a root in $(0, \\pi/2)$.',
        diff: 'Standard',
      },
      {
        p: 'A continuous function $f$ has $f(1) = 4$ and $f(5) = 12$. Which statement is GUARANTEED by IVT?',
        c: 'There is some $c \\in (1, 5)$ such that $f(c) = 9$',
        d: [
          'There is some $c \\in (1, 5)$ such that $f\'(c) = 2$',
          'There is some $c \\in (1, 5)$ such that $f(c) = 0$',
          '$f(3) = 8$',
        ],
        h: 'IVT guarantees outputs ($y$-values) between $f(a)$ and $f(b)$, NOT slopes or exact midpoint values.',
        e: 'Since $4 < 9 < 12$ and $f$ is continuous on $[1, 5]$, IVT guarantees some $c \\in (1,5)$ with $f(c) = 9$. (Note: $f\'(c)=2$ would require MVT and differentiability.)',
        diff: 'Challenge',
      },
      {
        p: 'If $f(x) = e^x - 4x$, evaluate $f(0)$ and $f(1)$ to decide whether IVT guarantees a root on $[0, 1]$.',
        c: 'Yes, because $f(0) = 1 > 0$ and $f(1) = e - 4 < 0$',
        d: [
          'No, because both $f(0)$ and $f(1)$ are positive',
          'No, because $e^x$ is not continuous at $0$',
          'Yes, because $f(0) = 0$',
        ],
        h: 'Remember $e \\approx 2.718$, so compare $e - 4$ with $0$.',
        e: '$f(0) = 1 > 0$ and $f(1) = e - 4 \\approx -1.282 < 0$. Since $f$ is continuous on $[0,1]$, IVT guarantees a root in $(0,1)$.',
        diff: 'Standard',
      },
    ];
    for (const ic of ivtCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7',
        difficulty: ic.diff,
        prompt: ic.p,
        correct: ic.c,
        distractors: ic.d,
        hint: ic.h,
        explanation: ic.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 7: Limits at Infinity & Growth Dominance (20 problems)
  // =========================================================================
  {
    const topic = 'Limits at Infinity & Dominance';

    // 7.1 Rational functions at infinity (Packet #24a, HH §1.6, §1.8) — 8 problems
    const ratInf: [string, string, number, string, string][] = [
      ['3x^2 - 5x + 1', '6x^2 + 2x - 7', 0.5, '$\\frac{1}{2}$', 'Equal degree ($2$): ratio of leading coefficients $\\frac{3}{6} = \\frac{1}{2}$.'],
      ['4x^3 + x - 2', '2x^3 - 9x^2 + 5', 2, '$2$', 'Equal degree ($3$): ratio of leading coefficients $\\frac{4}{2} = 2$.'],
      ['x^4 - x^2 + 1', 'x^5 + x^3 - x', 0, '$0$', 'Denominator degree ($5$) $>$ numerator degree ($4$), so the limit is $0$.'],
      ['7x^2 + 9', 'x^3 - 4x', 0, '$0$', 'Denominator degree ($3$) $>$ numerator degree ($2$), so the limit is $0$.'],
      ['-5x^4 + 3x', '2x^4 + x^2 - 1', -2.5, '$-\\frac{5}{2}$', 'Equal degree ($4$): ratio of leading coefficients $-\\frac{5}{2}$.'],
      ['(2x - 1)(3x + 4)', '5x^2 + 2x', 1.2, '$\\frac{6}{5}$', 'Leading term of numerator is $6x^2$; leading term of denominator is $5x^2$, giving $\\frac{6}{5}$.'],
      ['8x - 3', '4x + 11', 2, '$2$', 'Equal degree ($1$): ratio of leading coefficients $\\frac{8}{4} = 2$.'],
      ['9x^3 - 2x^2', '-3x^3 + 7', -3, '$-3$', 'Equal degree ($3$): ratio of leading coefficients $\\frac{9}{-3} = -3$.'],
    ];
    for (const [num, den, ans, disp, exp] of ratInf) {
      b.num({
        topic,
        sourceRef: 'HH §1.6, §1.8 • Packet #24(a)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{x\\to\\infty} \\frac{${num}}{${den}}$.`,
        answer: ans,
        display: disp,
        hint: 'Compare the highest powers (degrees) of $x$ in numerator and denominator.',
        explanation: exp,
      });
    }

    // 7.2 Negative/Positive infinity radical trap (Packet #24b) — 6 problems
    const radInf: [number, number, number, number, '+' | '-'][] = [
      [1, 4, 4, 1, '-'], // Packet #24(b) exact: -1/4
      [9, 2, 3, -5, '-'], // -3/3 = -1
      [4, -3, 5, 2, '-'], // -2/5
      [16, 7, 2, 1, '+'], // +4/2 = 2
      [25, 1, 10, -3, '-'], // -5/10 = -1/2
      [4, 9, 6, -1, '+'], // +2/6 = 1/3
    ];
    for (const [a2, bx, c, d, dir] of radInf) {
      const a = Math.sqrt(a2);
      const sign = dir === '-' ? -1 : 1;
      const ans = (sign * a) / c;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #24(b)',
        difficulty: 'Challenge',
        prompt: `Evaluate $\\lim_{x\\to ${dir === '-' ? '-\\infty' : '\\infty'}} \\frac{\\sqrt{${a2 === 1 ? '' : a2}x^2 ${bx >= 0 ? `+ ${bx}x` : `- ${Math.abs(bx)}x`}}}{${fmtLinear(c, d)}}$.`,
        answer: ans,
        display: `$${fmtFrac(sign * a, c)}$`,
        hint:
          dir === '-'
            ? 'Careful! For $x < 0$, $\\sqrt{x^2} = |x| = -x$, which introduces a minus sign!'
            : 'For $x > 0$, $\\sqrt{x^2} = x$. Divide top and bottom by $x$.',
        explanation:
          dir === '-'
            ? `For $x < 0$, $\\sqrt{${a2 === 1 ? '' : a2}x^2 ${bx >= 0 ? `+ ${bx}x` : `- ${Math.abs(bx)}x`}} = |x|\\sqrt{${a2} + ${bx}/x} = -x\\sqrt{${a2} + ${bx}/x}$. Dividing by $x$ gives $\\frac{-${a}}{${c}} = ${fmtFrac(sign * a, c)}$.`
            : `For $x > 0$, dividing numerator and denominator by $x$ gives $\\frac{\\sqrt{${a2} + ${bx}/x}}{${c} + ${d}/x} \\to \\frac{${a}}{${c}} = ${fmtFrac(sign * a, c)}$.`,
      });
    }

    // 7.3 Exponential / Log dominance & Horizontal Asymptotes (HH §4.7) — 6 problems
    const domCases: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{x^{100}}{e^{0.01x}}$.',
        c: '$0$',
        d: ['$\\infty$', '$100$', '$0.01$'],
        h: 'Compare exponential growth vs. polynomial (power) growth as $x\\to\\infty$.',
        e: 'Any growing exponential $e^{kx}$ ($k>0$) eventually dominates any power $x^n$, so the ratio approaches $0$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{\\ln(x)}{x^{0.1}}$.',
        c: '$0$',
        d: ['$\\infty$', '$10$', '$1$'],
        h: 'Compare logarithmic growth vs. any positive power $x^p$ ($p > 0$).',
        e: 'Every positive power $x^p$ ($p>0$) dominates $\\ln x$ as $x\\to\\infty$ (confirmable via one step of L\'Hôpital: $\\frac{1/x}{0.1 x^{-0.9}} = \\frac{10}{x^{0.1}} \\to 0$).',
      },
      {
        p: 'Evaluate $\\lim_{x\\to -\\infty} \\frac{3e^x + 8}{5e^x + 2}$.',
        c: '$4$',
        d: ['$\\frac{3}{5}$', '$0$', '$\\infty$'],
        h: 'What happens to $e^x$ as $x \\to -\\infty$?',
        e: 'As $x \\to -\\infty$, $e^x \\to 0$, leaving $\\frac{0 + 8}{0 + 2} = 4$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to +\\infty} \\frac{3e^x + 8}{5e^x + 2}$.',
        c: '$\\frac{3}{5}$',
        d: ['$4$', '$0$', '$\\infty$'],
        h: 'Divide numerator and denominator by $e^x$.',
        e: 'Dividing top and bottom by $e^x$ gives $\\frac{3 + 8e^{-x}}{5 + 2e^{-x}} \\to \\frac{3}{5}$.',
      },
      {
        p: 'How many distinct horizontal asymptotes does $f(x) = \\frac{4e^x - 1}{2e^x + 5}$ have?',
        c: '$2$ ($y = 2$ and $y = -\\frac{1}{5}$)',
        d: ['$1$ ($y = 2$ only)', '$0$ (none)', '$2$ ($y = 2$ and $y = 0$)'],
        h: 'Check BOTH $x \\to +\\infty$ and $x \\to -\\infty$!',
        e: 'As $x\\to\\infty$, $f(x)\\to \\frac{4}{2} = 2$. As $x\\to -\\infty$, $e^x\\to 0$, so $f(x)\\to -\\frac{1}{5}$. Two horizontal asymptotes!',
      },
      {
        p: 'Rank the following functions from SLOWEST to FASTEST growth as $x \\to \\infty$: $f(x) = x^4$, $g(x) = (\\ln x)^{10}$, $h(x) = 2^x$.',
        c: '$(\\ln x)^{10} \\ll x^4 \\ll 2^x$',
        d: ['$x^4 \\ll (\\ln x)^{10} \\ll 2^x$', '$(\\ln x)^{10} \\ll 2^x \\ll x^4$', '$2^x \\ll x^4 \\ll (\\ln x)^{10}$'],
        h: 'Recall the dominance hierarchy: Logs $\\ll$ Powers $\\ll$ Exponentials.',
        e: 'Logarithmic powers grow slower than any positive power of $x$, which in turn grows slower than any exponential $b^x$ ($b>1$).',
      },
    ];
    for (const dc of domCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: 'Standard',
        prompt: dc.p,
        correct: dc.c,
        distractors: dc.d,
        hint: dc.h,
        explanation: dc.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: L'Hôpital's Rule & Squeeze Theorem (22 problems)
  // =========================================================================
  {
    const topic = "L'Hôpital & Squeeze Theorem";

    // 8.1 Trig 0/0 L'Hôpital — 6 problems
    const trigLH: [string, number, string, string][] = [
      ['\\frac{\\sin(5x)}{2x}', 2.5, '$\\frac{5}{2}$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{5\\cos(5x)}{2} = \\frac{5}{2}$.'],
      ['\\frac{\\tan(6x)}{3x}', 2, '$2$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{6\\sec^2(6x)}{3} = 2$.'],
      ['\\frac{\\sin(4x)}{\\sin(7x)}', 4 / 7, '$\\frac{4}{7}$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{4\\cos(4x)}{7\\cos(7x)} = \\frac{4}{7}$.'],
      ['\\frac{1 - \\cos(2x)}{x^2}', 2, '$2$', 'Apply L\'Hôpital twice: $\\frac{2\\sin(2x)}{2x} \\to \\frac{4\\cos(2x)}{2} = 2$.'],
      ['\\frac{1 - \\cos(3x)}{x^2}', 4.5, '$\\frac{9}{2}$', 'Apply L\'Hôpital twice: $\\frac{3\\sin(3x)}{2x} \\to \\frac{9\\cos(3x)}{2} = \\frac{9}{2}$.'],
      ['\\frac{\\sin(3x) - 3x}{x^3}', -4.5, '$-\\frac{9}{2}$', 'Apply L\'Hôpital 3 times: $\\frac{3\\cos(3x)-3}{3x^2} \\to \\frac{-9\\sin(3x)}{6x} \\to \\frac{-27\\cos(3x)}{6} = -\\frac{9}{2}$.'],
    ];
    for (const [expr, ans, disp, exp] of trigLH) {
      b.num({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: expr.includes('x^3') ? 'Challenge' : 'Standard',
        prompt: `Evaluate $\\lim_{x\\to 0} ${expr}$ using L'Hôpital's Rule.`,
        answer: ans,
        display: disp,
        hint: 'Verify the $0/0$ indeterminate form first, then differentiate numerator and denominator separately.',
        explanation: exp,
      });
    }

    // 8.2 Exp & Log 0/0 L'Hôpital — 6 problems
    const expLH: [string, string, number, string, string][] = [
      ['0', '\\frac{e^{4x} - 1}{2x}', 2, '$2$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{4e^{4x}}{2} = 2$.'],
      ['0', '\\frac{\\ln(1 + 5x)}{3x}', 5 / 3, '$\\frac{5}{3}$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{5/(1+5x)}{3} = \\frac{5}{3}$.'],
      ['1', '\\frac{\\ln x}{x - 1}', 1, '$1$', 'Form $0/0$: $\\lim_{x\\to 1}\\frac{1/x}{1} = 1$.'],
      ['1', '\\frac{x^3 - 1}{\\ln x}', 3, '$3$', 'Form $0/0$: $\\lim_{x\\to 1}\\frac{3x^2}{1/x} = 3$.'],
      ['0', '\\frac{e^{2x} - 1 - 2x}{x^2}', 2, '$2$', 'Apply L\'Hôpital twice: $\\frac{2e^{2x} - 2}{2x} \\to \\frac{4e^{2x}}{2} = 2$.'],
      ['0', '\\frac{e^{3x} - e^x}{x}', 2, '$2$', 'Form $0/0$: $\\lim_{x\\to 0}\\frac{3e^{3x} - e^x}{1} = 3 - 1 = 2$.'],
    ];
    for (const [pt, expr, ans, disp, exp] of expLH) {
      b.num({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${pt}} ${expr}$.`,
        answer: ans,
        display: disp,
        hint: 'Check that both numerator and denominator approach $0$, then apply L\'Hôpital\'s Rule.',
        explanation: exp,
      });
    }

    // 8.3 Packet #24(c) family: sin(kx)/(x^2 - pi^2) — 4 problems
    const piLH: [number, number][] = [
      [1, 1], // Packet #24c: -1/(2pi)
      [2, 1], // 2cos(2pi)/(2pi) = 1/pi
      [3, 1], // 3cos(3pi)/(2pi) = -3/(2pi)
      [1, 2], // cos(pi)/(4pi) = -1/(4pi)
    ];
    for (const [k, m] of piLH) {
      const sign = k % 2 === 1 ? -1 : 1;
      const ans = (sign * k) / (2 * m * Math.PI);
      const fracCoeff = fmtFrac(sign * k, 2 * m);
      const disp =
        sign * k === -1
          ? `$-\\frac{1}{${2 * m}\\pi}$`
          : fracCoeff.includes('\\frac')
            ? `$${fracCoeff.replace(/\\frac\{(\d+)\}\{(\d+)\}/, '\\frac{$1}{$2\\pi}')}$`
            : `$\\frac{${sign * k}}{${2 * m}\\pi}$`;
      b.num({
        topic,
        sourceRef: 'HH §4.7 • Packet #24(c)',
        difficulty: 'Challenge',
        prompt: `Evaluate $\\lim_{x\\to \\pi} \\frac{\\sin(${k === 1 ? '' : k}x)}{${m === 1 ? '' : m}(x^2 - \\pi^2)}$.`,
        answer: ans,
        display: disp,
        tolerance: 0.01,
        unitHint: 'You can enter expressions like -1/(2*pi)',
        hint: 'Verify $0/0$ at $x=\\pi$, then differentiate numerator and denominator separately.',
        explanation: `Form $0/0$. By L'Hôpital's Rule: $\\lim_{x\\to\\pi}\\frac{${k === 1 ? '' : k}\\cos(${k === 1 ? '' : k}x)}{${2 * m}x} = \\frac{${sign * k}}{${2 * m}\\pi} \\approx ${fmtDec(ans, 4)}$.`,
      });
    }

    // 8.4 Squeeze Theorem & Non-0/0 L'Hôpital Traps (Packet #24d, HH §1.8, §4.7) — 6 problems
    const sqzCases: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} e^{-x}\\sin(5x)$.',
        c: '$0$ (by the Squeeze Theorem)',
        d: ['Does Not Exist (oscillates)', '$1$', '$5$'],
        h: 'Use $-1 \\le \\sin(5x) \\le 1$ and multiply by $e^{-x} > 0$.',
        e: 'Since $-e^{-x} \\le e^{-x}\\sin(5x) \\le e^{-x}$ and both outer bounds approach $0$ as $x\\to\\infty$, the Squeeze Theorem gives $0$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right)$.',
        c: '$0$ (by the Squeeze Theorem)',
        d: ['$1$', 'Does Not Exist (oscillates)', '$\\infty$'],
        h: 'Bound $\\cos(1/x)$ between $-1$ and $1$, then multiply by $x^2 \\ge 0$.',
        e: '$-x^2 \\le x^2\\cos(1/x) \\le x^2$. As $x\\to 0$, both $-x^2$ and $x^2$ approach $0$, so the limit is $0$.',
      },
      {
        p: 'Suppose $4x - 9 \\le f(x) \\le x^2 - 4x + 7$ for all $x$. What is $\\lim_{x\\to 4} f(x)$?',
        c: '$7$',
        d: ['$4$', '$0$', 'Cannot be determined without knowing $f(x)$'],
        h: 'Evaluate both the lower and upper bounding functions at $x = 4$.',
        e: 'At $x = 4$: $4(4) - 9 = 7$ and $4^2 - 4(4) + 7 = 7$. By the Squeeze Theorem, $\\lim_{x\\to 4} f(x) = 7$.',
      },
      {
        p: 'A student applies L\'Hôpital\'s Rule to $\\lim_{x\\to 0} \\frac{\\cos x}{x + 1}$ and gets $\\lim_{x\\to 0} \\frac{-\\sin x}{1} = 0$. What is the TRUE limit?',
        c: '$1$ (L\'Hôpital does NOT apply because it is not $0/0$ or $\\infty/\\infty$)',
        d: ['$0$ (the student was right)', '$-1$', 'DNE'],
        h: 'ALWAYS check direct substitution before using L\'Hôpital\'s Rule!',
        e: 'Direct substitution gives $\\frac{\\cos 0}{0 + 1} = \\frac{1}{1} = 1$. It was NEVER indeterminate, so L\'Hôpital\'s Rule is invalid here!',
      },
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{3 + \\sin x}{x}$.',
        c: '$0$',
        d: ['$3$', 'Does Not Exist', '$1$'],
        h: 'Since $-1 \\le \\sin x \\le 1$, bound the numerator between $2$ and $4$.',
        e: '$\\frac{2}{x} \\le \\frac{3 + \\sin x}{x} \\le \\frac{4}{x}$. Both bounds approach $0$ as $x\\to\\infty$, so the limit is $0$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to 0^+} x \\ln x$ by rewriting it as $\\lim_{x\\to 0^+} \\frac{\\ln x}{1/x}$.',
        c: '$0$',
        d: ['$-\\infty$', '$-1$', '$1$'],
        h: 'The rewritten form is $-\\infty / \\infty$, so apply L\'Hôpital\'s Rule.',
        e: '$\\lim_{x\\to 0^+}\\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+}(-x) = 0$.',
      },
    ];
    for (const sc of sqzCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.8, §4.7 • Packet #24(d)',
        difficulty: 'Standard',
        prompt: sc.p,
        correct: sc.c,
        distractors: sc.d,
        hint: sc.h,
        explanation: sc.e,
      });
    }
  }

  return b.build();
}
