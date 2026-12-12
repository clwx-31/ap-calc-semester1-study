import type { PracticeBankProblem } from '../../types/study';
import {
  BankBuilder,
  fmtDec,
  fmtFrac,
  fmtLinear,
  fmtQuad,
} from './helpers';

export function buildModule2Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-2', 'm2-b');

  // =========================================================================
  // TOPIC 1: Power Rule, Negative & Fractional Exponents (16 problems)
  // =========================================================================
  {
    const topic = 'Power, Negative & Radical Rules';

    // 1.1 Polynomial derivatives evaluated at a point — 8 problems
    const polyCases: [number, number, number, number, number][] = [
      [3, -4, 5, 2, 1],
      [2, 3, -6, 1, 2],
      [-1, 5, 2, -7, 3],
      [4, -1, 0, 9, -1],
      [1, -6, 9, -2, 2],
      [-2, 3, 4, 5, -2],
      [5, 0, -8, 3, 1],
      [2, -3, 1, 4, 3],
    ];
    for (const [a, bb, c, d, x0] of polyCases) {
      // f(x) = a x^3 + b x^2 + c x + d
      const deriv = 3 * a * x0 * x0 + 2 * bb * x0 + c;
      b.num({
        topic,
        sourceRef: 'HH §3.1',
        difficulty: 'Core',
        prompt: `Let $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^3 ${bb === 0 ? '' : bb > 0 ? `+ ${bb === 1 ? '' : bb}x^2` : `- ${Math.abs(bb) === 1 ? '' : Math.abs(bb)}x^2`} ${c === 0 ? '' : c > 0 ? `+ ${c === 1 ? '' : c}x` : `- ${Math.abs(c) === 1 ? '' : Math.abs(c)}x`} ${d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`}$. Find $f'(${x0})$.`,
        answer: deriv,
        display: `$${deriv}$`,
        hint: 'Differentiate term by term using $\\frac{d}{dx}[x^n] = nx^{n-1}$, then plug in $x = ' + x0 + '$.',
        explanation: `$f'(x) = ${fmtQuad(3 * a, 2 * bb, c)}$. Plugging in $x = ${x0}$ gives $f'(${x0}) = ${deriv}$.`,
      });
    }

    // 1.2 Packet #11(c) style: fractional & negative exponents — 8 problems
    const fracPow: [number, number, number][] = [
      [1, 1, 1], // x^(3/2) + x^(-5/2) at x=1 -> 3/2 - 5/2 = -1
      [2, 4, 1], // 2x^(3/2) + 4x^(-1/2) at x=1 -> 3 - 2 = 1
      [4, 8, 4], // 4x^(1/2) + 8x^(-1/2) at x=4 -> 1 - 1/2 = 1/2
      [6, 16, 4], // 6x^(1/2) + 16x^(-1/2) at x=4 -> 3/2 - 1 = 1/2
      [2, 9, 9], // 2x^(3/2) - ... let's do clean formula below
      [1, 12, 1],
      [3, 6, 1],
      [8, 32, 4],
    ];
    for (let i = 0; i < fracPow.length; i++) {
      const [A, B, x0] = fracPow[i];
      if (i % 2 === 0) {
        // f(x) = A x sqrt(x) + B / sqrt(x) = A x^(3/2) + B x^(-1/2)
        // f'(x) = (3A/2) x^(1/2) - (B/2) x^(-3/2)
        const s = Math.sqrt(x0);
        const ans = (1.5 * A) * s - (0.5 * B) / (x0 * s);
        const num = 3 * A * x0 * x0 - B;
        const den = 2 * x0 * s;
        b.num({
          topic,
          sourceRef: 'HH §3.1 • Packet #11(c)',
          difficulty: 'Standard',
          prompt: `Let $v(x) = ${A === 1 ? '' : A}x\\sqrt{x} + \\frac{${B}}{\\sqrt{x}}$. Evaluate $v'(${x0})$.`,
          answer: ans,
          display: `$${fmtFrac(num, den)}$`,
          hint: `Rewrite $v(x) = ${A === 1 ? '' : A}x^{3/2} + ${B}x^{-1/2}$ before applying the Power Rule.`,
          explanation: `$v'(x) = ${fmtFrac(3 * A, 2)}x^{1/2} - ${fmtFrac(B, 2)}x^{-3/2}$. At $x = ${x0}$ (with $\\sqrt{${x0}} = ${s}$): $v'(${x0}) = ${fmtFrac(num, den)}$.`,
        });
      } else {
        // f(x) = (A x^3 + B) / x = A x^2 + B x^(-1) => f'(x) = 2Ax - B/x^2
        const ans = 2 * A * x0 - B / (x0 * x0);
        const num = 2 * A * x0 * x0 * x0 - B;
        const den = x0 * x0;
        b.num({
          topic,
          sourceRef: 'HH §3.1',
          difficulty: 'Core',
          prompt: `Differentiate $f(x) = \\frac{${A === 1 ? '' : A}x^3 + ${B}}{x}$ by splitting the fraction first, then find $f'(${x0})$.`,
          answer: ans,
          display: `$${fmtFrac(num, den)}$`,
          hint: `Rewrite as $f(x) = ${A === 1 ? '' : A}x^2 + ${B}x^{-1}$ to avoid the Quotient Rule.`,
          explanation: `$f(x) = ${A === 1 ? '' : A}x^2 + ${B}x^{-1} \\implies f'(x) = ${2 * A}x - \\frac{${B}}{x^2}$. At $x=${x0}$, $f'(${x0}) = ${fmtFrac(num, den)}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 2: Product & Quotient Rules (18 problems)
  // =========================================================================
  {
    const topic = 'Product & Quotient Rules';

    // 2.1 Linear-over-linear quotient rule (Packet #11b) — 9 problems
    const quotCases: [number, number, number, number, number][] = [
      [1, 2, 1, -1, 3], // Packet #11(b): (x+2)/(x-1) => -3/(x-1)^2
      [2, 1, 1, 3, 1],
      [3, -4, 2, 1, 2],
      [5, 2, 1, -2, 4],
      [1, -5, 3, 2, 1],
      [4, 3, 2, -1, 2],
      [2, -7, 1, 4, -2],
      [3, 5, 1, -3, 5],
      [6, -1, 2, 3, 0],
    ];
    for (const [a, b0, c, d, x0] of quotCases) {
      // d/dx [(ax+b)/(cx+d)] = (ad - bc)/(cx+d)^2
      const num = a * d - b0 * c;
      const denBase = c * x0 + d;
      const den = denBase * denBase;
      b.num({
        topic,
        sourceRef: 'HH §3.3 • Packet #11(b)',
        difficulty: 'Core',
        prompt: `Let $h(x) = \\frac{${fmtLinear(a, b0)}}{${fmtLinear(c, d)}}$. Find $h'(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: 'Use Quotient Rule: $\\frac{\\text{lo}\\cdot d(\\text{hi}) - \\text{hi}\\cdot d(\\text{lo})}{\\text{lo}^2}$.',
        explanation: `$h'(x) = \\frac{${a}(${fmtLinear(c, d)}) - ${c}(${fmtLinear(a, b0)})}{(${fmtLinear(c, d)})^2} = \\frac{${num}}{(${fmtLinear(c, d)})^2}$. At $x=${x0}$, $h'(${x0}) = ${fmtFrac(num, den)}$.`,
      });
    }

    // 2.2 Product rule with polynomials, exponentials & trig (Packet #11a, HH §3.3) — 9 problems
    const prodCases: [number, number, number, number][] = [
      [1, 1, 2, 1], // (x^2 + x + 1)(x^2 + 2) at x=1 -> Packet #11a!
      [2, -1, 3, 1],
      [1, 3, -1, 2],
      [3, 2, 1, -1],
      [1, -2, 4, 2],
    ];
    for (const [a, b0, c, x0] of prodCases) {
      // f(x) = (x^2 + a x + b0)(x^2 + c)
      const u = x0 * x0 + a * x0 + b0;
      const up = 2 * x0 + a;
      const v = x0 * x0 + c;
      const vp = 2 * x0;
      const ans = up * v + u * vp;
      b.num({
        topic,
        sourceRef: 'HH §3.3 • Packet #11(a)',
        difficulty: 'Standard',
        prompt: `Let $G(x) = (${fmtQuad(1, a, b0)})(${fmtQuad(1, 0, c)})$. Find $G'(${x0})$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: 'Apply the Product Rule $(uv)\' = u\'v + uv\'$ and evaluate each piece at $x = ' + x0 + '$.',
        explanation: `At $x=${x0}$: $u=${u}, u'=${up}, v=${v}, v'=${vp}$. Thus $G'(${x0}) = (${up})(${v}) + (${u})(${vp}) = ${ans}$.`,
      });
    }

    const pqMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Differentiate $f(x) = x^3 e^x$.',
        c: '$x^2 e^x (x + 3)$',
        d: ['$3x^2 e^x$', '$x^3 e^x + 3x^2$', '$3x^2 e^{x-1}$'],
        h: 'Use Product Rule: $(x^3)\'e^x + x^3(e^x)\'$, then factor out $x^2 e^x$.',
        e: '$f\'(x) = 3x^2 e^x + x^3 e^x = x^2 e^x(x + 3)$.',
      },
      {
        p: 'Differentiate $g(x) = \\frac{e^x}{x}$.',
        c: '$\\frac{e^x(x - 1)}{x^2}$',
        d: ['$\\frac{e^x(1 - x)}{x^2}$', '$\\frac{e^x}{1}$', '$\\frac{e^x(x + 1)}{x^2}$'],
        h: 'Quotient Rule: lo $d$(hi) $-$ hi $d$(lo) over lo squared.',
        e: '$g\'(x) = \\frac{x e^x - e^x(1)}{x^2} = \\frac{e^x(x - 1)}{x^2}$.',
      },
      {
        p: 'Differentiate $y = x^2 \\ln x$.',
        c: '$2x\\ln x + x$',
        d: ['$2x\\ln x + 1$', '$\\frac{2x}{x} = 2$', '$x^2 + 2x\\ln x$'],
        h: 'Product Rule: $(x^2)\'\\ln x + x^2(\\frac{1}{x})$.',
        e: '$y\' = 2x\\ln x + x^2\\cdot\\frac{1}{x} = 2x\\ln x + x$.',
      },
      {
        p: 'Differentiate $y = \\frac{\\sin x}{1 + \\cos x}$ and simplify using $\\sin^2 x + \\cos^2 x = 1$.',
        c: '$\\frac{1}{1 + \\cos x}$',
        d: ['$\\frac{\\cos x}{1 + \\cos x}$', '$\\frac{-1}{1 + \\cos x}$', '$\\frac{1}{(1 + \\cos x)^2}$'],
        h: 'Apply Quotient Rule, then simplify $\\cos^2 x + \\sin^2 x = 1$ in the numerator.',
        e: '$y\' = \\frac{\\cos x(1+\\cos x) - \\sin x(-\\sin x)}{(1+\\cos x)^2} = \\frac{\\cos x + 1}{(1+\\cos x)^2} = \\frac{1}{1+\\cos x}$.',
      },
    ];
    for (const q of pqMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.3 • Packet #14(e)',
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
  // TOPIC 3: Tangent Lines & Local Linearization (18 problems)
  // =========================================================================
  {
    const topic = 'Tangent Lines & Linearization';

    // 3.1 Tangent line y-intercept or evaluation (Packet #8, HH §2.2, §3.9) — 10 problems
    const tanPoly: [number, number, number, number][] = [
      [1, -3, 2, 2],
      [2, 1, -4, 1],
      [-1, 4, 1, 3],
      [3, -2, 5, -1],
      [1, 2, -3, -2],
    ];
    for (const [a, bb, c, x0] of tanPoly) {
      const y0 = a * x0 * x0 + bb * x0 + c;
      const m = 2 * a * x0 + bb;
      const bInt = y0 - m * x0;
      b.num({
        topic,
        sourceRef: 'HH §2.2 • Packet #8',
        difficulty: 'Core',
        prompt: `Find the **$y$-intercept** of the line tangent to $y = ${fmtQuad(a, bb, c)}$ at $x = ${x0}$.`,
        answer: bInt,
        display: `$${bInt}$`,
        hint: `Find $y_0 = f(${x0})$ and slope $m = f'(${x0})$, then rewrite $y - y_0 = m(x - x_0)$ in $y = mx + b$ form.`,
        explanation: `$f(${x0}) = ${y0}$ and $f'(x) = ${fmtLinear(2 * a, bb)} \\implies m = ${m}$. Tangent line: $y = ${m}(x - (${x0})) + ${y0} = ${fmtLinear(m, bInt)}$, so the $y$-intercept is $${bInt}$.`,
      });
    }

    // 3.2 Local linearization L(x) estimates (HH §3.9) — 5 problems
    const linCases: [number, number][] = [
      [4, 4.1],
      [9, 9.3],
      [16, 15.8],
      [25, 25.5],
      [1, 1.06],
    ];
    for (const [a, xEval] of linCases) {
      const rt = Math.sqrt(a);
      const slope = 1 / (2 * rt);
      const approx = rt + slope * (xEval - a);
      b.num({
        topic,
        sourceRef: 'HH §3.9',
        difficulty: 'Standard',
        prompt: `Use the tangent line (local linearization) of $f(x) = \\sqrt{x}$ at $a = ${a}$ to approximate $\\sqrt{${xEval}}$.`,
        answer: approx,
        display: `$${fmtDec(approx, 4)}$`,
        tolerance: 0.005,
        hint: `Compute $L(x) = \\sqrt{${a}} + \\frac{1}{2\\sqrt{${a}}}(x - ${a})$ and plug in $x = ${xEval}$.`,
        explanation: `$f(${a}) = ${rt}$ and $f'(${a}) = \\frac{1}{${2 * rt}}$. Thus $L(${xEval}) = ${rt} + \\frac{${fmtDec(xEval - a, 2)}}{${2 * rt}} = ${fmtDec(approx, 4)}$.`,
      });
    }

    // 3.3 Conceptual tangent/normal/over-underestimate — 3 problems
    b.mcq({
      topic,
      sourceRef: 'HH §3.9',
      difficulty: 'Standard',
      prompt: 'Since $f(x) = \\sqrt{x}$ is concave down ($f\'\'(x) < 0$) for all $x > 0$, any tangent-line approximation $L(x)$ to $\\sqrt{x}$ is always an:',
      correct: 'Overestimate of $\\sqrt{x}$',
      distractors: ['Underestimate of $\\sqrt{x}$', 'Exact value', 'Overestimate for $x > a$ and underestimate for $x < a$'],
      hint: 'Picture a concave-down arch: does the tangent line sit above or below the curve?',
      explanation: 'For a concave-down curve, the tangent line lies **above** the graph near the point of tangency, so $L(x) > f(x)$ (an overestimate).',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(a)',
      difficulty: 'Core',
      prompt: 'Find the equation of the tangent line to $y = \\frac{1}{\\sqrt{x}}$ at $(1, 1)$.',
      correct: '$y = -\\frac{1}{2}x + \\frac{3}{2}$',
      distractors: ['$y = \\frac{1}{2}x + \\frac{1}{2}$', '$y = -x + 2$', '$y = -\\frac{1}{2}x + 1$'],
      hint: 'Write $y = x^{-1/2}$, find $y\'(1) = -\\frac{1}{2}$, and use point-slope form.',
      explanation: '$y\' = -\\frac{1}{2}x^{-3/2} \\implies m = -\\frac{1}{2}$. Then $y - 1 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{3}{2}$.',
    });

    b.num({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(c)',
      difficulty: 'Challenge',
      prompt: 'Find the slope of the tangent line to $y = \\frac{\\sqrt{x}}{x + 1}$ at $(4, 0.4)$.',
      answer: -0.03,
      display: '$-\\frac{3}{100} = -0.03$',
      tolerance: 0.002,
      hint: 'Apply Quotient Rule: $y\' = \\frac{\\frac{1}{2\\sqrt{x}}(x+1) - \\sqrt{x}}{(x+1)^2}$, then plug in $x = 4$.',
      explanation: 'At $x = 4$: $y\'(4) = \\frac{\\frac{1}{4}(5) - 2}{25} = \\frac{5/4 - 8/4}{25} = -\\frac{3}{100} = -0.03$.',
    });

    // 3.4 Normal line slopes & horizontal tangent locations — 5 problems
    const normCases: [number, number, number][] = [
      [1, 2, 1],  // y = x^2 + 2x at x=1 => m_tan = 4 => m_norm = -1/4
      [2, -3, 2], // y = 2x^2 - 3x at x=2 => m_tan = 5 => m_norm = -1/5
      [1, -5, 1], // y = x^2 - 5x at x=1 => m_tan = -3 => m_norm = 1/3
    ];
    for (const [a, bb, x0] of normCases) {
      const mTan = 2 * a * x0 + bb;
      const mNorm = -1 / mTan;
      b.num({
        topic,
        sourceRef: 'HH §2.2',
        difficulty: 'Standard',
        prompt: `Find the slope of the **normal line** (perpendicular to the tangent line) to $y = ${fmtQuad(a, bb, 0)}$ at $x = ${x0}$.`,
        answer: mNorm,
        display: `$${fmtFrac(-1, mTan)}$`,
        hint: 'First compute the tangent slope $m_{\\text{tan}} = f\'(' + x0 + ')$, then take the negative reciprocal $-1/m_{\\text{tan}}$.',
        explanation: `$f'(x) = ${fmtLinear(2 * a, bb)} \\implies m_{\\text{tan}} = ${mTan}$. Therefore $m_{\\text{normal}} = -\\frac{1}{${mTan}} = ${fmtFrac(-1, mTan)}$.`,
      });
    }

    b.num({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(b)',
      difficulty: 'Core',
      prompt: 'At what $x$-value does $g(x) = 1 - x^3$ have a horizontal tangent line?',
      answer: 0,
      display: '$x = 0$',
      hint: 'Set $g\'(x) = -3x^2 = 0$.',
      explanation: '$g\'(x) = -3x^2 = 0 \\implies x = 0$ (where the tangent line is $y = 1$).',
    });

    b.num({
      topic,
      sourceRef: 'HH §3.9',
      difficulty: 'Standard',
      prompt: 'Use the tangent line to $f(x) = e^x$ at $a = 0$ to approximate $e^{0.15}$.',
      answer: 1.15,
      display: '$1.15$',
      tolerance: 0.005,
      hint: 'Near $x = 0$, $e^x \\approx 1 + x$.',
      explanation: '$f(0) = 1$ and $f\'(0) = 1$, so $L(x) = 1 + x \\implies L(0.15) = 1.15$.',
    });
  }

  // =========================================================================
  // TOPIC 4: Differentiability & Piecewise Smoothness (14 problems)
  // =========================================================================
  {
    const topic = 'Differentiability & Smoothness';

    // 4.1 Solve for (a, b) so piecewise is differentiable (HH §2.6) — 7 problems
    const diffAB: [number, number, number][] = [
      [1, 2, 1], // x^2 + 1 vs ax+b at x=1: a=2, b=0
      [2, 1, 3], // x^2 + 3 at x=2: f(2)=7, f'(2)=4 => a=4, b=-1
      [3, 1, -2], // x^2 - 2 at x=3: f(3)=7, f'(3)=6 => a=6, b=-11
      [1, 3, 2], // 3x^2 + 2 at x=1: f(1)=5, f'(1)=6 => a=6, b=-1
      [2, 2, -1], // 2x^2 - 1 at x=2: f(2)=7, f'(2)=8 => a=8, b=-9
      [-1, 2, 5], // 2x^2 + 5 at x=-1: f(-1)=7, f'(-1)=-4 => a=-4, b=3
      [2, 1, 0], // x^2 at x=2: a=4, b=-4
    ];
    for (const [c, k, d] of diffAB) {
      // left: k x^2 + d, right: a x + b at x = c
      const aVal = 2 * k * c;
      const yVal = k * c * c + d;
      const bVal = yVal - aVal * c;
      b.num({
        topic,
        sourceRef: 'HH §2.6 • Packet #12',
        difficulty: 'Standard',
        prompt: `Find the value of $b$ so that $f(x) = \\begin{cases} ${fmtQuad(k, 0, d)} & x \\le ${c} \\\\ ax + b & x > ${c} \\end{cases}$ is **differentiable** at $x = ${c}$.`,
        answer: bVal,
        display: `$${bVal}$`,
        hint: `First match slopes at $x = ${c}$ to find $a$, then match function values to solve for $b$.`,
        explanation: `Slope match: $a = ${2 * k}(${c}) = ${aVal}$. Continuity match: $${yVal} = ${aVal}(${c}) + b \\implies b = ${yVal} - ${aVal * c} = ${bVal}$.`,
      });
    }

    // 4.2 Conceptual & Packet #12 differentiability checks — 7 problems
    const diffMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Determine whether $f(x) = \\begin{cases} 2 - x & x \\le 1 \\\\ x^2 - 2x + 2 & x > 1 \\end{cases}$ is continuous and differentiable at $x = 1$.',
        c: 'Continuous at $x = 1$, NOT differentiable ($f\'_-(1) = -1 \\neq 0 = f\'_+(1)$)',
        d: [
          'Both continuous and differentiable at $x = 1$',
          'Neither continuous nor differentiable at $x = 1$',
          'Differentiable at $x = 1$, NOT continuous',
        ],
        h: 'Check $y$-values at $x=1$ first, then compare one-sided derivatives.',
        e: 'Both branches equal $1$ at $x=1$ (continuous), but $f\'_-(1) = -1$ and $f\'_+(1) = 2(1)-2 = 0$, forming a sharp corner.',
      },
      {
        p: 'At $x = 0$, why does $f(x) = x^{1/3}$ fail to be differentiable?',
        c: 'Vertical tangent line ($f\'(x) = \\frac{1}{3x^{2/3}} \\to \\infty$)',
        d: ['Jump discontinuity', 'Sharp corner with finite unequal slopes', 'Function is undefined at $x = 0$'],
        h: 'Compute $f\'(x) = \\frac{1}{3}x^{-2/3}$ as $x \\to 0$.',
        e: '$f(x)=x^{1/3}$ is continuous at $0$, but its slope blows up to $+\\infty$ from both sides (vertical tangent).',
      },
      {
        p: 'At $x = 0$, how does $g(x) = x^{2/3}$ fail to be differentiable?',
        c: 'Cusp ($f\'(x) \\to -\\infty$ from the left and $+\\infty$ from the right)',
        d: ['Removable discontinuity', 'Horizontal tangent', 'Finite corner with slopes $\\pm 1$'],
        h: 'Check $g\'(x) = \\frac{2}{3x^{1/3}}$ as $x \\to 0^-$ and $x \\to 0^+$.',
        e: 'Since $g\'(x) \\to -\\infty$ on the left and $+\\infty$ on the right, $g$ has a sharp vertical cusp at $x = 0$.',
      },
      {
        p: 'Which implication is ALWAYS mathematically true?',
        c: 'If $f$ is differentiable at $c$, then $f$ is continuous at $c$',
        d: [
          'If $f$ is continuous at $c$, then $f$ is differentiable at $c$',
          'If $\\lim_{x\\to c} f(x)$ exists, then $f$ is differentiable at $c$',
          'If $f\'(c) = 0$, then $f(c) = 0$',
        ],
        h: 'Think of $f(x) = |x|$ at $x = 0$ as a counterexample to the converse.',
        e: 'Differentiability implies continuity, but continuity does NOT imply differentiability (e.g., $|x|$ is continuous at $0$ but not differentiable there).',
      },
      {
        p: 'At which $x$-value is $f(x) = |3x - 12|$ NOT differentiable?',
        c: '$x = 4$',
        d: ['$x = 0$', '$x = 3$', '$x = -4$'],
        h: 'Absolute value creates a corner where the inside expression equals $0$.',
        e: '$3x - 12 = 0 \\implies x = 4$, where the slope jumps from $-3$ to $+3$.',
      },
      {
        p: 'For $f(x) = \\begin{cases} x^2 & x \\le 2 \\\\ 4x - 4 & x > 2 \\end{cases}$, is $f$ differentiable at $x = 2$?',
        c: 'Yes, both continuous ($f(2)=4$) and $f\'_-(2) = f\'_+(2) = 4$',
        d: [
          'Continuous but NOT differentiable',
          'Neither continuous nor differentiable',
          'Differentiable with $f\'(2) = 2$',
        ],
        h: 'Check both $y$-values and derivatives at $x = 2$.',
        e: '$2^2 = 4 = 4(2)-4$ (continuous) and $2(2) = 4 = 4$ (matching slopes), so $f$ is differentiable at $x = 2$ with $f\'(2)=4$.',
      },
      {
        p: 'If $f$ is continuous at $x = 3$ and $f\'(x)$ changes smoothly from negative to positive at $x = 3$, what can be concluded?',
        c: '$f\'(3) = 0$ and $f$ has a local minimum at $x = 3$',
        d: [
          '$f$ is not differentiable at $x = 3$',
          '$f$ has a local maximum at $x = 3$',
          '$f(3) = 0$',
        ],
        h: 'A smooth sign change in $f\'$ passes through $0$.',
        e: 'Passing smoothly from $f\' < 0$ to $f\' > 0$ means $f\'(3) = 0$ and $f$ changes from decreasing to increasing (local min).',
      },
    ];
    for (const dm of diffMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §2.6 • Packet #12',
        difficulty: 'Standard',
        prompt: dm.p,
        correct: dm.c,
        distractors: dm.d,
        hint: dm.h,
        explanation: dm.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Chain Rule — Symbolic & Nested (18 problems)
  // =========================================================================
  {
    const topic = 'Chain Rule (Symbolic & Nested)';

    // 5.1 Numeric Chain Rule evaluations — 10 problems
    const crNum: [number, number, number, number][] = [
      [2, 1, 3, 1], // (2x+1)^3 at x=1 -> 3(3)^2 * 2 = 54
      [3, -2, 4, 1], // (3x-2)^4 at x=1 -> 4(1)^3 * 3 = 12
      [4, -3, 3, 1], // 3(1)^2*4 = 12
      [2, -5, 5, 3], // (2x-5)^5 at x=3 -> 5(1)^4 * 2 = 10
      [-2, 5, 3, 2], // (-2x+5)^3 at x=2 -> 3(1)^2*(-2) = -6
    ];
    for (const [m, b0, n, x0] of crNum) {
      const inner = m * x0 + b0;
      const ans = n * Math.pow(inner, n - 1) * m;
      b.num({
        topic,
        sourceRef: 'HH §3.4',
        difficulty: 'Core',
        prompt: `Let $f(x) = (${fmtLinear(m, b0)})^{${n}}$. Find $f'(${x0})$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Apply the Chain Rule: $f'(x) = ${n}(${fmtLinear(m, b0)})^{${n - 1}} \\cdot (${m})$.`,
        explanation: `$f'(${x0}) = ${n}(${inner})^{${n - 1}} \\cdot (${m}) = ${ans}$.`,
      });
    }

    // Radical quadratic chain rule (Packet #14b): sqrt(x^2 + bx + c) at clean square
    const radCR: [number, number, number][] = [
      [-7, 0, 8], // sqrt(x^2 - 7x) at x=8 -> (16-7)/(2*sqrt(8)) wait not square -> let's pick clean!
      [-5, 0, 9], // 81-45=36, sqrt=6 -> (18-5)/12 = 13/12
      [3, 0, 1],  // 1+3=4, sqrt=2 -> (2+3)/4 = 5/4
      [-3, 0, 4], // 16-12=4, sqrt=2 -> (8-3)/4 = 5/4
      [8, 0, 1],  // 1+8=9, sqrt=3 -> (2+8)/6 = 5/3
      [-8, 0, 9], // 81-72=9, sqrt=3 -> (18-8)/6 = 5/3
    ];
    for (const [bb, c, x0] of radCR.slice(1)) {
      const inside = x0 * x0 + bb * x0 + c;
      const rt = Math.sqrt(inside);
      const num = 2 * x0 + bb;
      const den = 2 * rt;
      b.num({
        topic,
        sourceRef: 'HH §3.4 • Packet #14(b)',
        difficulty: 'Standard',
        prompt: `Let $g(x) = \\sqrt{${fmtQuad(1, bb, c)}}$. Find $g'(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Use $\\frac{d}{dx}[\\sqrt{u}] = \\frac{u'}{2\\sqrt{u}}$.`,
        explanation: `$g'(x) = \\frac{${fmtLinear(2, bb)}}{2\\sqrt{${fmtQuad(1, bb, c)}}}$. At $x = ${x0}$: $g'(${x0}) = \\frac{${num}}{2\\sqrt{${inside}}} = ${fmtFrac(num, den)}$.`,
      });
    }

    // 5.2 Symbolic Chain Rule MCQs (Packet #14a, c, d & nested) — 8 problems
    const crMcq: { p: string; c: string; d: string[]; h: string; e: string; diff: 'Core' | 'Standard' | 'Challenge' }[] = [
      {
        p: 'Differentiate $y = \\sin(\\sqrt{x})$.',
        c: '$\\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$',
        d: ['$\\cos(\\sqrt{x})$', '$\\frac{\\cos(x)}{2\\sqrt{x}}$', '$-\\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$'],
        h: 'Outer function is $\\sin(u)$, inner is $u = x^{1/2}$.',
        e: '$y\' = \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$.',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = \\tan^2(x^3)$.',
        c: '$6x^2 \\tan(x^3)\\sec^2(x^3)$',
        d: ['$2\\tan(x^3)\\sec^2(x^3)$', '$6x^2\\sec^2(x^3)$', '$2\\sec^4(x^3)\\cdot 3x^2$'],
        h: 'There are THREE nested layers: $(\\cdot)^2$, $\\tan(\\cdot)$, and $x^3$.',
        e: '$y\' = 2\\tan(x^3) \\cdot \\sec^2(x^3) \\cdot 3x^2 = 6x^2\\tan(x^3)\\sec^2(x^3)$.',
        diff: 'Challenge',
      },
      {
        p: 'Differentiate $F(y) = \\left(\\frac{y - 6}{y + 7}\\right)^3$.',
        c: '$\\frac{39(y - 6)^2}{(y + 7)^4}$',
        d: ['$3\\left(\\frac{y - 6}{y + 7}\\right)^2$', '$\\frac{3(y - 6)^2}{(y + 7)^4}$', '$\\frac{-39(y - 6)^2}{(y + 7)^4}$'],
        h: 'Combine the Power Chain Rule with the Quotient Rule on the inside.',
        e: '$F\'(y) = 3\\left(\\frac{y-6}{y+7}\\right)^2 \\cdot \\frac{(y+7)-(y-6)}{(y+7)^2} = \\frac{39(y-6)^2}{(y+7)^4}$.',
        diff: 'Challenge',
      },
      {
        p: 'Differentiate $y = \\cos^3(4x)$.',
        c: '$-12\\cos^2(4x)\\sin(4x)$',
        d: ['$12\\cos^2(4x)\\sin(4x)$', '$-3\\cos^2(4x)\\sin(4x)$', '$-12\\sin^2(4x)$'],
        h: 'Don\'t forget the minus sign from $(\\cos u)\' = -\\sin u$ AND the factor of $4$!',
        e: '$y\' = 3\\cos^2(4x) \\cdot (-\\sin(4x)) \\cdot 4 = -12\\cos^2(4x)\\sin(4x)$.',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = e^{\\sin(2x)}$.',
        c: '$2\\cos(2x)e^{\\sin(2x)}$',
        d: ['$\\cos(2x)e^{\\sin(2x)}$', '$e^{2\\cos(2x)}$', '$-2\\cos(2x)e^{\\sin(2x)}$'],
        h: 'Apply Chain Rule twice: $e^u \\to \\sin(2x) \\to 2x$.',
        e: '$y\' = e^{\\sin(2x)} \\cdot \\cos(2x) \\cdot 2 = 2\\cos(2x)e^{\\sin(2x)}$.',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = \\ln(\\sec x + \\tan x)$.',
        c: '$\\sec x$',
        d: ['$\\tan x$', '$\\frac{1}{\\sec x + \\tan x}$', '$\\sec^2 x$'],
        h: 'Factor $\\sec x$ out of the numerator $(\\sec x\\tan x + \\sec^2 x)$.',
        e: '$y\' = \\frac{\\sec x\\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$.',
        diff: 'Challenge',
      },
      {
        p: 'Differentiate $y = (3x^2 + 1)^{-4}$.',
        c: '$\\frac{-24x}{(3x^2 + 1)^5}$',
        d: ['$\\frac{-4}{(3x^2 + 1)^5}$', '$\\frac{-24x}{(3x^2 + 1)^3}$', '$\\frac{24x}{(3x^2 + 1)^5}$'],
        h: 'Decrement $-4$ to $-5$, and multiply by $(3x^2+1)\' = 6x$.',
        e: '$y\' = -4(3x^2+1)^{-5}(6x) = \\frac{-24x}{(3x^2+1)^5}$.',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = \\sqrt{1 + \\sqrt{x}}$.',
        c: '$\\frac{1}{4\\sqrt{x}\\sqrt{1 + \\sqrt{x}}}$',
        d: ['$\\frac{1}{2\\sqrt{1 + \\sqrt{x}}}$', '$\\frac{1}{2\\sqrt{x}\\sqrt{1 + \\sqrt{x}}}$', '$\\frac{\\sqrt{x}}{4\\sqrt{1 + \\sqrt{x}}}$'],
        h: 'Apply the square-root derivative rule twice.',
        e: '$y\' = \\frac{1}{2\\sqrt{1+\\sqrt{x}}} \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{1}{4\\sqrt{x}\\sqrt{1+\\sqrt{x}}}$.',
        diff: 'Challenge',
      },
    ];
    for (const q of crMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.4 • Packet #14',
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
  // TOPIC 6: Chain, Product & Quotient Rules from Tables (14 problems)
  // =========================================================================
  {
    const topic = 'Derivatives from Tables';

    // Table 1 (Packet #15 exact table) + Table 2 (fresh table)
    const tables = [
      {
        headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
        data: {
          1: { f: 3, g: 2, fp: 4, gp: 6 },
          2: { f: 1, g: 8, fp: 5, gp: 7 },
          3: { f: 7, g: 2, fp: 7, gp: 9 },
        } as Record<number, { f: number; g: number; fp: number; gp: number }>,
      },
      {
        headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
        data: {
          1: { f: 2, g: 3, fp: -4, gp: 5 },
          2: { f: 3, g: 1, fp: 6, gp: -2 },
          3: { f: 1, g: 2, fp: 3, gp: 8 },
        } as Record<number, { f: number; g: number; fp: number; gp: number }>,
      },
    ];

    for (const tab of tables) {
      const rows = [1, 2, 3].map((x) => [
        String(x),
        String(tab.data[x].f),
        String(tab.data[x].g),
        String(tab.data[x].fp),
        String(tab.data[x].gp),
      ]);
      const tableObj = { headers: tab.headers, rows };

      // 1) h(x) = f(g(x)) at x = 1
      {
        const g1 = tab.data[1].g;
        const ans = tab.data[g1].fp * tab.data[1].gp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Core',
          prompt: 'Using the table below, if $h(x) = f(g(x))$, find $h\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$h\'(1) = f\'(g(1)) \\cdot g\'(1)$.',
          explanation: `$h'(1) = f'(g(1)) \\cdot g'(1) = f'(${g1}) \\cdot (${tab.data[1].gp}) = (${tab.data[g1].fp})(${tab.data[1].gp}) = ${ans}$.`,
        });
      }
      // 2) H(x) = g(f(x)) at x = 1
      {
        const f1 = tab.data[1].f;
        const ans = tab.data[f1].gp * tab.data[1].fp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Core',
          prompt: 'Using the table below, if $H(x) = g(f(x))$, find $H\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$H\'(1) = g\'(f(1)) \\cdot f\'(1)$.',
          explanation: `$H'(1) = g'(f(1)) \\cdot f'(1) = g'(${f1}) \\cdot (${tab.data[1].fp}) = (${tab.data[f1].gp})(${tab.data[1].fp}) = ${ans}$.`,
        });
      }
      // 3) P(x) = f(x) g(x) at x = 2
      {
        const d2 = tab.data[2];
        const ans = d2.fp * d2.g + d2.f * d2.gp;
        b.num({
          topic,
          sourceRef: 'HH §3.3',
          difficulty: 'Core',
          prompt: 'Using the table below, if $P(x) = f(x)\\cdot g(x)$, find $P\'(2)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: 'Product Rule: $P\'(2) = f\'(2)g(2) + f(2)g\'(2)$.',
          explanation: `$P'(2) = (${d2.fp})(${d2.g}) + (${d2.f})(${d2.gp}) = ${d2.fp * d2.g} + ${d2.f * d2.gp} = ${ans}$.`,
        });
      }
      // 4) Q(x) = f(x) / g(x) at x = 3
      {
        const d3 = tab.data[3];
        const num = d3.fp * d3.g - d3.f * d3.gp;
        const den = d3.g * d3.g;
        b.num({
          topic,
          sourceRef: 'HH §3.3',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $Q(x) = \\frac{f(x)}{g(x)}$, find $Q\'(3)$.',
          table: tableObj,
          answer: num / den,
          display: `$${fmtFrac(num, den)}$`,
          hint: 'Quotient Rule: $Q\'(3) = \\frac{f\'(3)g(3) - f(3)g\'(3)}{[g(3)]^2}$.',
          explanation: `$Q'(3) = \\frac{(${d3.fp})(${d3.g}) - (${d3.f})(${d3.gp})}{(${d3.g})^2} = ${fmtFrac(num, den)}$.`,
        });
      }
      // 5) K(x) = [f(x)]^2 at x = 1
      {
        const d1 = tab.data[1];
        const ans = 2 * d1.f * d1.fp;
        b.num({
          topic,
          sourceRef: 'HH §3.4',
          difficulty: 'Core',
          prompt: 'Using the table below, if $K(x) = [f(x)]^2$, find $K\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: 'Chain Rule: $K\'(1) = 2 f(1) f\'(1)$.',
          explanation: `$K'(1) = 2(${d1.f})(${d1.fp}) = ${ans}$.`,
        });
      }
      // 6) M(x) = f(x^2 + 1) at x = 1
      {
        const ans = tab.data[2].fp * 2;
        b.num({
          topic,
          sourceRef: 'HH §3.4',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $M(x) = f(x^2 + 1)$, find $M\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$M\'(x) = f\'(x^2 + 1) \\cdot 2x$.',
          explanation: `$M'(1) = f'(1^2 + 1) \\cdot 2(1) = f'(2) \\cdot 2 = (${tab.data[2].fp})(2) = ${ans}$.`,
        });
      }
      // 7) N(x) = f(g(3)) -> f(g(x)) at x = 3
      {
        const g3 = tab.data[3].g;
        const ans = tab.data[g3].fp * tab.data[3].gp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $N(x) = f(g(x))$, find $N\'(3)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$N\'(3) = f\'(g(3)) \\cdot g\'(3)$.',
          explanation: `$N'(3) = f'(${g3}) \\cdot (${tab.data[3].gp}) = (${tab.data[g3].fp})(${tab.data[3].gp}) = ${ans}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 7: Trig, Exp, Log & Inverse Trig Derivatives (20 problems)
  // =========================================================================
  {
    const topic = 'Trig, Exp, Log & Inverse Trig';

    const derivMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string; diff: 'Core' | 'Standard' | 'Challenge' }[] = [
      {
        p: 'Differentiate $y = \\arcsin(e^x)$.',
        c: '$\\frac{e^x}{\\sqrt{1 - e^{2x}}}$',
        d: ['$\\frac{1}{\\sqrt{1 - e^{2x}}}$', '$\\frac{e^x}{1 + e^{2x}}$', '$\\frac{e^x}{\\sqrt{1 - e^x}}$'],
        h: 'Use $\\frac{d}{dx}[\\arcsin u] = \\frac{u\'}{\\sqrt{1 - u^2}}$ with $u = e^x$.',
        e: '$y\' = \\frac{e^x}{\\sqrt{1 - (e^x)^2}} = \\frac{e^x}{\\sqrt{1 - e^{2x}}}$.',
        ref: 'HH §3.6 • Packet #14(g)',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = \\arctan(3x)$.',
        c: '$\\frac{3}{1 + 9x^2}$',
        d: ['$\\frac{1}{1 + 9x^2}$', '$\\frac{3}{1 + 3x^2}$', '$\\frac{3}{\\sqrt{1 - 9x^2}}$'],
        h: 'Use $\\frac{d}{dx}[\\arctan u] = \\frac{u\'}{1 + u^2}$ with $u = 3x$.',
        e: '$y\' = \\frac{3}{1 + (3x)^2} = \\frac{3}{1 + 9x^2}$.',
        ref: 'HH §3.6',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = \\arccos(2x)$.',
        c: '$\\frac{-2}{\\sqrt{1 - 4x^2}}$',
        d: ['$\\frac{2}{\\sqrt{1 - 4x^2}}$', '$\\frac{-1}{\\sqrt{1 - 4x^2}}$', '$\\frac{-2}{1 + 4x^2}$'],
        h: 'Remember $\\frac{d}{dx}[\\arccos u] = -\\frac{u\'}{\\sqrt{1 - u^2}}$.',
        e: '$y\' = -\\frac{2}{\\sqrt{1 - (2x)^2}} = \\frac{-2}{\\sqrt{1 - 4x^2}}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = \\ln(x^2 e^x)$ by expanding with log laws first.',
        c: '$\\frac{2}{x} + 1$',
        d: ['$\\frac{2}{x} + e^x$', '$\\frac{1}{x^2 e^x}$', '$\\frac{2x}{e^x}$'],
        h: 'Rewrite $\\ln(x^2 e^x) = 2\\ln x + x$.',
        e: '$\\ln(x^2 e^x) = 2\\ln x + \\ln(e^x) = 2\\ln x + x \\implies y\' = \\frac{2}{x} + 1$.',
        ref: 'HH §3.6 • Packet #14(h)',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = 2^{-t^2}$.',
        c: '$(-2t\\ln 2)\\cdot 2^{-t^2}$',
        d: ['$-2t\\cdot 2^{-t^2}$', '$-t^2 \\cdot 2^{-t^2 - 1}$', '$(2t\\ln 2)\\cdot 2^{-t^2}$'],
        h: 'Use $\\frac{d}{dt}[b^u] = (\\ln b)\\cdot b^u \\cdot u\'$.',
        e: '$y\' = (\\ln 2) \\cdot 2^{-t^2} \\cdot (-2t) = (-2t\\ln 2)2^{-t^2}$.',
        ref: 'HH §3.2, §3.4 • Packet #14(j)',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = 5^{3x}$.',
        c: '$3(\\ln 5)\\cdot 5^{3x}$',
        d: ['$3\\cdot 5^{3x}$', '$3x\\cdot 5^{3x-1}$', '$(\\ln 5)\\cdot 5^{3x}$'],
        h: 'Don\'t forget BOTH $\\ln 5$ and the Chain Rule factor $3$!',
        e: '$y\' = (\\ln 5)\\cdot 5^{3x} \\cdot 3 = 3(\\ln 5)5^{3x}$.',
        ref: 'HH §3.2, §3.4',
        diff: 'Core',
      },
      {
        p: 'Differentiate $h(\\theta) = \\theta\\csc\\theta - \\cot\\theta$.',
        c: '$\\csc\\theta - \\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta$',
        d: [
          '$\\csc\\theta + \\theta\\csc\\theta\\cot\\theta - \\csc^2\\theta$',
          '$-\\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta$',
          '$\\csc\\theta - \\theta\\csc^2\\theta$',
        ],
        h: 'Recall $(\\csc\\theta)\' = -\\csc\\theta\\cot\\theta$ and $(\\cot\\theta)\' = -\\csc^2\\theta$.',
        e: 'Product Rule on $\\theta\\csc\\theta$ gives $\\csc\\theta - \\theta\\csc\\theta\\cot\\theta$, and $-(\\cot\\theta)\' = +\\csc^2\\theta$.',
        ref: 'HH §3.5 • Packet #14(f)',
        diff: 'Challenge',
      },
      {
        p: 'Differentiate $y = \\sec(5x)$.',
        c: '$5\\sec(5x)\\tan(5x)$',
        d: ['$\\sec(5x)\\tan(5x)$', '$5\\sec^2(5x)$', '$-5\\sec(5x)\\tan(5x)$'],
        h: 'Recall $(\\sec u)\' = \\sec u\\tan u \\cdot u\'$.',
        e: '$y\' = \\sec(5x)\\tan(5x) \\cdot 5 = 5\\sec(5x)\\tan(5x)$.',
        ref: 'HH §3.5',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = \\cot(x^2)$.',
        c: '$-2x\\csc^2(x^2)$',
        d: ['$2x\\csc^2(x^2)$', '$-2x\\sec^2(x^2)$', '$-\\csc^2(x^2)$'],
        h: 'Co-functions always carry a minus sign: $(\\cot u)\' = -\\csc^2(u)\\cdot u\'$.',
        e: '$y\' = -\\csc^2(x^2)\\cdot 2x = -2x\\csc^2(x^2)$.',
        ref: 'HH §3.5',
        diff: 'Core',
      },
      {
        p: 'Differentiate $y = \\log_{10}(x^3 + 1)$.',
        c: '$\\frac{3x^2}{(x^3 + 1)\\ln 10}$',
        d: ['$\\frac{3x^2}{x^3 + 1}$', '$\\frac{3x^2 \\ln 10}{x^3 + 1}$', '$\\frac{1}{(x^3 + 1)\\ln 10}$'],
        h: 'Convert $\\log_{10}(u) = \\frac{\\ln u}{\\ln 10}$ first.',
        e: '$y\' = \\frac{1}{\\ln 10}\\cdot\\frac{3x^2}{x^3+1} = \\frac{3x^2}{(x^3+1)\\ln 10}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = \\ln\\left(\\frac{x^4}{(2x+1)^3}\\right)$.',
        c: '$\\frac{4}{x} - \\frac{6}{2x + 1}$',
        d: ['$\\frac{4}{x} - \\frac{3}{2x + 1}$', '$\\frac{4}{x} + \\frac{6}{2x + 1}$', '$\\frac{4x^3}{3(2x+1)^2}$'],
        h: 'Expand first: $4\\ln x - 3\\ln(2x+1)$.',
        e: '$y = 4\\ln x - 3\\ln(2x+1) \\implies y\' = \\frac{4}{x} - 3\\cdot\\frac{2}{2x+1} = \\frac{4}{x} - \\frac{6}{2x+1}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
      },
      {
        p: 'Differentiate $y = \\arctan(e^{2x})$.',
        c: '$\\frac{2e^{2x}}{1 + e^{4x}}$',
        d: ['$\\frac{e^{2x}}{1 + e^{4x}}$', '$\\frac{2e^{2x}}{1 + e^{2x}}$', '$\\frac{2e^{2x}}{\\sqrt{1 - e^{4x}}}$'],
        h: 'Use $\\frac{u\'}{1 + u^2}$ with $u = e^{2x}$, so $u^2 = e^{4x}$.',
        e: '$y\' = \\frac{2e^{2x}}{1 + (e^{2x})^2} = \\frac{2e^{2x}}{1 + e^{4x}}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
      },
    ];
    for (const q of derivMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: q.diff,
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 8 numeric evaluations of trig/exp/log/inv-trig derivatives
    const invNum: [string, string, number, string, string][] = [
      ['f(x) = \\arctan(2x)', '0', 2, '$2$', '$f\'(x) = \\frac{2}{1+4x^2} \\implies f\'(0) = 2$.'],
      ['f(x) = \\arctan(x)', '1', 0.5, '$\\frac{1}{2}$', '$f\'(x) = \\frac{1}{1+x^2} \\implies f\'(1) = \\frac{1}{2}$.'],
      ['f(x) = \\arcsin(x/2)', '1', 1 / Math.sqrt(3), '$\\frac{1}{\\sqrt{3}}$', '$f\'(x) = \\frac{1/2}{\\sqrt{1-x^2/4}} = \\frac{1}{\\sqrt{4-x^2}} \\implies f\'(1) = \\frac{1}{\\sqrt{3}}$.'],
      ['f(x) = \\ln(x^3 e^{2x})', '1', 5, '$5$', '$f(x) = 3\\ln x + 2x \\implies f\'(x) = \\frac{3}{x} + 2 \\implies f\'(1) = 5$.'],
      ['f(x) = e^{3x-3}', '1', 3, '$3$', '$f\'(x) = 3e^{3x-3} \\implies f\'(1) = 3e^0 = 3$.'],
      ['f(x) = \\tan(2x)', '0', 2, '$2$', '$f\'(x) = 2\\sec^2(2x) \\implies f\'(0) = 2(1) = 2$.'],
      ['f(x) = \\ln(x^2 + 3)', '1', 0.5, '$\\frac{1}{2}$', '$f\'(x) = \\frac{2x}{x^2+3} \\implies f\'(1) = \\frac{2}{4} = \\frac{1}{2}$.'],
      ['f(x) = x e^{1-x}', '1', 0, '$0$', '$f\'(x) = e^{1-x}(1 - x) \\implies f\'(1) = 0$.'],
    ];
    for (const [fn, pt, ans, disp, exp] of invNum) {
      b.num({
        topic,
        sourceRef: 'HH §3.2, §3.5, §3.6',
        difficulty: 'Standard',
        prompt: `Let $${fn}$. Evaluate $f'(${pt})$.`,
        answer: ans,
        display: disp,
        hint: 'Differentiate using the appropriate transcendental rule and Chain Rule, then substitute $x = ' + pt + '$.',
        explanation: exp,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Implicit & Logarithmic Differentiation (18 problems)
  // =========================================================================
  {
    const topic = 'Implicit & Logarithmic Diff.';

    // 8.1 Implicit differentiation numeric slope at a point — 10 problems
    // Family: a x^2 + b x y + c y^2 = k => 2ax + by + bxy' + 2cyy' = 0 => y' = -(2ax + by)/(bx + 2cy)
    const impPts: [number, number, number, number, number][] = [
      [1, 1, 1, 1, 2],  // x^2 + xy + y^2 = 7 at (1,2)
      [2, -1, 1, 1, 1], // 2x^2 - xy + y^2 = 2 at (1,1)
      [1, 2, -1, 2, 1], // x^2 + 2xy - y^2 = 7 at (2,1)
      [3, 1, 2, 1, -1], // 3x^2 + xy + 2y^2 = 4 at (1,-1)
      [1, -2, 3, 2, 1], // x^2 - 2xy + 3y^2 = 3 at (2,1)
      [2, 3, 1, -1, 2], // 2x^2 + 3xy + y^2 = 0 at (-1,2)
    ];
    for (const [a, bb, c, x0, y0] of impPts) {
      const k = a * x0 * x0 + bb * x0 * y0 + c * y0 * y0;
      const num = -(2 * a * x0 + bb * y0);
      const den = bb * x0 + 2 * c * y0;
      const eq = `${a === 1 ? '' : a}x^2 ${bb === 1 ? '+ xy' : bb === -1 ? '- xy' : bb > 0 ? `+ ${bb}xy` : `- ${Math.abs(bb)}xy`} ${c === 1 ? '+ y^2' : c === -1 ? '- y^2' : c > 0 ? `+ ${c}y^2` : `- ${Math.abs(c)}y^2`} = ${k}`;
      b.num({
        topic,
        sourceRef: 'HH §3.7 • Packet #16(a)',
        difficulty: 'Standard',
        prompt: `Find the slope $\\frac{dy}{dx}$ of the curve $${eq}$ at the point $(${x0}, ${y0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: 'Differentiate term by term w.r.t. $x$ (use Product Rule on the $xy$ term!), then plug in $(x, y) = (' + x0 + ', ' + y0 + ')$.',
        explanation: `Differentiating: $${2 * a}x ${bb >= 0 ? `+ ${bb}` : `- ${Math.abs(bb)}`}(y + x y') ${2 * c >= 0 ? `+ ${2 * c}` : `- ${Math.abs(2 * c)}`}y y' = 0$. Plugging in $(${x0}, ${y0})$ gives $y' = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$.`,
      });
    }

    // Cubic implicit (Packet #16a exact family): x^3 + a x^2 y + b y^2 = k
    const impCub: [number, number, number, number][] = [
      [1, 4, 1, 1], // x^3 + x^2 y + 4y^2 = 6 at (1,1) -> -(3+2)/(1+8) = -5/9
      [2, 3, 1, 1], // x^3 + 2x^2 y + 3y^2 = 6 at (1,1) -> -(3+4)/(2+6) = -7/8
      [-1, 2, 2, 1], // x^3 - x^2 y + 2y^2 = 6 at (2,1) -> -(12-4)/(-4+4) wait den=0! Let's use (1,2)
      [1, 2, 1, 2], // x^3 + x^2 y + 2y^2 = 11 at (1,2) -> -(3+4)/(1+8) = -7/9
    ];
    for (const [a, bb, x0, y0] of [impCub[0], impCub[1], impCub[3], [2, 1, -1, 2] as [number, number, number, number]]) {
      const k = x0 * x0 * x0 + a * x0 * x0 * y0 + bb * y0 * y0;
      const num = -(3 * x0 * x0 + 2 * a * x0 * y0);
      const den = a * x0 * x0 + 2 * bb * y0;
      b.num({
        topic,
        sourceRef: 'HH §3.7 • Packet #16(a)',
        difficulty: 'Standard',
        prompt: `For the curve $x^3 + ${a === 1 ? '' : a}x^2 y + ${bb === 1 ? '' : bb}y^2 = ${k}$, find $\\frac{dy}{dx}$ at $(${x0}, ${y0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Remember Product Rule on $${a === 1 ? '' : a}x^2 y$: $${2 * a}xy + ${a === 1 ? '' : a}x^2 y'$.`,
        explanation: `$3x^2 + ${2 * a}xy + ${a === 1 ? '' : a}x^2 y' + ${2 * bb}y y' = 0 \\implies y' = \\frac{-3x^2 - ${2 * a}xy}{${a === 1 ? '' : a}x^2 + ${2 * bb}y}$. At $(${x0},${y0})$, $y' = ${fmtFrac(num, den)}$.`,
      });
    }

    // 8.2 Implicit & Logarithmic Differentiation MCQs (Packet #14i, #16b, #16c) — 8 problems
    const impMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string }[] = [
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^{\\cos x}$ ($x > 0$).',
        c: '$x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$',
        d: [
          '$\\cos x \\cdot x^{\\cos x - 1}$',
          '$x^{\\cos x}\\left(\\frac{\\cos x}{x} + \\sin x\\ln x\\right)$',
          '$(\\ln x) x^{\\cos x}(-\\sin x)$',
        ],
        h: 'Take $\\ln$ of both sides: $\\ln y = \\cos x \\cdot \\ln x$, then differentiate implicitly.',
        e: '$\\frac{y\'}{y} = -\\sin x\\ln x + \\frac{\\cos x}{x} \\implies y\' = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$.',
        ref: 'HH §3.6 • Packet #14(i)',
      },
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^x$ ($x > 0$).',
        c: '$x^x(\\ln x + 1)$',
        d: ['$x\\cdot x^{x-1}$', '$x^x\\ln x$', '$x^x(\\ln x - 1)$'],
        h: 'Write $\\ln y = x\\ln x$ and differentiate both sides w.r.t. $x$.',
        e: '$\\frac{y\'}{y} = \\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1 \\implies y\' = x^x(\\ln x + 1)$.',
        ref: 'HH §3.6',
      },
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = (\\sin x)^x$ ($\\sin x > 0$).',
        c: '$(\\sin x)^x(\\ln(\\sin x) + x\\cot x)$',
        d: [
          '$x(\\sin x)^{x-1}\\cos x$',
          '$(\\sin x)^x(\\ln(\\sin x) + x\\tan x)$',
          '$(\\sin x)^x(\\cos x)$',
        ],
        h: 'Take $\\ln y = x\\ln(\\sin x)$, then apply Product Rule.',
        e: '$\\frac{y\'}{y} = \\ln(\\sin x) + x\\frac{\\cos x}{\\sin x} \\implies y\' = (\\sin x)^x(\\ln(\\sin x) + x\\cot x)$.',
        ref: 'HH §3.6',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $4\\cos x\\sin y = 1$.',
        c: '$\\tan x\\tan y$',
        d: ['$-\\tan x\\tan y$', '$\\cot x\\cot y$', '$\\frac{\\sin x}{\\cos y}$'],
        h: 'Apply Product Rule to $\\cos x \\cdot \\sin y$: $-\\sin x\\sin y + \\cos x\\cos y\\cdot y\' = 0$.',
        e: 'Solving for $y\'$: $y\' = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\tan x\\tan y$.',
        ref: 'HH §3.7 • Packet #16(c)',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $\\frac{y}{x - y} = x^2 + 1$.',
        c: '$\\frac{2x(x - y)^2 + y}{x}$',
        d: ['$\\frac{2x(x - y)^2 - y}{x}$', '$\\frac{2x(x - y) + y}{x}$', '$2x(x - y)^2$'],
        h: 'Use Quotient Rule on $\\frac{y}{x-y}$: $\\frac{y\'(x-y) - y(1 - y\')}{(x-y)^2} = 2x$ (notice the $yy\'$ terms cancel!).',
        e: '$\\frac{x y\' - y}{(x-y)^2} = 2x \\implies x y\' - y = 2x(x-y)^2 \\implies y\' = \\frac{2x(x-y)^2 + y}{x}$.',
        ref: 'HH §3.7 • Packet #16(b)',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $e^{xy} = 2y + x$.',
        c: '$\\frac{1 - y e^{xy}}{x e^{xy} - 2}$',
        d: ['$\\frac{1 + y e^{xy}}{x e^{xy} - 2}$', '$\\frac{1 - e^{xy}}{e^{xy} - 2}$', '$\\frac{y e^{xy} - 1}{x e^{xy} + 2}$'],
        h: 'Differentiate $e^{xy}$ as $e^{xy}(y + x y\')$.',
        e: '$e^{xy}(y + x y\') = 2y\' + 1 \\implies y\'(x e^{xy} - 2) = 1 - y e^{xy} \\implies y\' = \\frac{1 - y e^{xy}}{x e^{xy} - 2}$.',
        ref: 'HH §3.7',
      },
      {
        p: 'At what points does the circle $x^2 + y^2 = 25$ have a vertical tangent line?',
        c: '$(5, 0)$ and $(-5, 0)$',
        d: ['$(0, 5)$ and $(0, -5)$', '$(3, 4)$ and $(-3, -4)$', 'Nowhere'],
        h: 'A vertical tangent occurs where the denominator of $\\frac{dy}{dx} = -\\frac{x}{y}$ equals $0$ (with nonzero numerator).',
        e: '$y\' = -\\frac{x}{y}$ is undefined when $y = 0 \\implies x = \\pm 5$.',
        ref: 'HH §3.7',
      },
      {
        p: 'Use logarithmic differentiation to find $f\'(1)$ for $f(x) = x^{3x}$.',
        c: '$3$',
        d: ['$1$', '$3\\ln 3$', '$0$'],
        h: '$\\ln y = 3x\\ln x \\implies y\' = x^{3x}(3\\ln x + 3)$, then plug in $x = 1$.',
        e: 'At $x = 1$: $f\'(1) = 1^3(3\\ln 1 + 3) = 1(0 + 3) = 3$.',
        ref: 'HH §3.6',
      },
    ];
    for (const q of impMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: 'Challenge',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Higher-Order Derivatives & Limit Definition (20 problems)
  // =========================================================================
  {
    const topic = 'Higher-Order & Limit Definition';

    // 9.1 Second derivative of Packet #17(a) rational family: x^2 / (x + a) — 5 problems
    for (const a of [1, 2, 3, -1, 4]) {
      // y = x^2/(x+a) = x - a + a^2/(x+a) => y' = 1 - a^2/(x+a)^2 => y'' = 2 a^2 / (x+a)^3
      const x0 = a === -1 ? 2 : 1;
      const num = 2 * a * a;
      const den = Math.pow(x0 + a, 3);
      b.num({
        topic,
        sourceRef: 'HH §2.5 • Packet #17(a)',
        difficulty: 'Challenge',
        prompt: `Let $y = \\frac{x^2}{${a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`}}$. Evaluate the second derivative $y''(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Shortcut: rewrite $y = x ${a > 0 ? `- ${a}` : `+ ${Math.abs(a)}`} + \\frac{${a * a}}{${a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`}}$ by polynomial division!`,
        explanation: `$y' = 1 - \\frac{${a * a}}{(${a > 0 ? `x+${a}` : `x-${Math.abs(a)}`})^2}$ and $y'' = \\frac{${num}}{(${a > 0 ? `x+${a}` : `x-${Math.abs(a)}`})^3}$. At $x=${x0}$, $y''(${x0}) = ${fmtFrac(num, den)}$.`,
      });
    }

    // 9.2 Higher-order trig, exp, poly — 7 problems
    const hiMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string }[] = [
      {
        p: 'Find $y\'\'$ for $y = \\theta\\sin\\theta$.',
        c: '$-\\theta\\sin\\theta + 2\\cos\\theta$',
        d: ['$\\theta\\cos\\theta + \\sin\\theta$', '$-\\theta\\sin\\theta + \\cos\\theta$', '$\\theta\\sin\\theta - 2\\cos\\theta$'],
        h: 'Differentiate twice using Product Rule: $y\' = \\theta\\cos\\theta + \\sin\\theta$.',
        e: '$y\' = \\theta\\cos\\theta + \\sin\\theta \\implies y\'\' = (\\cos\\theta - \\theta\\sin\\theta) + \\cos\\theta = -\\theta\\sin\\theta + 2\\cos\\theta$.',
        ref: 'HH §3.5 • Packet #17(b)',
      },
      {
        p: 'What is the 27th derivative of $f(x) = \\sin x$?',
        c: '$-\\cos x$',
        d: ['$\\cos x$', '$-\\sin x$', '$\\sin x$'],
        h: 'Derivatives of $\\sin x$ cycle every $4$: $\\sin, \\cos, -\\sin, -\\cos$. Find $27 \\bmod 4$.',
        e: '$27 = 4(6) + 3$, so $f^{(27)}(x) = f^{(3)}(x) = -\\cos x$.',
        ref: 'HH §3.5',
      },
      {
        p: 'What is the 42nd derivative of $f(x) = \\cos x$?',
        c: '$-\\cos x$',
        d: ['$\\cos x$', '$\\sin x$', '$-\\sin x$'],
        h: 'Compute $42 \\bmod 4 = 2$, so match the 2nd derivative of $\\cos x$.',
        e: '$42 = 4(10) + 2$, so $f^{(42)}(x) = f\'\'(x) = -\\cos x$.',
        ref: 'HH §3.5',
      },
      {
        p: 'Find $f^{(4)}(x)$ for $f(x) = e^{-2x}$.',
        c: '$16e^{-2x}$',
        d: ['$-16e^{-2x}$', '$8e^{-2x}$', '$-8e^{-2x}$'],
        h: 'Each derivative multiplies by $-2$, so four derivatives multiply by $(-2)^4$.',
        e: '$f^{(4)}(x) = (-2)^4 e^{-2x} = 16e^{-2x}$.',
        ref: 'HH §3.2, §3.4',
      },
      {
        p: 'If $f(x) = \\ln x$, what is $f\'\'\'(x)$?',
        c: '$\\frac{2}{x^3}$',
        d: ['$-\\frac{2}{x^3}$', '$\\frac{1}{x^3}$', '$-\\frac{1}{x^2}$'],
        h: '$f\'(x) = x^{-1}$, $f\'\'(x) = -x^{-2}$, differentiate once more.',
        e: '$f\'\'\'(x) = 2x^{-3} = \\frac{2}{x^3}$.',
        ref: 'HH §3.6',
      },
      {
        p: 'For the curve $x^2 + y^2 = 9$, what is $\\frac{d^2 y}{dx^2}$ in terms of $x$ and $y$?',
        c: '$-\\frac{9}{y^3}$',
        d: ['$-\\frac{x}{y}$', '$\\frac{9}{y^3}$', '$-\\frac{1}{y}$'],
        h: 'Differentiate $y\' = -\\frac{x}{y}$ with Quotient Rule, substitute $y\' = -\\frac{x}{y}$, and use $x^2 + y^2 = 9$.',
        e: '$y\'\' = -\\frac{y - x(-x/y)}{y^2} = -\\frac{y^2 + x^2}{y^3} = -\\frac{9}{y^3}$.',
        ref: 'HH §3.7',
      },
      {
        p: 'What is the 5th derivative of $p(x) = 3x^5 - 7x^4 + 12x^2 - 9$?',
        c: '$360$',
        d: ['$120$', '$15$', '$0$'],
        h: 'The 5th derivative of $x^5$ is $5! = 120$; all lower-degree terms vanish.',
        e: '$p^{(5)}(x) = 3 \\cdot 5! = 3 \\cdot 120 = 360$.',
        ref: 'HH §3.1',
      },
    ];
    for (const q of hiMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 9.3 Recognizing Limit Definition of Derivative (HH §2.2, AP classic!) — 8 problems
    const limDef: { expr: string; ans: number; disp: string; hint: string; exp: string }[] = [
      {
        expr: '\\lim_{h\\to 0} \\frac{(3 + h)^4 - 81}{h}',
        ans: 108,
        disp: '$108$',
        hint: 'Recognize this as $f\'(3)$ where $f(x) = x^4$.',
        exp: 'This is $f\'(3)$ for $f(x) = x^4$: $f\'(x) = 4x^3 \\implies f\'(3) = 4(27) = 108$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\sin(\\pi + h) - 0}{h}',
        ans: -1,
        disp: '$-1$',
        hint: 'Recognize $f\'(\\pi)$ for $f(x) = \\sin x$.',
        exp: 'Since $\\sin\\pi = 0$, this is $\\left.\\frac{d}{dx}(\\sin x)\\right|_{x=\\pi} = \\cos\\pi = -1$.',
      },
      {
        expr: '\\lim_{x\\to 2} \\frac{x^5 - 32}{x - 2}',
        ans: 80,
        disp: '$80$',
        hint: 'Recognize the alternate derivative definition $f\'(2)$ for $f(x) = x^5$.',
        exp: '$f\'(2)$ for $f(x) = x^5$ is $5(2)^4 = 80$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\ln(e + h) - 1}{h}',
        ans: 1 / Math.E,
        disp: '$\\frac{1}{e}$',
        hint: 'Since $\\ln(e) = 1$, this is $f\'(e)$ for $f(x) = \\ln x$.',
        exp: '$f\'(x) = \\frac{1}{x} \\implies f\'(e) = \\frac{1}{e} \\approx 0.368$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{e^{2 + h} - e^2}{h}',
        ans: Math.E * Math.E,
        disp: '$e^2$',
        hint: 'Recognize $f\'(2)$ for $f(x) = e^x$.',
        exp: '$\\left.\\frac{d}{dx}(e^x)\\right|_{x=2} = e^2 \\approx 7.389$.',
      },
      {
        expr: '\\lim_{x\\to 16} \\frac{\\sqrt{x} - 4}{x - 16}',
        ans: 0.125,
        disp: '$\\frac{1}{8}$',
        hint: 'Recognize $f\'(16)$ for $f(x) = \\sqrt{x}$.',
        exp: '$f\'(16) = \\frac{1}{2\\sqrt{16}} = \\frac{1}{8}$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\cos(\\frac{\\pi}{6} + h) - \\frac{\\sqrt{3}}{2}}{h}',
        ans: -0.5,
        disp: '$-\\frac{1}{2}$',
        hint: 'Recognize $f\'(\\pi/6)$ for $f(x) = \\cos x$.',
        exp: '$\\left.\\frac{d}{dx}(\\cos x)\\right|_{\\pi/6} = -\\sin(\\pi/6) = -\\frac{1}{2}$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\arctan(1 + h) - \\frac{\\pi}{4}}{h}',
        ans: 0.5,
        disp: '$\\frac{1}{2}$',
        hint: 'Recognize $f\'(1)$ for $f(x) = \\arctan x$.',
        exp: '$\\left.\\frac{1}{1 + x^2}\\right|_{x=1} = \\frac{1}{2}$.',
      },
    ];
    for (const ld of limDef) {
      b.num({
        topic,
        sourceRef: 'HH §2.2',
        difficulty: 'Standard',
        prompt: `Evaluate $${ld.expr}$ by recognizing it as a derivative $f'(a)$.`,
        answer: ld.ans,
        display: ld.disp,
        tolerance: 0.015,
        hint: ld.hint,
        explanation: ld.exp,
      });
    }
  }

  return b.build();
}
