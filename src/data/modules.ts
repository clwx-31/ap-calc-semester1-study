import type { ModuleMeta } from '../types/study';

export const MODULES: ModuleMeta[] = [
  // =========================================================================
  // MODULE 1: LIMITS, CONTINUITY & RATES OF CHANGE
  // =========================================================================
  {
    id: 'module-1',
    number: 1,
    shortTitle: 'Limits & Continuity',
    title: 'Module 1: Limits, Continuity & Rates of Change',
    subtitle:
      'Master one-sided limits, algebraic limit strategies, L’Hôpital’s Rule, the 3-part continuity test, and the bridge from secant slopes to instantaneous rates.',
    packetProblems: 'Review Packet #1–#7, #10, #24',
    concepts: [
      {
        title: 'Graphical, Numerical & One-Sided Limits',
        summary:
          'A limit $\\lim_{x \\to c} f(x) = L$ asks what $y$-value $f(x)$ approaches as $x$ gets arbitrarily close to $c$ from **both sides**—regardless of whether $f(c)$ is defined or equals $L$.',
        keyFormulas: [
          '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = L \\text{ and } \\lim_{x \\to c^+} f(x) = L',
        ],
        bullets: [
          '**Jump Failure:** Left- and right-hand limits both exist as finite numbers but disagree (e.g., $\\lim_{x \\to 2} \\frac{|x-2|}{x-2}$ gives $-1$ from the left and $+1$ from the right $\\implies$ DNE).',
          '**Infinite Failure:** The graph shoots to $+\\infty$ or $-\\infty$ near a vertical asymptote $x = c$.',
          '**Oscillating Failure:** Values bounce endlessly without settling (e.g., $\\sin(1/x)$ as $x \\to 0$).',
        ],
        apTip:
          'When evaluating a piecewise limit at a boundary point, ALWAYS compute both $\\lim_{x \\to c^-}$ and $\\lim_{x \\to c^+}$ explicitly before stating your conclusion.',
      },
      {
        title: 'Algebraic Limit Techniques',
        summary:
          'Always try **direct substitution** first. If you get the indeterminate form $\\frac{0}{0}$, algebraically remove the common zero factor before substituting again.',
        keyFormulas: [
          '\\frac{9-t}{3-\\sqrt{t}} = \\frac{(3-\\sqrt{t})(3+\\sqrt{t})}{3-\\sqrt{t}} = 3+\\sqrt{t} \\xrightarrow{t\\to 9} 6',
        ],
        bullets: [
          '**Factor & Cancel:** For rational expressions like $\\frac{x^2-x-12}{x+3} = \\frac{(x-4)(x+3)}{x+3} = x-4$ ($x\\neq -3$).',
          '**Rationalize with Conjugates:** Multiply numerator and denominator by the radical conjugate (e.g., $3+\\sqrt{t}$).',
          '**Clear Complex Fractions:** Combine fractions over a common denominator, then cancel $(x-c)$ (e.g., $\\frac{\\frac{1}{x}-\\frac{1}{2}}{x-2} = \\frac{2-x}{2x(x-2)} = -\\frac{1}{2x}$).',
          '**Absolute Value Limits:** Split into $x > a$ (where $|x-a| = x-a$) and $x < a$ (where $|x-a| = -(x-a)$).',
        ],
      },
      {
        title: "Limits at Infinity, Asymptotes & L'Hôpital's Rule",
        summary:
          'End behavior ($x \\to \\pm\\infty$) reveals horizontal asymptotes, while L’Hôpital’s Rule resolves stubborn $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$ forms using derivatives.',
        keyFormulas: [
          '\\lim_{x\\to -\\infty} \\frac{\\sqrt{x^2+4x}}{4x+1} = \\lim_{x\\to -\\infty} \\frac{|x|\\sqrt{1+4/x}}{4x+1} = -\\frac{1}{4}',
          '\\text{L\'Hôpital: } \\lim_{x\\to \\pi} \\frac{\\sin x}{x^2-\\pi^2} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to\\pi} \\frac{\\cos x}{2x} = -\\frac{1}{2\\pi}',
        ],
        bullets: [
          '**Degree Comparison (Rational Functions):** Higher degree in denominator $\\implies 0$; equal degrees $\\implies$ ratio of leading coefficients; higher degree in numerator $\\implies \\pm\\infty$.',
          '**Sign Trap at $-\\infty$:** Remember $\\sqrt{x^2} = |x| = -x$ when $x < 0$! This flips the sign on negative-infinity radical limits.',
          '**Squeeze Theorem:** Useful for bounded oscillation like $\\lim_{x\\to\\infty} e^{-x}\\sin x = 0$ since $-e^{-x} \\le e^{-x}\\sin x \\le e^{-x}$.',
        ],
        apTip:
          "On AP free-response, never write $= \\frac{0}{0}$ directly in a chain of equalities! Write $\\lim f(x) = 0$ and $\\lim g(x) = 0$ separately, then invoke L'Hôpital's Rule.",
      },
      {
        title: 'Continuity & Average vs. Instantaneous Rate of Change',
        summary:
          'Continuity connects the limit to the actual function value. Shrinking an average rate of change interval $[a, a+h]$ to $h \\to 0$ produces the instantaneous rate of change.',
        keyFormulas: [
          '\\text{Avg Rate} = \\frac{f(b)-f(a)}{b-a}, \\qquad \\text{Inst. Rate} = f\'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}',
        ],
        bullets: [
          '**Removable Discontinuity (Hole):** Limit exists, but $f(c)$ is undefined or moved elsewhere.',
          '**Jump Discontinuity:** Finite one-sided limits exist but $L^- \\neq L^+$. Check if $f(c) = L^-$ (left-continuous) or $f(c) = L^+$ (right-continuous).',
          '**Infinite Discontinuity:** Vertical asymptote where at least one one-sided limit is $\\pm\\infty$.',
          '**Tabular IROC Estimate:** Use the symmetric difference quotient $\\frac{s(t+h)-s(t-h)}{2h}$ or average the left and right secant slopes.',
        ],
      },
    ],
    examples: [
      {
        id: 'm1-ex1',
        title: 'Algebraic Limits: Conjugate & Complex Fraction',
        packetRef: 'Packet #5(a) & #5(b)',
        prompt:
          'Evaluate both limits analytically:\n(a) $\\lim_{t \\to 9} \\frac{9 - t}{3 - \\sqrt{t}}$\n(b) $\\lim_{x \\to 2} \\frac{\\frac{1}{x} - \\frac{1}{2}}{x - 2}$',
        hint: 'Direct substitution gives $0/0$ in both parts. In (a), factor $9-t$ as a difference of squares $(3-\\sqrt{t})(3+\\sqrt{t})$ or multiply by the conjugate. In (b), clear the inner fractions with $2x$.',
        steps: [
          {
            label: 'Simplify Part (a)',
            content:
              'Factor $9 - t = (3 - \\sqrt{t})(3 + \\sqrt{t})$. For $t \\neq 9$, cancel $(3 - \\sqrt{t})$:\n$$\\lim_{t\\to 9} \\frac{(3-\\sqrt{t})(3+\\sqrt{t})}{3-\\sqrt{t}} = \\lim_{t\\to 9} (3 + \\sqrt{t}) = 3 + 3 = 6$$',
          },
          {
            label: 'Clear the Complex Fraction in Part (b)',
            content:
              'Multiply top and bottom by $2x$:\n$$\\frac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} \\cdot \\frac{2x}{2x} = \\frac{2 - x}{2x(x - 2)} = \\frac{-(x - 2)}{2x(x - 2)} = -\\frac{1}{2x} \\quad (x \\neq 2)$$',
          },
          {
            label: 'Substitute x = 2',
            content: '$$\\lim_{x\\to 2} \\left(-\\frac{1}{2x}\\right) = -\\frac{1}{4}$$',
          },
        ],
        finalAnswer: '(a) $6$  and  (b) $-\\frac{1}{4}$',
      },
      {
        id: 'm1-ex2',
        title: 'Classifying Piecewise Discontinuities',
        packetRef: 'Packet #7',
        prompt:
          'Find all points of discontinuity of $f(x) = \\begin{cases} 2x+1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x-1 & x \\ge 1 \\end{cases}$ and determine whether $f$ is left-continuous, right-continuous, or neither at each.',
        hint: 'Each branch is a polynomial (continuous everywhere on its open interval), so discontinuities can only occur at the junctions $x = -1$ and $x = 1$.',
        steps: [
          {
            label: 'Check x = -1',
            content:
              'Left limit: $\\lim_{x\\to -1^-} (2x+1) = -1$.\nRight limit: $\\lim_{x\\to -1^+} (3x) = -3$.\nFunction value: $f(-1) = 2(-1)+1 = -1$.\nSince $L^- \\neq L^+$, there is a jump discontinuity at $x = -1$. Because $L^- = f(-1)$, $f$ is **continuous from the left**.',
          },
          {
            label: 'Check x = 1',
            content:
              'Left limit: $\\lim_{x\\to 1^-} (3x) = 3$.\nRight limit: $\\lim_{x\\to 1^+} (2x-1) = 1$.\nFunction value: $f(1) = 2(1)-1 = 1$.\nSince $L^- \\neq L^+$, there is a jump discontinuity at $x = 1$. Because $L^+ = f(1)$, $f$ is **continuous from the right**.',
          },
        ],
        finalAnswer:
          'Jump discontinuities at $x = -1$ (left-continuous) and $x = 1$ (right-continuous).',
      },
      {
        id: 'm1-ex3',
        title: "Negative-Infinity Radical & L'Hôpital's Rule",
        packetRef: 'Packet #24(b) & #24(c)',
        prompt:
          'Evaluate:\n(a) $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 4x}}{4x + 1}$\n(b) $\\lim_{x \\to \\pi} \\frac{\\sin x}{x^2 - \\pi^2}$',
        hint: 'In (a), remember that for $x < 0$, $\\sqrt{x^2} = -x$. In (b), verify $\\frac{0}{0}$ before applying L’Hôpital’s Rule.',
        steps: [
          {
            label: 'Divide by x in Part (a) carefully',
            content:
              'Since $x \\to -\\infty$, $x < 0$, so $\\sqrt{x^2} = -x$:\n$$\\frac{\\sqrt{x^2(1 + 4/x)}}{x(4 + 1/x)} = \\frac{-x\\sqrt{1 + 4/x}}{x(4 + 1/x)} = \\frac{-\\sqrt{1 + 4/x}}{4 + 1/x} \\xrightarrow{x\\to -\\infty} -\\frac{1}{4}$$',
          },
          {
            label: "Apply L'Hôpital's Rule in Part (b)",
            content:
              'Since $\\lim_{x\\to\\pi} \\sin x = 0$ and $\\lim_{x\\to\\pi}(x^2 - \\pi^2) = 0$, apply L’Hôpital’s Rule:\n$$\\lim_{x\\to\\pi} \\frac{\\cos x}{2x} = \\frac{\\cos \\pi}{2\\pi} = -\\frac{1}{2\\pi}$$',
          },
        ],
        finalAnswer: '(a) $-\\frac{1}{4}$  and  (b) $-\\frac{1}{2\\pi}$',
      },
    ],
    quiz: [
      {
        id: 'q-m1-1',
        moduleId: 'module-1',
        packetRef: 'Packet #5(c)',
        type: 'numeric',
        prompt: 'Evaluate the exact limit: $$\\lim_{x \\to -3} \\frac{x^2 - x - 12}{x + 3}$$',
        numericAnswer: -7,
        numericDisplay: '$-7$',
        explanation:
          'Factor the numerator: $x^2 - x - 12 = (x - 4)(x + 3)$. Cancel $(x + 3)$ for $x \\neq -3$, leaving $\\lim_{x\\to -3} (x - 4) = -3 - 4 = -7$.',
      },
      {
        id: 'q-m1-2',
        moduleId: 'module-1',
        packetRef: 'Packet #5(e)',
        type: 'mcq',
        prompt: 'What is the value of $\\lim_{x \\to 2} \\frac{|x - 2|}{x - 2}$?',
        choices: ['$1$', '$-1$', '$0$', 'Does Not Exist (DNE)'],
        correctIndex: 3,
        explanation:
          'As $x \\to 2^+$, $\\frac{|x-2|}{x-2} = +1$. As $x \\to 2^-$, $\\frac{|x-2|}{x-2} = -1$. Since the one-sided limits disagree, the two-sided limit does not exist.',
      },
      {
        id: 'q-m1-3',
        moduleId: 'module-1',
        packetRef: 'Packet #24(b)',
        type: 'mcq',
        prompt: 'Evaluate $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 4x}}{4x + 1}$.',
        choices: ['$\\frac{1}{4}$', '$-\\frac{1}{4}$', '$0$', '$-\\infty$'],
        correctIndex: 1,
        explanation:
          'As $x \\to -\\infty$, $x < 0$ so $\\sqrt{x^2} = |x| = -x$. Dividing numerator and denominator by $x$ yields $\\frac{-\\sqrt{1 + 4/x}}{4 + 1/x} \\to -\\frac{1}{4}$.',
      },
      {
        id: 'q-m1-4',
        moduleId: 'module-1',
        packetRef: 'Packet #3(b)',
        type: 'numeric',
        prompt:
          'Using the distance table below, estimate the instantaneous velocity at $t = 2$ seconds using the **symmetric difference quotient** on $[1, 3]$.',
        table: {
          headers: ['$t$ (sec)', '0', '1', '2', '3', '4', '5'],
          rows: [['$s$ (feet)', '0', '10', '32', '70', '119', '178']],
        },
        numericAnswer: 30,
        numericDisplay: '$30\\text{ ft/s}$',
        unitHint: 'ft/s',
        explanation:
          'The symmetric difference quotient on $[1, 3]$ is $\\frac{s(3) - s(1)}{3 - 1} = \\frac{70 - 10}{2} = \\frac{60}{2} = 30\\text{ ft/s}$.',
      },
      {
        id: 'q-m1-5',
        moduleId: 'module-1',
        packetRef: 'Packet #24(c)',
        type: 'numeric',
        prompt: 'Evaluate $\\lim_{x \\to \\pi} \\frac{\\sin x}{x^2 - \\pi^2}$. (You may enter `-1/(2*pi)` or a 3-decimal approximation.)',
        numericAnswer: -1 / (2 * Math.PI),
        tolerance: 0.005,
        numericDisplay: '$-\\frac{1}{2\\pi} \\approx -0.159$',
        explanation:
          'Both numerator and denominator approach $0$ as $x \\to \\pi$. By L’Hôpital’s Rule, $\\lim_{x\\to\\pi} \\frac{\\cos x}{2x} = \\frac{-1}{2\\pi} \\approx -0.159$.',
      },
    ],
  },

  // =========================================================================
  // MODULE 2: DIFFERENTIATION RULES & TECHNIQUES
  // =========================================================================
  {
    id: 'module-2',
    number: 2,
    shortTitle: 'Differentiation Rules',
    title: 'Module 2: Differentiation Rules & Techniques',
    subtitle:
      'Build effortless fluency with differentiability, Product/Quotient/Chain Rules, trig/inverse-trig/log/exponential derivatives, implicit & logarithmic differentiation, and higher-order derivatives.',
    packetProblems: 'Review Packet #8, #11, #12, #14–#17',
    concepts: [
      {
        title: 'Differentiability vs. Continuity',
        summary:
          '**Differentiability implies continuity**, but the converse is FALSE! A continuous function still fails to be differentiable wherever its tangent slope is undefined or abruptly jumps.',
        keyFormulas: [
          '\\text{Differentiable at } c \\implies \\text{Continuous at } c \\quad (\\text{Converse is FALSE!})',
        ],
        bullets: [
          '**Corners / Kinks:** Left-hand derivative $f\'_-(c)$ and right-hand derivative $f\'_+(c)$ are finite but unequal (e.g., $|x|$ at $0$, or Packet #12 at $x=1$).',
          '**Cusps:** One-sided slopes approach $+\\infty$ on one side and $-\\infty$ on the other (e.g., $x^{2/3}$ at $0$).',
          '**Vertical Tangents:** Slope blows up to $+\\infty$ (or $-\\infty$) on both sides (e.g., $x^{1/3}$ at $0$).',
          '**Discontinuities:** Any jump, hole, or vertical asymptote immediately destroys differentiability.',
        ],
      },
      {
        title: 'Core Algebraic & Chain Rules (Including Tables)',
        summary:
          'Rewrite roots and fractions as powers when possible, then combine Power, Product, Quotient, and Chain Rules cleanly from the outside in.',
        keyFormulas: [
          '(fg)\' = f\'g + fg\', \\qquad \\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}, \\qquad [f(g(x))]\' = f\'(g(x))\\cdot g\'(x)',
        ],
        bullets: [
          '**Table Chain Rule:** For $h(x) = f(g(x))$, compute $h\'(1) = f\'(g(1)) \\cdot g\'(1)$. Look up $g(1)$ FIRST, then plug that output into $f\'$!',
          '**Stacked Chain Rule:** Peel one layer at a time—e.g. $\\frac{d}{dx}[\\tan^2(x^3)] = 2\\tan(x^3) \\cdot \\sec^2(x^3) \\cdot 3x^2$.',
        ],
      },
      {
        title: 'Trig, Inverse Trig, Exponential & Logarithmic Rules',
        summary:
          'Memorize the core families cold—and look for algebraic/log simplifications before differentiating!',
        keyFormulas: [
          '(\\arcsin u)\' = \\frac{u\'}{\\sqrt{1-u^2}}, \\qquad (a^u)\' = (\\ln a)\\,a^u u\', \\qquad (\\ln u)\' = \\frac{u\'}{u}',
        ],
        bullets: [
          '**Log Simplification Shortcut:** $\\ln(x^2 e^x) = 2\\ln x + x \\implies y\' = \\frac{2}{x} + 1$ (much faster than raw Chain + Product Rule!).',
          '**General Exponential Base:** For $y = 2^{-t^2}$, don’t forget BOTH $\\ln 2$ and the inner derivative $-2t$: $y\' = (-2t\\ln 2)2^{-t^2}$.',
        ],
      },
      {
        title: 'Implicit, Logarithmic & Higher-Order Differentiation',
        summary:
          'When $y$ is tangled inside an equation, differentiate every term with respect to $x$ and attach $\\frac{dy}{dx}$ to every $y$-term by the Chain Rule.',
        keyFormulas: [
          'y = x^{\\cos x} \\implies \\ln y = \\cos x \\ln x \\implies \\frac{y\'}{y} = \\frac{\\cos x}{x} - \\sin x\\ln x',
        ],
        bullets: [
          '**Implicit Steps:** (1) Differentiate both sides w.r.t. $x$ (use Product Rule on $x^2 y$!). (2) Gather all $\\frac{dy}{dx}$ terms on one side. (3) Factor out $\\frac{dy}{dx}$ and divide.',
          '**Logarithmic Differentiation:** Required when a variable appears in BOTH base and exponent, such as $y = x^{\\cos x}$.',
          '**Higher-Order Derivatives:** Simplify $y\'$ fully before taking $y\'\'$; it saves huge algebra errors.',
        ],
      },
    ],
    examples: [
      {
        id: 'm2-ex1',
        title: 'Logarithmic Differentiation for Variable Exponents',
        packetRef: 'Packet #14(i)',
        prompt: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^{\\cos x}$ ($x > 0$).',
        hint: 'Neither the Power Rule nor the Exponential Rule applies because $x$ is in both the base and the exponent. Take $\\ln$ of both sides first.',
        steps: [
          {
            label: 'Take Natural Log of Both Sides',
            content: '$$\\ln y = \\ln(x^{\\cos x}) = (\\cos x)(\\ln x)$$',
          },
          {
            label: 'Differentiate Implicitly with Product Rule',
            content:
              '$$\\frac{1}{y}\\frac{dy}{dx} = (-\\sin x)(\\ln x) + (\\cos x)\\left(\\frac{1}{x}\\right) = \\frac{\\cos x}{x} - \\sin x\\ln x$$',
          },
          {
            label: 'Multiply by y = x^(cos x)',
            content:
              '$$\\frac{dy}{dx} = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$$',
          },
        ],
        finalAnswer: '$\\frac{dy}{dx} = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$',
      },
      {
        id: 'm2-ex2',
        title: 'Chain Rule from a Function Table',
        packetRef: 'Packet #15',
        prompt:
          'Given $f(1)=3, g(1)=2, f\'(1)=4, g\'(1)=6$, $f\'(2)=5$, and $g\'(3)=9$, compute $h\'(1)$ for $h(x)=f(g(x))$ and $H\'(1)$ for $H(x)=g(f(x))$.',
        hint: 'Write the symbolic Chain Rule formula first before plugging in any table values.',
        steps: [
          {
            label: "Compute h'(1) for f(g(x))",
            content:
              '$$h\'(1) = f\'(g(1)) \\cdot g\'(1) = f\'(2) \\cdot 6 = 5 \\cdot 6 = 30$$',
          },
          {
            label: "Compute H'(1) for g(f(x))",
            content:
              '$$H\'(1) = g\'(f(1)) \\cdot f\'(1) = g\'(3) \\cdot 4 = 9 \\cdot 4 = 36$$',
          },
        ],
        finalAnswer: "$h'(1) = 30$ and $H'(1) = 36$",
      },
      {
        id: 'm2-ex3',
        title: 'Implicit Differentiation with Product Rule',
        packetRef: 'Packet #16(a)',
        prompt: 'Find $\\frac{dy}{dx}$ for the relation $x^3 + x^2 y + 4y^2 = 6$.',
        hint: 'Treat $x^2 y$ as a product of $x^2$ and $y$, and remember $\\frac{d}{dx}(4y^2) = 8y\\frac{dy}{dx}$.',
        steps: [
          {
            label: 'Differentiate Both Sides w.r.t. x',
            content:
              '$$3x^2 + \\left(2xy + x^2\\frac{dy}{dx}\\right) + 8y\\frac{dy}{dx} = 0$$',
          },
          {
            label: 'Isolate dy/dx',
            content:
              '$$(x^2 + 8y)\\frac{dy}{dx} = -3x^2 - 2xy \\implies \\frac{dy}{dx} = \\frac{-3x^2 - 2xy}{x^2 + 8y}$$',
          },
        ],
        finalAnswer: '$\\frac{dy}{dx} = \\frac{-3x^2 - 2xy}{x^2 + 8y}$',
      },
    ],
    quiz: [
      {
        id: 'q-m2-1',
        moduleId: 'module-2',
        packetRef: 'Packet #12',
        type: 'mcq',
        prompt:
          'Consider $f(x) = \\begin{cases} 2 - x & x \\le 1 \\\\ x^2 - 2x + 2 & x > 1 \\end{cases}$. Which statement is true at $x = 1$?',
        choices: [
          'Continuous and differentiable at $x = 1$',
          'Continuous at $x = 1$, but NOT differentiable at $x = 1$',
          'Not continuous at $x = 1$, but differentiable at $x = 1$',
          'Neither continuous nor differentiable at $x = 1$',
        ],
        correctIndex: 1,
        explanation:
          'At $x=1$, both branches equal $1$ ($2-1=1$ and $1-2+2=1$), so $f$ is continuous. However, $f\'_-(1) = -1$ while $f\'_+(1) = 2(1)-2 = 0$, creating a corner (not differentiable).',
      },
      {
        id: 'q-m2-2',
        moduleId: 'module-2',
        packetRef: 'Packet #15',
        type: 'numeric',
        prompt:
          'Using the table below, compute $h\'(1)$ where $h(x) = f(g(x))$.',
        table: {
          headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
          rows: [
            ['1', '3', '2', '4', '6'],
            ['2', '1', '8', '5', '7'],
            ['3', '7', '2', '7', '9'],
          ],
        },
        numericAnswer: 30,
        numericDisplay: '$30$',
        explanation:
          'By the Chain Rule, $h\'(1) = f\'(g(1))\\cdot g\'(1) = f\'(2)\\cdot 6 = 5 \\cdot 6 = 30$.',
      },
      {
        id: 'q-m2-3',
        moduleId: 'module-2',
        packetRef: 'Packet #14(g)',
        type: 'mcq',
        prompt: 'Find $\\frac{dy}{dx}$ for $y = \\arcsin(e^x)$.',
        choices: [
          '$\\frac{1}{\\sqrt{1-e^{2x}}}$',
          '$\\frac{e^x}{\\sqrt{1-e^{2x}}}$',
          '$\\frac{e^x}{1+e^{2x}}$',
          '$\\frac{e^x}{\\sqrt{1-e^x}}$',
        ],
        correctIndex: 1,
        explanation:
          'Using $(\\arcsin u)\' = \\frac{u\'}{\\sqrt{1-u^2}}$ with $u = e^x$ gives $\\frac{e^x}{\\sqrt{1 - (e^x)^2}} = \\frac{e^x}{\\sqrt{1-e^{2x}}}$.',
      },
      {
        id: 'q-m2-4',
        moduleId: 'module-2',
        packetRef: 'Packet #16(c)',
        type: 'mcq',
        prompt: 'If $4\\cos x \\sin y = 1$, what is $\\frac{dy}{dx}$?',
        choices: ['$-\\tan x \\tan y$', '$\\tan x \\tan y$', '$\\cot x \\cot y$', '$-\\cot x \\tan y$'],
        correctIndex: 1,
        explanation:
          'Differentiate implicitly: $-4\\sin x\\sin y + 4\\cos x\\cos y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\tan x \\tan y$.',
      },
      {
        id: 'q-m2-5',
        moduleId: 'module-2',
        packetRef: 'Packet #8(c)',
        type: 'numeric',
        prompt:
          'Find the slope of the tangent line to $y = \\frac{\\sqrt{x}}{x+1}$ at the point $(4, 0.4)$.',
        numericAnswer: -0.03,
        tolerance: 0.002,
        numericDisplay: '$-\\frac{3}{100} = -0.03$',
        explanation:
          'By Quotient Rule, $y\' = \\frac{\\frac{1}{2\\sqrt{x}}(x+1) - \\sqrt{x}}{(x+1)^2}$. At $x=4$, $y\'(4) = \\frac{\\frac{1}{4}(5) - 2}{25} = \\frac{-3/4}{25} = -\\frac{3}{100} = -0.03$.',
      },
    ],
  },

  // =========================================================================
  // MODULE 3: MOTION & RELATED RATES
  // =========================================================================
  {
    id: 'module-3',
    number: 3,
    shortTitle: 'Motion & Related Rates',
    title: 'Module 3: Rectilinear Motion & Related Rates',
    subtitle:
      'Connect derivatives to physics: analyze position, velocity, acceleration, speeding up vs. slowing down, and master the 5-step Related Rates method.',
    packetProblems: 'Review Packet #9, #13, #18–#21',
    concepts: [
      {
        title: 'Rectilinear & Vertical Projectile Motion',
        summary:
          'Motion along a straight line is completely described by position $s(t)$, velocity $v(t) = s\'(t)$, and acceleration $a(t) = v\'(t) = s\'\'(t)$.',
        keyFormulas: [
          'v(t) = s\'(t), \\qquad a(t) = v\'(t), \\qquad \\text{Speed} = |v(t)|',
        ],
        bullets: [
          '**Direction:** Moving right/up when $v(t) > 0$; left/down when $v(t) < 0$; instantaneously at rest when $v(t) = 0$.',
          '**Speeding Up vs. Slowing Down:** A particle **speeds up** when $v(t)$ and $a(t)$ have the **same sign** (both $+$ or both $-$), and **slows down** when they have **opposite signs**.',
          '**Max Height & Impact Velocity:** Max height occurs when $v(t) = 0$. Impact occurs when $s(t) = 0$ ($t > 0$); plug that impact time into $v(t)$!',
        ],
        apTip:
          'On the AP exam, never say "speeding up because $a(t) > 0$." You MUST cite the signs of BOTH $v(t)$ and $a(t)$!',
      },
      {
        title: 'The 5-Step Related Rates Framework',
        summary:
          'Related rates problems link the rates of change of two or more time-dependent quantities through an equation differentiated implicitly with respect to $t$.',
        keyFormulas: [
          '\\frac{d}{dt}[S] = \\frac{d}{dt}[\\pi D^2] \\implies \\frac{dS}{dt} = 2\\pi D \\frac{dD}{dt}',
        ],
        bullets: [
          '**Step 1 (Draw & Label):** Sketch the geometry. Label changing quantities with variables and unchanging quantities with numbers.',
          '**Step 2 (List Rates):** Write down given rates (with correct $+$ or $-$ signs! "Decreasing" means negative!) and the target rate.',
          '**Step 3 (Relate Variables):** Choose a geometric equation (Pythagorean Theorem, similar triangles, area/volume formula).',
          '**Step 4 (Differentiate w.r.t. $t$):** Apply Chain Rule to every variable.',
          '**Step 5 (Substitute & Solve):** Plug in the snapshot values AFTER differentiating, and include units.',
        ],
      },
    ],
    examples: [
      {
        id: 'm3-ex1',
        title: 'Speeding Up vs. Slowing Down Analysis',
        packetRef: 'Packet #18',
        prompt:
          'A particle moves along a line with position $s(t) = t^3 - 12t^2 + 36t$ ($t \\ge 0$). Find $v(t)$, $a(t)$, $a(3)$, and the intervals where the particle is speeding up and slowing down.',
        hint: 'Factor $v(t)$ and $a(t)$ completely, then compare their signs on a shared timeline.',
        steps: [
          {
            label: 'Differentiate Twice',
            content:
              '$$v(t) = 3t^2 - 24t + 36 = 3(t - 2)(t - 6)$$ $$a(t) = 6t - 24 = 6(t - 4), \\qquad a(3) = 6(3) - 24 = -6\\text{ m/s}^2$$',
          },
          {
            label: 'Build Combined Sign Chart on [0, ∞)',
            content:
              'Zeros occur at $t = 2, 4, 6$:\n• On $(0, 2)$: $v > 0, a < 0$ (opposite $\\implies$ slowing down)\n• On $(2, 4)$: $v < 0, a < 0$ (same $\\implies$ speeding up)\n• On $(4, 6)$: $v < 0, a > 0$ (opposite $\\implies$ slowing down)\n• On $(6, \\infty)$: $v > 0, a > 0$ (same $\\implies$ speeding up)',
          },
        ],
        finalAnswer:
          '$a(3) = -6\\text{ m/s}^2$; Speeding up on $(2, 4) \\cup (6, \\infty)$; Slowing down on $(0, 2) \\cup (4, 6)$.',
      },
      {
        id: 'm3-ex2',
        title: 'Related Rates — Two Moving Ships',
        packetRef: 'Packet #21',
        prompt:
          'At noon, Ship A is $150\\text{ km}$ due west of Ship B. Ship A sails east at $35\\text{ km/h}$ and Ship B sails north at $25\\text{ km/h}$. How fast is the distance between them changing at 4:00 PM?',
        hint: 'Place the origin at Ship B’s noon position. At 4:00 PM ($t=4$), Ship A is still $10\\text{ km}$ west of the origin, so the horizontal leg $x$ is DECREASING at $35\\text{ km/h}$.',
        steps: [
          {
            label: 'Relate Distance with Pythagorean Theorem',
            content:
              'Let $x(t) = 150 - 35t$ (horizontal separation) and $y(t) = 25t$ (vertical separation). Then $D^2 = x^2 + y^2$, with $\\frac{dx}{dt} = -35$ and $\\frac{dy}{dt} = 25$.',
          },
          {
            label: 'Differentiate Implicitly w.r.t. t',
            content:
              '$$2D\\frac{dD}{dt} = 2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} \\implies \\frac{dD}{dt} = \\frac{x\\frac{dx}{dt} + y\\frac{dy}{dt}}{D}$$',
          },
          {
            label: 'Evaluate at t = 4 (4:00 PM)',
            content:
              'At $t=4$: $x = 150 - 140 = 10\\text{ km}$, $y = 100\\text{ km}$, and $D = \\sqrt{10^2 + 100^2} = \\sqrt{10100} \\approx 100.499\\text{ km}$.\n$$\\frac{dD}{dt} = \\frac{10(-35) + 100(25)}{\\sqrt{10100}} = \\frac{2150}{\\sqrt{10100}} \\approx 21.393\\text{ km/h}$$',
          },
        ],
        finalAnswer: '$\\frac{dD}{dt} = \\frac{2150}{\\sqrt{10100}} \\approx 21.39\\text{ km/h}$ (distance increasing).',
      },
    ],
    quiz: [
      {
        id: 'q-m3-1',
        moduleId: 'module-3',
        packetRef: 'Packet #13(a)',
        type: 'numeric',
        prompt:
          'A ball is launched straight upward with height $s(t) = 80t - 16t^2$ (in feet). What is its **maximum height** (in feet)?',
        numericAnswer: 100,
        numericDisplay: '$100\\text{ ft}$',
        unitHint: 'feet',
        explanation:
          'Max height occurs when $v(t) = 80 - 32t = 0 \\implies t = 2.5\\text{ s}$. Plugging back into $s(t)$: $s(2.5) = 80(2.5) - 16(6.25) = 200 - 100 = 100\\text{ ft}$.',
      },
      {
        id: 'q-m3-2',
        moduleId: 'module-3',
        packetRef: 'Packet #18(b)',
        type: 'mcq',
        prompt:
          'For $s(t) = t^3 - 12t^2 + 36t$ ($t \\ge 0$), on which intervals is the particle **speeding up**?',
        choices: [
          '$(0, 2) \\cup (4, 6)$',
          '$(2, 4) \\cup (6, \\infty)$',
          '$(4, \\infty)$',
          '$(0, 2) \\cup (6, \\infty)$',
        ],
        correctIndex: 1,
        explanation:
          '$v(t) = 3(t-2)(t-6)$ and $a(t) = 6(t-4)$. Both are negative on $(2, 4)$ and both are positive on $(6, \\infty)$, so the particle speeds up on $(2, 4) \\cup (6, \\infty)$.',
      },
      {
        id: 'q-m3-3',
        moduleId: 'module-3',
        packetRef: 'Packet #20',
        type: 'numeric',
        prompt:
          'A light sits atop a $15\\text{-ft}$ pole. A $6\\text{-ft}$ person walks away at $5\\text{ ft/s}$. How fast (in $\\text{ft/s}$) is the **length of their shadow** changing when they are $40\\text{ ft}$ from the pole?',
        numericAnswer: 10 / 3,
        tolerance: 0.02,
        numericDisplay: '$\\frac{10}{3} \\approx 3.333\\text{ ft/s}$',
        unitHint: 'ft/s (e.g. 10/3)',
        explanation:
          'By similar triangles, $\\frac{s}{6} = \\frac{x+s}{15} \\implies 15s = 6x + 6s \\implies s = \\frac{2}{3}x$. Differentiating: $\\frac{ds}{dt} = \\frac{2}{3}\\frac{dx}{dt} = \\frac{2}{3}(5) = \\frac{10}{3}\\text{ ft/s}$.',
      },
      {
        id: 'q-m3-4',
        moduleId: 'module-3',
        packetRef: 'Packet #19',
        type: 'numeric',
        prompt:
          'A spherical snowball melts so its surface area $S = \\pi D^2$ decreases at $1\\text{ cm}^2/\\text{min}$. Find $\\frac{dD}{dt}$ (in $\\text{cm/min}$, include sign) when $D = 10\\text{ cm}$.',
        numericAnswer: -1 / (20 * Math.PI),
        tolerance: 0.002,
        numericDisplay: '$-\\frac{1}{20\\pi} \\approx -0.0159\\text{ cm/min}$',
        unitHint: 'e.g. -1/(20*pi)',
        explanation:
          '$\\frac{dS}{dt} = 2\\pi D \\frac{dD}{dt}$. Substitute $\\frac{dS}{dt} = -1$ and $D = 10$: $-1 = 20\\pi \\frac{dD}{dt} \\implies \\frac{dD}{dt} = -\\frac{1}{20\\pi}\\text{ cm/min}$.',
      },
      {
        id: 'q-m3-5',
        moduleId: 'module-3',
        packetRef: 'Packet #21',
        type: 'numeric',
        prompt:
          'At noon, Ship A is $150\\text{ km}$ west of Ship B. Ship A travels east at $35\\text{ km/h}$ and Ship B travels north at $25\\text{ km/h}$. How fast is the distance between them changing at 4:00 PM (in $\\text{km/h}$)?',
        numericAnswer: 2150 / Math.sqrt(10100),
        tolerance: 0.05,
        numericDisplay: '$\\approx 21.39\\text{ km/h}$',
        unitHint: 'km/h (round to 2+ decimals)',
        explanation:
          'At $t=4$: $x=10$, $x\'=-35$, $y=100$, $y\'=25$, $D=\\sqrt{10100}$. Thus $D\' = \\frac{10(-35)+100(25)}{\\sqrt{10100}} = \\frac{2150}{\\sqrt{10100}} \\approx 21.39\\text{ km/h}$.',
      },
    ],
  },

  // =========================================================================
  // MODULE 4: CURVE SKETCHING, EXTREMA & MVT
  // =========================================================================
  {
    id: 'module-4',
    number: 4,
    shortTitle: 'Extrema & MVT',
    title: 'Module 4: Curve Sketching, Extrema & Mean Value Theorem',
    subtitle:
      'Analyze critical numbers, local and absolute extrema, concavity, inflection points, derivative graphs, and the Mean Value Theorem.',
    packetProblems: 'Review Packet #1, #22, #23',
    concepts: [
      {
        title: 'Critical Numbers, First Derivative Test & Closed Interval Method',
        summary:
          'A **critical number** is an interior point $c$ in the domain of $f$ where $f\'(c) = 0$ OR $f\'(c)$ does not exist.',
        keyFormulas: [
          '\\text{Local Max: } f\' \\text{ changes } + \\to - \\qquad \\text{Local Min: } f\' \\text{ changes } - \\to +',
        ],
        bullets: [
          '**Closed Interval Method (Candidates Test):** To find **absolute** extrema of a continuous function on $[a, b]$, evaluate $f$ at all critical numbers inside $(a, b)$ AND at both endpoints $a, b$. Compare the $y$-values!',
          '**Common Trap:** Don’t forget to throw away critical numbers that lie OUTSIDE the given closed interval (like $x = -1$ when optimizing on $[0, 3]$).',
        ],
      },
      {
        title: 'Concavity, Inflection Points & Second Derivative Test',
        summary:
          'The second derivative $f\'\'(x)$ measures how fast the slope $f\'(x)$ is changing—giving the bend (concavity) of $f$.',
        keyFormulas: [
          'f\'\' > 0 \\iff f\' \\text{ increasing} \\iff f \\text{ concave up } (\\cup)',
        ],
        bullets: [
          '**Inflection Point:** A point on $f$ where $f\'\'$ **changes sign** ($+ \\to -$ or $- \\to +$). Just having $f\'\'(c) = 0$ is NOT enough (e.g., $x^4$ at $0$ has no inflection point!).',
          '**Second Derivative Test for Local Extrema:** If $f\'(c) = 0$ and $f\'\'(c) > 0$ (concave up), then $c$ is a local **minimum**; if $f\'\'(c) < 0$ (concave down), $c$ is a local **maximum**.',
        ],
      },
      {
        title: "Reading the Graph of f'(x) to Deduce f(x)",
        summary:
          'One of the highest-yield AP Calculus skills: when you are shown the graph of $f\'$, remember you are looking at the **slopes** of $f$, not its heights!',
        bullets: [
          '$f$ is **increasing** where the $f\'$ graph is **above the $x$-axis** ($f\' > 0$).',
          '$f$ has a **local maximum** where the $f\'$ graph **crosses the $x$-axis from positive to negative**.',
          '$f$ is **concave up** where the $f\'$ graph is **rising** ($f\'\' > 0$).',
          '$f$ has an **inflection point** where the $f\'$ graph has a **local peak or valley** (turns around).',
        ],
      },
      {
        title: 'Mean Value Theorem (MVT)',
        summary:
          'If a smooth curve connects $(a, f(a))$ to $(b, f(b))$, there is guaranteed to be at least one interior point $c \\in (a, b)$ whose tangent line is parallel to the secant line.',
        keyFormulas: [
          'f \\text{ cont. on } [a,b] \\text{ and diff. on } (a,b) \\implies \\exists\\, c \\in (a,b) \\text{ s.t. } f\'(c) = \\frac{f(b)-f(a)}{b-a}',
        ],
        bullets: [
          '**Always state the hypotheses first** on free-response questions ("Since $f$ is a polynomial, it is continuous on $[a,b]$ and differentiable on $(a,b)$...").',
          '**Filter solutions:** Keep ONLY roots $c$ strictly inside $(a, b)$.',
        ],
      },
    ],
    examples: [
      {
        id: 'm4-ex1',
        title: 'Absolute Extrema on a Closed Interval',
        packetRef: 'Packet #22',
        prompt: 'Find the absolute maximum and absolute minimum values of $f(x) = x^3 - 3x + 1$ on $[0, 3]$.',
        hint: 'Find critical numbers by solving $f\'(x) = 0$, keep only those in $(0, 3)$, and evaluate $f$ at those critical numbers plus endpoints $0$ and $3$.',
        steps: [
          {
            label: 'Find Critical Numbers',
            content:
              '$$f\'(x) = 3x^2 - 3 = 3(x - 1)(x + 1) = 0 \\implies x = -1, \\; x = 1$$ Only $x = 1$ lies inside $[0, 3]$ (discard $x = -1$).',
          },
          {
            label: 'Evaluate f(x) at All Candidates',
            content:
              '• $f(0) = 0 - 0 + 1 = 1$\n• $f(1) = 1 - 3 + 1 = -1$\n• $f(3) = 27 - 9 + 1 = 19$',
          },
        ],
        finalAnswer: 'Absolute maximum is $19$ (at $x = 3$); absolute minimum is $-1$ (at $x = 1$).',
      },
      {
        id: 'm4-ex2',
        title: 'Verifying & Solving the Mean Value Theorem',
        packetRef: 'Packet #23',
        prompt:
          'Verify that $f(x) = x^3 + x - 1$ satisfies the hypotheses of the Mean Value Theorem on $[0, 2]$, then find all $c \\in (0, 2)$ satisfying its conclusion.',
        hint: 'Compute the average rate of change $\\frac{f(2)-f(0)}{2-0}$, set $f\'(c)$ equal to it, and select the positive root inside $(0, 2)$.',
        steps: [
          {
            label: 'Verify Hypotheses',
            content:
              'Because $f(x) = x^3 + x - 1$ is a polynomial, it is continuous on $[0, 2]$ and differentiable on $(0, 2)$. MVT applies.',
          },
          {
            label: 'Compute Secant Slope',
            content:
              '$$f(0) = -1, \\quad f(2) = 8 + 2 - 1 = 9 \\implies \\frac{f(2) - f(0)}{2 - 0} = \\frac{9 - (-1)}{2} = 5$$',
          },
          {
            label: "Solve f'(c) = 5",
            content:
              '$$3c^2 + 1 = 5 \\implies 3c^2 = 4 \\implies c^2 = \\frac{4}{3} \\implies c = \\pm \\frac{2\\sqrt{3}}{3}$$ Since $c$ must lie in $(0, 2)$, only $c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$ works.',
          },
        ],
        finalAnswer: '$c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$',
      },
    ],
    quiz: [
      {
        id: 'q-m4-1',
        moduleId: 'module-4',
        packetRef: 'Packet #22',
        type: 'numeric',
        prompt: 'What is the **absolute maximum value** of $f(x) = x^3 - 3x + 1$ on $[0, 3]$?',
        numericAnswer: 19,
        numericDisplay: '$19$',
        explanation:
          'Candidates are $x = 0, 1, 3$ ($x = -1$ is outside $[0,3]$). Evaluating gives $f(0)=1$, $f(1)=-1$, and $f(3)=19$. The absolute max is $19$.',
      },
      {
        id: 'q-m4-2',
        moduleId: 'module-4',
        packetRef: 'Packet #23',
        type: 'numeric',
        prompt:
          'Find the value $c \\in (0, 2)$ guaranteed by the Mean Value Theorem for $f(x) = x^3 + x - 1$ on $[0, 2]$. (You may enter `2*sqrt(3)/3` or a 3-decimal value.)',
        numericAnswer: (2 * Math.sqrt(3)) / 3,
        tolerance: 0.01,
        numericDisplay: '$\\frac{2\\sqrt{3}}{3} \\approx 1.155$',
        explanation:
          'Average rate of change is $\\frac{9-(-1)}{2} = 5$. Setting $3c^2 + 1 = 5$ gives $c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$.',
      },
      {
        id: 'q-m4-3',
        moduleId: 'module-4',
        type: 'mcq',
        prompt:
          'Suppose the graph of $f\'(x)$ is **above the $x$-axis** and **decreasing** on the interval $(1, 4)$. What does this tell you about $f(x)$ on $(1, 4)$?',
        choices: [
          '$f$ is increasing and concave up',
          '$f$ is increasing and concave down',
          '$f$ is decreasing and concave up',
          '$f$ is decreasing and concave down',
        ],
        correctIndex: 1,
        explanation:
          '$f\'$ above the $x$-axis means $f\'(x) > 0$, so $f$ is **increasing**. $f\'$ decreasing means $f\'\'(x) < 0$, so $f$ is **concave down**.',
      },
      {
        id: 'q-m4-4',
        moduleId: 'module-4',
        type: 'mcq',
        prompt:
          'Which function fails to satisfy the hypotheses of the Mean Value Theorem on $[-1, 1]$?',
        choices: [
          '$f(x) = x^3 - 2x$',
          '$f(x) = \\sin x$',
          '$f(x) = |x|$',
          '$f(x) = e^x$',
        ],
        correctIndex: 2,
        explanation:
          '$f(x) = |x|$ is continuous on $[-1, 1]$, but it has a sharp corner at $x = 0 \\in (-1, 1)$, so it is NOT differentiable on $(-1, 1)$.',
      },
      {
        id: 'q-m4-5',
        moduleId: 'module-4',
        packetRef: 'Packet #1(b)',
        type: 'numeric',
        prompt: 'If $f$ is an odd function and $f(2) \\approx 2.8$, estimate $f(-2)$.',
        numericAnswer: -2.8,
        tolerance: 0.01,
        numericDisplay: '$-2.8$',
        explanation:
          'An odd function satisfies $f(-x) = -f(x)$ (180° rotational symmetry about the origin), so $f(-2) = -f(2) \\approx -2.8$.',
      },
    ],
  },

  // =========================================================================
  // MODULE 5: OPTIMIZATION
  // =========================================================================
  {
    id: 'module-5',
    number: 5,
    shortTitle: 'Optimization',
    title: 'Module 5: Applied Optimization',
    subtitle:
      'Translate word problems into single-variable calculus problems using objective & constraint equations, feasible domains, and derivative verification.',
    packetProblems: 'Review Packet #25, #26',
    concepts: [
      {
        title: 'Primary (Objective) vs. Secondary (Constraint) Equations',
        summary:
          'Every AP optimization problem asks you to maximize or minimize one quantity (**objective**) subject to a fixed budget, volume, area, or perimeter (**constraint**).',
        keyFormulas: [
          '\\text{Solve constraint for } y \\implies \\text{Substitute into objective } Q(x) \\implies Q\'(x) = 0',
        ],
        bullets: [
          '**Identify the Target Word:** "Minimize material/cost" $\\implies$ objective is surface area $S$. "Maximize printed area" $\\implies$ objective is inner area $A$.',
          '**State the Feasible Domain:** Physical lengths must be positive ($x > 0$ for the box; $w > 2$ and $h > 3$ for a poster with 1-in side margins and 2-in top + 1-in bottom margins).',
          '**Verify Global Max/Min:** On an open interval $(a, b)$, a single critical number with $Q\'\'(c) > 0$ (or $Q\'$ changing $- \\to +$) guarantees an absolute minimum; $Q\'\'(c) < 0$ (or $Q\'$ changing $+ \\to -$) guarantees an absolute maximum.',
        ],
        apTip:
          'Always re-read the final sentence of the prompt! Does it ask for the **dimensions**, the **optimal value**, or just one side length? Answer what was asked and include units.',
      },
    ],
    examples: [
      {
        id: 'm5-ex1',
        title: 'Open-Top Square-Base Box (Minimum Material)',
        packetRef: 'Packet #25',
        prompt:
          'An open-top box with a square base must hold a volume of $32{,}000\\text{ cm}^3$. Find the dimensions that minimize the total surface area of material used.',
        hint: 'Write $S = x^2 + 4xh$ (only ONE base since the top is open!) and eliminate $h$ using $x^2 h = 32{,}000$.',
        steps: [
          {
            label: 'Write Objective & Constraint',
            content:
              'Objective (surface area): $S = x^2 + 4xh$.\nConstraint (volume): $x^2 h = 32{,}000 \\implies h = \\frac{32{,}000}{x^2}$, domain $x > 0$.',
          },
          {
            label: 'Reduce to One Variable & Differentiate',
            content:
              '$$S(x) = x^2 + 4x\\left(\\frac{32{,}000}{x^2}\\right) = x^2 + \\frac{128{,}000}{x}$$ $$S\'(x) = 2x - \\frac{128{,}000}{x^2} = 0 \\implies 2x^3 = 128{,}000 \\implies x^3 = 64{,}000 \\implies x = 40\\text{ cm}$$',
          },
          {
            label: 'Verify Minimum & Find Height',
            content:
              '$S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ for all $x > 0$, confirming an absolute minimum at $x = 40$. Then $h = \\frac{32{,}000}{40^2} = 20\\text{ cm}$.',
          },
        ],
        finalAnswer: '$40\\text{ cm} \\times 40\\text{ cm} \\times 20\\text{ cm}$ (minimum surface area $4{,}800\\text{ cm}^2$).',
      },
      {
        id: 'm5-ex2',
        title: 'Printed Poster with Margins (Maximum Print Area)',
        packetRef: 'Packet #26',
        prompt:
          'A rectangular poster has a total area of $180\\text{ in}^2$, with $1\\text{-in}$ margins on the bottom and both sides and a $2\\text{-in}$ margin at the top. Find the overall poster dimensions that maximize the printed area.',
        hint: 'Let overall width $= w$ and overall height $= h$, so $wh = 180$. Subtract $2\\text{ in}$ from width and $3\\text{ in}$ from height for the printed region.',
        steps: [
          {
            label: 'Objective & Constraint',
            content:
              'Constraint: $wh = 180 \\implies h = \\frac{180}{w}$.\nObjective (printed area): $A(w) = (w - 2)(h - 3) = (w - 2)\\left(\\frac{180}{w} - 3\\right) = 186 - 3w - \\frac{360}{w}$, for $2 < w < 60$.',
          },
          {
            label: "Solve A'(w) = 0",
            content:
              '$$A\'(w) = -3 + \\frac{360}{w^2} = 0 \\implies w^2 = 120 \\implies w = 2\\sqrt{30} \\approx 10.954\\text{ in}$$',
          },
          {
            label: 'Verify Maximum & Find Height',
            content:
              '$A\'\'(w) = -\\frac{720}{w^3} < 0$ for $w > 0$, confirming an absolute maximum. Height $h = \\frac{180}{2\\sqrt{30}} = 3\\sqrt{30} \\approx 16.432\\text{ in}$.',
          },
        ],
        finalAnswer: '$2\\sqrt{30}\\text{ in} \\times 3\\sqrt{30}\\text{ in} \\approx 10.95\\text{ in} \\times 16.43\\text{ in}$.',
      },
    ],
    quiz: [
      {
        id: 'q-m5-1',
        moduleId: 'module-5',
        packetRef: 'Packet #25',
        type: 'numeric',
        prompt:
          'An open-top box with a square base holds $32{,}000\\text{ cm}^3$. What **base side length** $x$ (in cm) minimizes the surface area?',
        numericAnswer: 40,
        numericDisplay: '$40\\text{ cm}$',
        unitHint: 'cm',
        explanation:
          '$S(x) = x^2 + \\frac{128{,}000}{x} \\implies S\'(x) = 2x - \\frac{128{,}000}{x^2} = 0 \\implies x^3 = 64{,}000 \\implies x = 40\\text{ cm}$.',
      },
      {
        id: 'q-m5-2',
        moduleId: 'module-5',
        packetRef: 'Packet #26',
        type: 'numeric',
        prompt:
          'A rectangular poster has total area $180\\text{ in}^2$, with $1\\text{-in}$ side/bottom margins and a $2\\text{-in}$ top margin. What overall **poster width** (in inches, to 2 decimals) maximizes printed area?',
        numericAnswer: 2 * Math.sqrt(30),
        tolerance: 0.05,
        numericDisplay: '$2\\sqrt{30} \\approx 10.95\\text{ in}$',
        unitHint: 'inches (e.g. 2*sqrt(30) or 10.95)',
        explanation:
          '$A(w) = 186 - 3w - \\frac{360}{w} \\implies A\'(w) = -3 + \\frac{360}{w^2} = 0 \\implies w = \\sqrt{120} = 2\\sqrt{30} \\approx 10.95\\text{ in}$.',
      },
      {
        id: 'q-m5-3',
        moduleId: 'module-5',
        type: 'numeric',
        prompt:
          'A farmer has $200\\text{ ft}$ of fencing to enclose a rectangular pasture against a straight barn wall (so fencing is only needed on **three** sides). What is the **maximum possible area** (in $\\text{ft}^2$)?',
        numericAnswer: 5000,
        numericDisplay: '$5{,}000\\text{ ft}^2$',
        unitHint: 'sq ft',
        explanation:
          'Let $x$ be the two sides perpendicular to the barn and $y = 200 - 2x$ be the side parallel. $A(x) = x(200 - 2x) = 200x - 2x^2$. $A\'(x) = 200 - 4x = 0 \\implies x = 50$, $y = 100$, so $A = 50 \\times 100 = 5{,}000\\text{ ft}^2$.',
      },
      {
        id: 'q-m5-4',
        moduleId: 'module-5',
        type: 'mcq',
        prompt:
          'When minimizing $S(x) = x^2 + \\frac{128{,}000}{x}$ on $(0, \\infty)$, why does $S\'\'(40) > 0$ prove $x = 40$ gives the **absolute** (not just local) minimum?',
        choices: [
          'Because $x = 40$ is an integer',
          'Because $S\'\'(x) > 0$ for ALL $x > 0$ (concave up everywhere on the domain), so the single critical point must be the global minimum',
          'Because the Closed Interval Method applies to $(0, \\infty)$',
          'Because $S(0) = 0$',
        ],
        correctIndex: 1,
        explanation:
          'When $S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ on the entire domain $(0, \\infty)$, $S\'$ is strictly negative for $x < 40$ and strictly positive for $x > 40$, guaranteeing a unique global minimum.',
      },
    ],
  },

  // =========================================================================
  // MODULE 6: INTEGRATION & RIEMANN SUMS
  // =========================================================================
  {
    id: 'module-6',
    number: 6,
    shortTitle: 'Integration & Riemann',
    title: 'Module 6: Integration & Riemann Sums',
    subtitle:
      'Approximate accumulation with Left, Right, Midpoint, and Trapezoidal sums, compute geometric definite integrals, apply integral properties, and find average function value.',
    packetProblems: 'Review Packet #27–#29',
    concepts: [
      {
        title: 'Left, Right, Midpoint & Trapezoidal Riemann Sums',
        summary:
          'Riemann sums partition $[a, b]$ into $n$ subintervals and approximate the net accumulated change (such as distance from velocity data) using rectangles or trapezoids.',
        keyFormulas: [
          'L_n = \\sum_{i=0}^{n-1} f(x_i)\\Delta x, \\qquad R_n = \\sum_{i=1}^{n} f(x_i)\\Delta x, \\qquad T_n = \\sum_{i=1}^n \\frac{f(x_{i-1})+f(x_i)}{2}\\Delta x_i',
        ],
        bullets: [
          '**Overestimate vs. Underestimate:** If $f$ is **increasing**, Left sums **underestimate** and Right sums **overestimate**. If $f$ is **decreasing**, Left sums **overestimate** and Right sums **underestimate**.',
          '**Trapezoids & Concavity:** Trapezoids **overestimate** when $f$ is concave up ($f\'\' > 0$) and **underestimate** when $f$ is concave down ($f\'\' < 0$).',
          '**Non-Uniform Tables:** Always check whether $\\Delta x$ is constant! If intervals have different widths, multiply each subinterval by its own $\\Delta x_i$.',
        ],
      },
      {
        title: 'Definite Integrals as Signed Net Area & Integral Properties',
        summary:
          'The definite integral $\\int_a^b f(x)\\,dx$ equals **(Area above $x$-axis) $-$ (Area below $x$-axis)** when $a < b$.',
        keyFormulas: [
          '\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx, \\qquad \\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx',
          'f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx',
        ],
        bullets: [
          '**Geometric Shapes:** Memorize triangle ($\\frac{1}{2}bh$), trapezoid ($\\frac{b_1+b_2}{2}h$), and semicircle ($\\frac{1}{2}\\pi r^2$). Remember to attach a **minus sign** for regions below the $x$-axis!',
          '**Splitting Intervals:** Treat integrals like vectors on a number line: if $\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f$, solve algebraically for the missing piece.',
          '**Average Value vs. AROC:** Average *value* of $f$ is $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$; average *rate of change* of $f$ is $\\frac{f(b)-f(a)}{b-a}$.',
        ],
      },
    ],
    examples: [
      {
        id: 'm6-ex1',
        title: 'Properties of Definite Integrals',
        packetRef: 'Packet #27',
        prompt:
          'Suppose $\\int_0^1 f(t)\\,dt = 2$, $\\int_0^4 f(t)\\,dt = -6$, and $\\int_3^4 f(t)\\,dt = 1$. Find $\\int_1^3 f(t)\\,dt$.',
        hint: 'Split the big interval $[0, 4]$ into $[0, 1] + [1, 3] + [3, 4]$.',
        steps: [
          {
            label: 'Apply Interval Additivity',
            content:
              '$$\\int_0^4 f(t)\\,dt = \\int_0^1 f(t)\\,dt + \\int_1^3 f(t)\\,dt + \\int_3^4 f(t)\\,dt$$',
          },
          {
            label: 'Substitute & Solve',
            content:
              '$$-6 = 2 + \\int_1^3 f(t)\\,dt + 1 \\implies \\int_1^3 f(t)\\,dt = -6 - 3 = -9$$',
          },
        ],
        finalAnswer: '$\\int_1^3 f(t)\\,dt = -9$',
      },
      {
        id: 'm6-ex2',
        title: 'Geometric Definite Integral with Semicircle',
        packetRef: 'Packet #28',
        prompt:
          'Let $g(x)$ consist of a line segment from $(0,4)$ to $(2,0)$, a lower semicircle of radius $2$ centered at $(4,0)$ from $x=2$ to $x=6$, and a line segment from $(6,0)$ to $(7,1)$. Evaluate $\\int_0^7 g(x)\\,dx$.',
        hint: 'Compute each geometric region separately, paying close attention to the minus sign on the lower semicircle.',
        steps: [
          {
            label: 'Triangle on [0, 2]',
            content: 'Above the $x$-axis, base $2$, height $4$: $\\int_0^2 g(x)\\,dx = \\frac{1}{2}(2)(4) = 4$.',
          },
          {
            label: 'Lower Semicircle on [2, 6]',
            content:
              'Below the $x$-axis, radius $r = 2$: $\\int_2^6 g(x)\\,dx = -\\frac{1}{2}\\pi(2^2) = -2\\pi$.',
          },
          {
            label: 'Triangle on [6, 7] & Sum',
            content:
              'Above the $x$-axis, base $1$, height $1$: $\\int_6^7 g(x)\\,dx = \\frac{1}{2}(1)(1) = 0.5$.\nTotal: $\\int_0^7 g(x)\\,dx = 4 - 2\\pi + 0.5 = 4.5 - 2\\pi$.',
          },
        ],
        finalAnswer: '$4.5 - 2\\pi \\approx -1.783$',
      },
      {
        id: 'm6-ex3',
        title: 'Riemann Sums from Velocity Data',
        packetRef: 'Packet #29',
        prompt:
          'A runner accelerates steadily over $3\\text{ s}$ with velocities $v(t)$ every $\\Delta t = 0.5\\text{ s}$: $0, 6.2, 10.8, 14.9, 18.1, 19.4, 20.2\\text{ ft/s}$. Compute the lower (left) and upper (right) Riemann sum estimates for total distance on $[0, 3]$.',
        hint: 'Since $v(t)$ is increasing, the left-endpoint sum uses the first 6 values (lower estimate) and the right-endpoint sum uses the last 6 values (upper estimate).',
        steps: [
          {
            label: 'Lower (Left-Endpoint) Sum',
            content:
              '$$L_6 = 0.5(0 + 6.2 + 10.8 + 14.9 + 18.1 + 19.4) = 0.5(69.4) = 34.7\\text{ ft}$$',
          },
          {
            label: 'Upper (Right-Endpoint) Sum',
            content:
              '$$R_6 = 0.5(6.2 + 10.8 + 14.9 + 18.1 + 19.4 + 20.2) = 0.5(89.6) = 44.8\\text{ ft}$$',
          },
        ],
        finalAnswer: 'Lower (Left): $34.7\\text{ ft}$; Upper (Right): $44.8\\text{ ft}$.',
      },
    ],
    quiz: [
      {
        id: 'q-m6-1',
        moduleId: 'module-6',
        packetRef: 'Packet #27',
        type: 'numeric',
        prompt:
          'Given $\\int_0^1 f(t)\\,dt = 2$, $\\int_0^4 f(t)\\,dt = -6$, and $\\int_3^4 f(t)\\,dt = 1$, find $\\int_1^3 f(t)\\,dt$.',
        numericAnswer: -9,
        numericDisplay: '$-9$',
        explanation:
          '$\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f \\implies -6 = 2 + \\int_1^3 f + 1 \\implies \\int_1^3 f = -9$.',
      },
      {
        id: 'q-m6-2',
        moduleId: 'module-6',
        packetRef: 'Packet #28(c)',
        type: 'numeric',
        prompt:
          'For $g(x)$ from $(0,4)$ to $(2,0)$, a lower semicircle of radius $2$ on $[2,6]$, and $(6,0)$ to $(7,1)$, compute $\\int_0^7 g(x)\\,dx$. (Enter `4.5 - 2*pi` or decimal.)',
        numericAnswer: 4.5 - 2 * Math.PI,
        tolerance: 0.02,
        numericDisplay: '$4.5 - 2\\pi \\approx -1.783$',
        explanation:
          'Triangle $+4$, lower semicircle $-\\frac{1}{2}\\pi(2^2) = -2\\pi$, triangle $+0.5$. Total $= 4.5 - 2\\pi \\approx -1.783$.',
      },
      {
        id: 'q-m6-3',
        moduleId: 'module-6',
        packetRef: 'Packet #29',
        type: 'numeric',
        prompt:
          'Using the runner velocity table below, compute the **upper (right-endpoint)** Riemann sum on $[0, 3]$ with $n = 6$ subintervals.',
        table: {
          headers: ['$t$ (s)', '0', '0.5', '1.0', '1.5', '2.0', '2.5', '3.0'],
          rows: [['$v$ (ft/s)', '0', '6.2', '10.8', '14.9', '18.1', '19.4', '20.2']],
        },
        numericAnswer: 44.8,
        tolerance: 0.05,
        numericDisplay: '$44.8\\text{ ft}$',
        unitHint: 'feet',
        explanation:
          '$R_6 = 0.5(6.2 + 10.8 + 14.9 + 18.1 + 19.4 + 20.2) = 0.5(89.6) = 44.8\\text{ ft}$.',
      },
      {
        id: 'q-m6-4',
        moduleId: 'module-6',
        type: 'numeric',
        prompt:
          'If $\\int_2^6 f(x)\\,dx = 20$, what is the **average value** of $f$ on the interval $[2, 6]$?',
        numericAnswer: 5,
        numericDisplay: '$5$',
        explanation:
          '$f_{\\text{avg}} = \\frac{1}{6 - 2}\\int_2^6 f(x)\\,dx = \\frac{1}{4}(20) = 5$.',
      },
      {
        id: 'q-m6-5',
        moduleId: 'module-6',
        type: 'mcq',
        prompt:
          'If $f$ is **decreasing** and **concave up** on $[a, b]$, which statement is guaranteed?',
        choices: [
          'Left Riemann sum is an underestimate, and Trapezoidal sum is an underestimate',
          'Left Riemann sum is an overestimate, and Trapezoidal sum is an overestimate',
          'Right Riemann sum is an overestimate, and Trapezoidal sum is an underestimate',
          'Left Riemann sum is an underestimate, and Trapezoidal sum is an overestimate',
        ],
        correctIndex: 1,
        explanation:
          'For a decreasing function, left endpoints are the highest points on each subinterval (Left = overestimate). For a concave-up function, secant segments lie above the curve (Trapezoid = overestimate).',
      },
    ],
  },
];

export const ALL_QUIZ_QUESTIONS = MODULES.flatMap((m) => m.quiz);
