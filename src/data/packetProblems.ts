import type { PacketProblem } from '../types/study';

export const PACKET_PROBLEMS: PacketProblem[] = [
  // =========================================================================
  // PART 1: FUNCTIONS, RATES OF CHANGE & LIMITS (#1–#7)
  // =========================================================================
  {
    number: 1,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-4',
    title: 'Graphical Function Analysis',
    prompt:
      'Suppose a continuous odd function $f$ is defined on $[-6, 6]$ with range $[-4, 4]$, increasing on $[-4, 4]$ and decreasing on $[-6, -4]$ and $[4, 6]$.\n(a) Explain what it means geometrically for $f$ to be an odd function, and write the algebraic condition $f(-x) = -f(x)$.\n(b) If $f(2) \\approx 2.8$, estimate $f(-2)$.\n(c) State the domain, range, and intervals of increase for $f$.',
    hint: 'Odd functions have 180° rotational symmetry about the origin $(0,0)$, meaning every point $(x, y)$ has a twin $(-x, -y)$.',
    steps: [
      {
        label: 'Geometric & Algebraic Definition (a)',
        content:
          'Geometrically, an odd function is symmetric with respect to the **origin** (rotating the graph $180^\\circ$ about $(0,0)$ leaves it unchanged). Algebraically: $f(-x) = -f(x)$ for all $x$ in the domain.',
      },
      {
        label: 'Evaluate f(-2) (b)',
        content: 'Using $f(-x) = -f(x)$ with $x = 2$: $f(-2) = -f(2) \\approx -2.8$.',
      },
      {
        label: 'Read Domain, Range & Intervals (c)',
        content:
          'Domain: $[-6, 6]$; Range: $[-4, 4]$; Increasing on $[-4, 4]$.',
      },
    ],
    finalAnswer: '(a) Origin symmetry, $f(-x)=-f(x)$; (b) $-2.8$; (c) D: $[-6, 6]$, R: $[-4, 4]$, inc: $[-4, 4]$.',
  },
  {
    number: 2,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'Average vs. Instantaneous Velocity (Lunar Projectile)',
    prompt:
      'A projectile is launched straight upward on a low-gravity surface with an initial velocity of $58\\text{ m/s}$. Its height in meters after $t$ seconds is modeled by $h(t) = 58t - 0.83t^2$.\n(a) Compute the average velocity over $[1, 2]$, $[1, 1.5]$, $[1, 1.1]$, $[1, 1.01]$, and $[1, 1.001]$.\n(b) Estimate the instantaneous velocity at $t = 1\\text{ s}$, then verify using $h\'(1)$.',
    hint: 'Algebraically simplify $\\frac{h(1+\\Delta t) - h(1)}{\\Delta t}$ to $56.34 - 0.83\\Delta t$ to compute all five intervals effortlessly!',
    steps: [
      {
        label: 'Simplify Average Velocity Formula',
        content:
          'For $[1, 1+\\Delta t]$: $$\\frac{h(1+\\Delta t) - h(1)}{\\Delta t} = 58 - 0.83(2 + \\Delta t) = 56.34 - 0.83\\Delta t$$',
      },
      {
        label: 'Compute All Five Intervals (a)',
        content:
          '• $[1, 2]$ ($\\Delta t=1$): $56.34 - 0.83 = 55.51\\text{ m/s}$\n• $[1, 1.5]$ ($\\Delta t=0.5$): $55.925\\text{ m/s}$ (packet rounds $55.926$)\n• $[1, 1.1]$ ($\\Delta t=0.1$): $56.257 \\approx 56.26\\text{ m/s}$\n• $[1, 1.01]$ ($\\Delta t=0.01$): $56.332\\text{ m/s}$\n• $[1, 1.001]$ ($\\Delta t=0.001$): $56.339\\text{ m/s}$',
      },
      {
        label: 'Verify Instantaneous Velocity (b)',
        content:
          'The average velocities converge to $56.34\\text{ m/s}$. Differentiating: $h\'(t) = 58 - 1.66t \\implies h\'(1) = 58 - 1.66 = 56.34\\text{ m/s}$.',
      },
    ],
    finalAnswer: '(a) $55.51,\\; 55.926,\\; 56.26,\\; 56.332,\\; 56.339\\text{ m/s}$; (b) $56.34\\text{ m/s}$.',
  },
  {
    number: 3,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'Tabular Position & Velocity',
    prompt:
      'The distance $s$ (in feet) traveled by a vehicle at time $t$ (in seconds) is recorded below.\n(a) Find the average velocity starting at $t = 2$ over durations of $3\\text{ s}$, $2\\text{ s}$, and $1\\text{ s}$.\n(b) Estimate the instantaneous velocity at $t = 2$ using the symmetric difference quotient on $[1, 3]$.',
    table: {
      headers: ['$t$ (sec)', '0', '1', '2', '3', '4', '5'],
      rows: [['$s$ (feet)', '0', '10', '32', '70', '119', '178']],
    },
    hint: 'Duration $3\\text{ s}$ starting at $t=2$ means $[2, 5]$; duration $2\\text{ s}$ is $[2, 4]$; duration $1\\text{ s}$ is $[2, 3]$.',
    steps: [
      {
        label: 'Average Velocities Starting at t = 2 (a)',
        content:
          '• $[2, 5]$: $\\frac{178 - 32}{5 - 2} = \\frac{146}{3} \\approx 48.667 \\approx 48.7\\text{ ft/s}$\n• $[2, 4]$: $\\frac{119 - 32}{4 - 2} = \\frac{87}{2} = 43.5\\text{ ft/s}$\n• $[2, 3]$: $\\frac{70 - 32}{3 - 2} = 38\\text{ ft/s}$',
      },
      {
        label: 'Symmetric Difference Quotient on [1, 3] (b)',
        content: '$$v(2) \\approx \\frac{s(3) - s(1)}{3 - 1} = \\frac{70 - 10}{2} = 30\\text{ ft/s}$$',
      },
    ],
    finalAnswer: '(a) $48.7,\\; 43.5,\\; 38\\text{ ft/s}$; (b) $30\\text{ ft/s}$.',
  },
  {
    number: 4,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'Limit Laws',
    prompt:
      'Given $\\lim_{x\\to 2} f(x) = 2$, $\\lim_{x\\to 2} g(x) = 0$, $\\lim_{x\\to 0} f(x) = 0$, and $\\lim_{x\\to 1} f(x) = 1$, evaluate:\n(a) $\\lim_{x\\to 2}[f(x) + g(x)]$\n(b) $\\lim_{x\\to 2} x^3 f(x)$\n(c) $\\lim_{x\\to 1} \\sqrt{3 + f(x)}$',
    hint: 'Apply sum, product, power, and root limit laws directly since every constituent limit exists.',
    steps: [
      {
        label: 'Apply Limit Laws',
        content:
          '(a) $\\lim_{x\\to 2} f(x) + \\lim_{x\\to 2} g(x) = 2 + 0 = 2$.\n(b) $(\\lim_{x\\to 2} x^3)(\\lim_{x\\to 2} f(x)) = 2^3 \\cdot 2 = 8 \\cdot 2 = 16$.\n(c) $\\sqrt{3 + \\lim_{x\\to 1} f(x)} = \\sqrt{3 + 1} = \\sqrt{4} = 2$.',
      },
    ],
    finalAnswer: '(a) $2$; (b) $16$; (c) $2$.',
  },
  {
    number: 5,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'Algebraic Limit Evaluation',
    prompt:
      'Evaluate each limit, if it exists:\n(a) $\\lim_{t\\to 9}\\frac{9-t}{3-\\sqrt{t}}$\n(b) $\\lim_{x\\to 2}\\frac{\\frac{1}{x}-\\frac{1}{2}}{x-2}$\n(c) $\\lim_{x\\to -3}\\frac{x^2-x-12}{x+3}$\n(d) $\\lim_{x\\to -4}|x+4|$\n(e) $\\lim_{x\\to 2}\\frac{|x-2|}{x-2}$',
    hint: 'Cancel indeterminate factors in (a)–(c); use direct substitution in (d); compare left/right limits in (e).',
    steps: [
      {
        label: 'Parts (a), (b), and (c)',
        content:
          '(a) $\\frac{(3-\\sqrt{t})(3+\\sqrt{t})}{3-\\sqrt{t}} = 3+\\sqrt{t} \\to 3+3 = 6$.\n(b) $\\frac{2-x}{2x(x-2)} = -\\frac{1}{2x} \\to -\\frac{1}{4}$.\n(c) $\\frac{(x-4)(x+3)}{x+3} = x-4 \\to -3-4 = -7$.',
      },
      {
        label: 'Parts (d) and (e)',
        content:
          '(d) $|x+4|$ is continuous everywhere: $|-4+4| = 0$.\n(e) From the right ($x>2$), $\\frac{x-2}{x-2} = +1$; from the left ($x<2$), $\\frac{-(x-2)}{x-2} = -1$. Since $1 \\neq -1$, the limit **DNE**.',
      },
    ],
    finalAnswer: '(a) $6$; (b) $-\\frac{1}{4}$; (c) $-7$; (d) $0$; (e) DNE.',
  },
  {
    number: 6,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'One-Sided Limits of a Piecewise Function',
    prompt:
      'Define $h(x) = \\begin{cases} x & x < 0 \\\\ x^2 & 0 < x \\le 2 \\\\ 8 - x & x > 2 \\end{cases}$.\nEvaluate: (a) $\\lim_{x\\to 0^+} h(x)$, (b) $\\lim_{x\\to 0} h(x)$, (c) $\\lim_{x\\to 1} h(x)$, (d) $\\lim_{x\\to 2^-} h(x)$, (e) $\\lim_{x\\to 2^+} h(x)$, (f) $\\lim_{x\\to 2} h(x)$.',
    hint: 'Pick the branch that corresponds to the side of approach—even if $h(0)$ is undefined, the limit at $0$ can still exist!',
    steps: [
      {
        label: 'Near x = 0 and x = 1',
        content:
          '(a) $\\lim_{x\\to 0^+} x^2 = 0$.\n(b) Since $\\lim_{x\\to 0^-} x = 0$ and $\\lim_{x\\to 0^+} x^2 = 0$, $\\lim_{x\\to 0} h(x) = 0$.\n(c) Near $x=1$, $h(x)=x^2 \\implies \\lim_{x\\to 1} h(x) = 1^2 = 1$.',
      },
      {
        label: 'Near x = 2',
        content:
          '(d) $\\lim_{x\\to 2^-} x^2 = 4$.\n(e) $\\lim_{x\\to 2^+} (8-x) = 6$.\n(f) Since $4 \\neq 6$, $\\lim_{x\\to 2} h(x)$ **DNE**.',
      },
    ],
    finalAnswer: '(a) $0$; (b) $0$; (c) $1$; (d) $4$; (e) $6$; (f) DNE.',
  },
  {
    number: 7,
    part: 1,
    partTitle: 'Part 1: Functions, Rates of Change & Limits',
    moduleId: 'module-1',
    title: 'Continuity & Discontinuities',
    prompt:
      'Identify all points of discontinuity for $f(x) = \\begin{cases} 2x+1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x-1 & x \\ge 1 \\end{cases}$ and classify whether $f$ is continuous from the left, from the right, or neither at each point.',
    hint: 'Test the two boundary points $x = -1$ and $x = 1$ by comparing $L^-$, $L^+$, and the defined endpoint value.',
    steps: [
      {
        label: 'At x = -1',
        content:
          '$L^- = 2(-1)+1 = -1$, $L^+ = 3(-1) = -3$, and $f(-1) = -1$. Jump discontinuity; since $L^- = f(-1)$, $f$ is **left-continuous** at $x = -1$.',
      },
      {
        label: 'At x = 1',
        content:
          '$L^- = 3(1) = 3$, $L^+ = 2(1)-1 = 1$, and $f(1) = 1$. Jump discontinuity; since $L^+ = f(1)$, $f$ is **right-continuous** at $x = 1$.',
      },
    ],
    finalAnswer: 'Discontinuous at $x = -1$ (left-continuous) and $x = 1$ (right-continuous).',
  },

  // =========================================================================
  // PART 2: DERIVATIVES & DIFFERENTIATION RULES (#8–#17)
  // =========================================================================
  {
    number: 8,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Tangent Line Equations',
    prompt:
      'Find the equation of the tangent line to each curve at the given point:\n(a) $y = \\frac{1}{\\sqrt{x}}$ at $(1, 1)$\n(b) $g(x) = 1 - x^3$ at $(0, 1)$\n(c) $y = \\frac{\\sqrt{x}}{x + 1}$ at $(4, 0.4)$',
    hint: 'Compute the slope $m = f\'(x_0)$, then substitute into point-slope form $y - y_0 = m(x - x_0)$.',
    steps: [
      {
        label: 'Part (a): y = x^(-1/2) at (1, 1)',
        content:
          '$y\' = -\\frac{1}{2}x^{-3/2} \\implies m = -\\frac{1}{2}$. Line: $y - 1 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{3}{2}$.',
      },
      {
        label: 'Part (b): g(x) = 1 - x^3 at (0, 1)',
        content: '$g\'(x) = -3x^2 \\implies g\'(0) = 0$. Horizontal tangent line: $y = 1$.',
      },
      {
        label: 'Part (c): y = √x / (x + 1) at (4, 0.4)',
        content:
          '$y\' = \\frac{\\frac{1}{2\\sqrt{x}}(x+1) - \\sqrt{x}}{(x+1)^2}$. At $x=4$: $m = \\frac{\\frac{5}{4} - 2}{25} = -\\frac{3}{100}$.\nLine: $y - \\frac{2}{5} = -\\frac{3}{100}(x - 4) \\implies y = -\\frac{3}{100}x + \\frac{13}{25}$.',
      },
    ],
    finalAnswer: '(a) $y = -\\frac{1}{2}x + \\frac{3}{2}$; (b) $y = 1$; (c) $y = -\\frac{3}{100}x + \\frac{13}{25}$.',
  },
  {
    number: 9,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-3',
    title: 'Projectile Kinematics',
    prompt:
      'Using $H(t) = 58t - 0.83t^2$ from Problem 2:\n(a) Find the velocity function $v(t)$ and evaluate $v(1)$ and $v(a)$.\n(b) Determine the time when the projectile returns to the ground ($H(t)=0, t>0$) and its impact velocity.',
    hint: 'Factor $t$ out of $H(t) = 0$ to find the impact time, then plug that time into $v(t)$.',
    steps: [
      {
        label: 'Velocity Function (a)',
        content:
          '$v(t) = H\'(t) = 58 - 1.66t$. Therefore $v(1) = 56.34\\text{ m/s}$ and $v(a) = 58 - 1.66a$.',
      },
      {
        label: 'Impact Time & Velocity (b)',
        content:
          'Set $H(t) = t(58 - 0.83t) = 0 \\implies t = \\frac{58}{0.83} \\approx 69.880\\text{ s}$.\nImpact velocity: $v\\left(\\frac{58}{0.83}\\right) = 58 - 1.66\\left(\\frac{58}{0.83}\\right) = 58 - 2(58) = -58\\text{ m/s}$.',
      },
    ],
    finalAnswer: '(a) $56.34\\text{ m/s}$, $58 - 1.66a$; (b) $t \\approx 69.88\\text{ s}$, impact velocity $-58\\text{ m/s}$.',
  },
  {
    number: 10,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-1',
    title: 'Population Growth Rate',
    prompt:
      'A city’s population $P$ (in thousands) is recorded over six years.\n(a) Compute the average rate of growth over $[1991, 1995]$, $[1993, 1995]$, and $[1995, 1997]$.\n(b) Estimate the instantaneous rate of growth in 1995 by averaging the rates immediately before and after 1995. Include units.',
    table: {
      headers: ['Year', '1991', '1993', '1995', '1997'],
      rows: [['$P$ (thousands)', '793', '820', '839', '874']],
    },
    hint: 'Remember $P$ is in **thousands**, so multiply rates by $1{,}000$ to express them in people/yr.',
    steps: [
      {
        label: 'Average Growth Rates (a)',
        content:
          '• $[1991, 1995]$: $\\frac{839 - 793}{4} = \\frac{46}{4} = 11.5\\text{ thousand/yr} = 11{,}500\\text{ people/yr}$\n• $[1993, 1995]$: $\\frac{839 - 820}{2} = 9.5\\text{ thousand/yr} = 9{,}500\\text{ people/yr}$\n• $[1995, 1997]$: $\\frac{874 - 839}{2} = 17.5\\text{ thousand/yr} = 17{,}500\\text{ people/yr}$',
      },
      {
        label: 'Instantaneous Estimate in 1995 (b)',
        content:
          'Average the left and right rates: $\\frac{9{,}500 + 17{,}500}{2} = 13{,}500\\text{ people/yr}$.',
      },
    ],
    finalAnswer: '(a) $11{,}500$; $9{,}500$; $17{,}500\\text{ people/yr}$; (b) $13{,}500\\text{ people/yr}$.',
  },
  {
    number: 11,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Basic Differentiation Rules',
    prompt:
      'Differentiate each function:\n(a) $G(s) = (s^2 + s + 1)(s^2 + 2)$\n(b) $h(x) = \\frac{x + 2}{x - 1}$\n(c) $v(x) = x\\sqrt{x} + \\frac{1}{x^2\\sqrt{x}}$',
    hint: 'Use Product Rule (or expand) for (a), Quotient Rule for (b), and rewrite (c) as $x^{3/2} + x^{-5/2}$ before applying Power Rule.',
    steps: [
      {
        label: 'Parts (a) and (b)',
        content:
          '(a) $G\'(s) = (2s+1)(s^2+2) + (s^2+s+1)(2s) = (2s^3+s^2+4s+2) + (2s^3+2s^2+2s) = 4s^3 + 3s^2 + 6s + 2$.\n(b) $h\'(x) = \\frac{1(x-1) - (x+2)(1)}{(x-1)^2} = \\frac{-3}{(x-1)^2}$.',
      },
      {
        label: 'Part (c)',
        content:
          'Rewrite $v(x) = x^{3/2} + x^{-5/2}$. Then $v\'(x) = \\frac{3}{2}x^{1/2} - \\frac{5}{2}x^{-7/2} = \\frac{3\\sqrt{x}}{2} - \\frac{5}{2x^3\\sqrt{x}}$.',
      },
    ],
    finalAnswer: '(a) $4s^3 + 3s^2 + 6s + 2$; (b) $\\frac{-3}{(x-1)^2}$; (c) $\\frac{3\\sqrt{x}}{2} - \\frac{5}{2x^3\\sqrt{x}}$.',
  },
  {
    number: 12,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Differentiability of a Piecewise Function',
    prompt:
      'Determine whether $f(x) = \\begin{cases} 2 - x & x \\le 1 \\\\ x^2 - 2x + 2 & x > 1 \\end{cases}$ is continuous and differentiable at $x = 1$. Justify using left- and right-hand derivatives.',
    hint: 'Check continuity first (match $y$-values at $x=1$), then compare the slopes $f\'_-(1)$ and $f\'_+(1)$.',
    steps: [
      {
        label: 'Verify Continuity at x = 1',
        content:
          '$\\lim_{x\\to 1^-} (2-x) = 1$, $\\lim_{x\\to 1^+} (x^2-2x+2) = 1$, and $f(1) = 1$. Thus $f$ IS continuous at $x = 1$.',
      },
      {
        label: 'Compare One-Sided Derivatives',
        content:
          'For $x < 1$, $f\'(x) = -1 \\implies f\'_-(1) = -1$.\nFor $x > 1$, $f\'(x) = 2x - 2 \\implies f\'_+(1) = 2(1) - 2 = 0$.\nSince $f\'_-(1) = -1 \\neq 0 = f\'_+(1)$, $f$ is NOT differentiable at $x = 1$ (corner).',
      },
    ],
    finalAnswer: 'Continuous at $x = 1$, NOT differentiable ($f\'_-(1) = -1 \\neq f\'_+(1) = 0$).',
  },
  {
    number: 13,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-3',
    title: 'Vertical Motion',
    prompt:
      'A ball is launched straight up at $80\\text{ ft/s}$, with height $s(t) = 80t - 16t^2$.\n(a) Find the time at which the ball reaches its maximum height and the maximum height itself.\n(b) Find the ball’s velocity when it is $96\\text{ ft}$ above the ground on the way up and on the way down.',
    hint: 'Set $v(t)=0$ for part (a), and solve $80t - 16t^2 = 96$ for part (b).',
    steps: [
      {
        label: 'Maximum Height (a)',
        content:
          '$v(t) = 80 - 32t = 0 \\implies t = 2.5\\text{ s}$.\n$s(2.5) = 80(2.5) - 16(2.5)^2 = 200 - 100 = 100\\text{ ft}$.',
      },
      {
        label: 'Velocities at Height 96 ft (b)',
        content:
          '$80t - 16t^2 = 96 \\implies 16t^2 - 80t + 96 = 0 \\implies t^2 - 5t + 6 = 0 \\implies (t-2)(t-3) = 0$.\nOn the way up ($t=2$): $v(2) = 80 - 64 = 16\\text{ ft/s}$.\nOn the way down ($t=3$): $v(3) = 80 - 96 = -16\\text{ ft/s}$.',
      },
    ],
    finalAnswer: '(a) $t = 2.5\\text{ s}$, $100\\text{ ft}$; (b) $v(2) = 16\\text{ ft/s}$, $v(3) = -16\\text{ ft/s}$.',
  },
  {
    number: 14,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Chain Rule, Trig, Exponential & Logarithmic Derivatives (10 Parts)',
    prompt:
      'Find the derivative of each function:\n(a) $y = \\sin(\\sqrt{x})$   (b) $g(x) = \\sqrt{x^2 - 7x}$   (c) $F(y) = \\left(\\frac{y-6}{y+7}\\right)^3$\n(d) $y = \\tan^2(x^3)$   (e) $y = \\frac{\\sin x}{1+\\cos x}$   (f) $h(\\theta) = \\theta\\csc\\theta - \\cot\\theta$\n(g) $y = \\arcsin(e^x)$   (h) $y = \\ln(x^2 e^x)$   (i) $y = x^{\\cos x}$   (j) $y = 2^{-t^2}$',
    hint: 'Identify outer vs. inner layers carefully. Simplify (h) with log laws first, and take $\\ln$ of both sides in (i).',
    steps: [
      {
        label: 'Parts (a)–(e)',
        content:
          '• (a) $\\cos(\\sqrt{x})\\cdot \\frac{1}{2\\sqrt{x}} = \\frac{\\cos\\sqrt{x}}{2\\sqrt{x}}$\n• (b) $\\frac{2x-7}{2\\sqrt{x^2-7x}}$\n• (c) $3\\left(\\frac{y-6}{y+7}\\right)^2 \\cdot \\frac{(y+7)-(y-6)}{(y+7)^2} = \\frac{39(y-6)^2}{(y+7)^4}$\n• (d) $2\\tan(x^3)\\cdot\\sec^2(x^3)\\cdot 3x^2 = 6x^2\\tan(x^3)\\sec^2(x^3)$\n• (e) $\\frac{\\cos x(1+\\cos x) - \\sin x(-\\sin x)}{(1+\\cos x)^2} = \\frac{\\cos x + 1}{(1+\\cos x)^2} = \\frac{1}{1+\\cos x}$',
      },
      {
        label: 'Parts (f)–(j)',
        content:
          '• (f) $h\'(\\theta) = \\csc\\theta - \\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta = \\frac{\\sin\\theta - \\theta\\cos\\theta + 1}{\\sin^2\\theta}$\n• (g) $\\frac{e^x}{\\sqrt{1-(e^x)^2}} = \\frac{e^x}{\\sqrt{1-e^{2x}}}$\n• (h) $\\ln(x^2 e^x) = 2\\ln x + x \\implies y\' = \\frac{2}{x} + 1$\n• (i) $\\ln y = \\cos x\\ln x \\implies y\' = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$\n• (j) $(\\ln 2)\\cdot 2^{-t^2}\\cdot (-2t) = (-2t\\ln 2)2^{-t^2}$',
      },
    ],
    finalAnswer:
      '(a) $\\frac{\\cos\\sqrt{x}}{2\\sqrt{x}}$; (b) $\\frac{2x-7}{2\\sqrt{x^2-7x}}$; (c) $\\frac{39(y-6)^2}{(y+7)^4}$; (d) $6x^2\\tan(x^3)\\sec^2(x^3)$; (e) $\\frac{1}{1+\\cos x}$; (f) $\\frac{1+\\sin\\theta-\\theta\\cos\\theta}{\\sin^2\\theta}$; (g) $\\frac{e^x}{\\sqrt{1-e^{2x}}}$; (h) $\\frac{2}{x}+1$; (i) $x^{\\cos x}(\\frac{\\cos x}{x}-\\sin x\\ln x)$; (j) $(-2t\\ln 2)2^{-t^2}$.',
  },
  {
    number: 15,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Chain Rule from a Table',
    prompt:
      'Use the table below to compute $h\'(1)$ for $h(x) = f(g(x))$ and $H\'(1)$ for $H(x) = g(f(x))$.',
    table: {
      headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
      rows: [
        ['1', '3', '2', '4', '6'],
        ['2', '1', '8', '5', '7'],
        ['3', '7', '2', '7', '9'],
      ],
    },
    hint: '$h\'(1) = f\'(g(1))\\cdot g\'(1)$ and $H\'(1) = g\'(f(1))\\cdot f\'(1)$.',
    steps: [
      {
        label: 'Evaluate Both Compositions',
        content:
          '• $h\'(1) = f\'(g(1))\\cdot g\'(1) = f\'(2)\\cdot 6 = 5 \\cdot 6 = 30$\n• $H\'(1) = g\'(f(1))\\cdot f\'(1) = g\'(3)\\cdot 4 = 9 \\cdot 4 = 36$',
      },
    ],
    finalAnswer: "$h'(1) = 30$, $H'(1) = 36$.",
  },
  {
    number: 16,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Implicit Differentiation',
    prompt:
      'Find $\\frac{dy}{dx}$ for each relation:\n(a) $x^3 + x^2 y + 4y^2 = 6$\n(b) $\\frac{y}{x - y} = x^2 + 1$\n(c) $4\\cos x\\sin y = 1$',
    hint: 'Differentiate term-by-term w.r.t. $x$ and attach $\\frac{dy}{dx}$ whenever differentiating $y$.',
    steps: [
      {
        label: 'Part (a)',
        content:
          '$3x^2 + 2xy + x^2 y\' + 8y y\' = 0 \\implies y\'(x^2 + 8y) = -3x^2 - 2xy \\implies y\' = \\frac{-3x^2 - 2xy}{x^2 + 8y}$.',
      },
      {
        label: 'Part (b)',
        content:
          'Quotient Rule on the left: $\\frac{y\'(x-y) - y(1-y\')}{(x-y)^2} = 2x \\implies x y\' - y = 2x(x-y)^2 \\implies y\' = \\frac{2x(x-y)^2 + y}{x}$.',
      },
      {
        label: 'Part (c)',
        content:
          '$-4\\sin x\\sin y + 4\\cos x\\cos y\\cdot y\' = 0 \\implies y\' = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\tan x\\tan y$.',
      },
    ],
    finalAnswer: '(a) $\\frac{-3x^2-2xy}{x^2+8y}$; (b) $\\frac{2x(x-y)^2+y}{x}$; (c) $\\tan x\\tan y$.',
  },
  {
    number: 17,
    part: 2,
    partTitle: 'Part 2: Derivatives & Differentiation Rules',
    moduleId: 'module-2',
    title: 'Higher-Order Derivatives',
    prompt:
      'Find both the first and second derivatives:\n(a) $y = \\frac{x^2}{x + 1}$\n(b) $y = \\theta\\sin\\theta$',
    hint: 'In (a), simplify $y\'$ before applying Quotient Rule again (or rewrite $y = x - 1 + \\frac{1}{x+1}$ for an instant shortcut!).',
    steps: [
      {
        label: 'Part (a)',
        content:
          'Using long division: $y = x - 1 + (x+1)^{-1}$.\n$y\' = 1 - (x+1)^{-2} = \\frac{(x+1)^2 - 1}{(x+1)^2} = \\frac{x^2 + 2x}{(x+1)^2}$.\n$y\'\' = 2(x+1)^{-3} = \\frac{2}{(x+1)^3}$.',
      },
      {
        label: 'Part (b)',
        content:
          '$y\' = \\theta\\cos\\theta + \\sin\\theta$.\n$y\'\' = (\\cos\\theta - \\theta\\sin\\theta) + \\cos\\theta = -\\theta\\sin\\theta + 2\\cos\\theta$.',
      },
    ],
    finalAnswer:
      '(a) $y\' = \\frac{x^2+2x}{(x+1)^2}$, $y\'\' = \\frac{2}{(x+1)^3}$; (b) $y\' = \\theta\\cos\\theta + \\sin\\theta$, $y\'\' = -\\theta\\sin\\theta + 2\\cos\\theta$.',
  },

  // =========================================================================
  // PART 3: APPLICATIONS OF DIFFERENTIATION (#18–#26)
  // =========================================================================
  {
    number: 18,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-3',
    title: 'Rectilinear Motion',
    prompt:
      'A particle moves along a line according to $s(t) = t^3 - 12t^2 + 36t$ for $t \\ge 0$ ($t$ in seconds, $s$ in meters).\n(a) Find $v(t)$, $a(t)$, and $a(3)$.\n(b) Determine the intervals on which the particle is speeding up and slowing down.',
    hint: 'Factor $v(t) = 3(t-2)(t-6)$ and $a(t) = 6(t-4)$ to compare signs on $(0,2), (2,4), (4,6), (6,\\infty)$.',
    steps: [
      {
        label: 'Derivatives (a)',
        content:
          '$v(t) = 3t^2 - 24t + 36 = 3(t-2)(t-6)$, $a(t) = 6t - 24$, and $a(3) = -6\\text{ m/s}^2$.',
      },
      {
        label: 'Sign Comparison (b)',
        content:
          '• $(0,2)$: $v>0, a<0$ (slowing down)\n• $(2,4)$: $v<0, a<0$ (speeding up)\n• $(4,6)$: $v<0, a>0$ (slowing down)\n• $(6,\\infty)$: $v>0, a>0$ (speeding up)',
      },
    ],
    finalAnswer:
      '(a) $a(t)=6t-24$, $a(3)=-6\\text{ m/s}^2$; (b) Speeding up: $(2,4)\\cup(6,\\infty)$; Slowing down: $(0,2)\\cup(4,6)$.',
  },
  {
    number: 19,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-3',
    title: 'Related Rates — Melting Sphere',
    prompt:
      'A spherical snowball melts so that its surface area $S = \\pi D^2$ decreases at $1\\text{ cm}^2/\\text{min}$. Find the rate at which the diameter $D$ decreases when $D = 10\\text{ cm}$.',
    hint: 'Differentiate $S = \\pi D^2$ w.r.t. $t$ and remember "decreases" means $\\frac{dS}{dt} = -1$.',
    steps: [
      {
        label: 'Differentiate & Solve',
        content:
          '$$\\frac{dS}{dt} = 2\\pi D\\frac{dD}{dt} \\implies -1 = 2\\pi(10)\\frac{dD}{dt} \\implies \\frac{dD}{dt} = \\frac{-1}{20\\pi}\\text{ cm/min}$$',
      },
    ],
    finalAnswer: '$\\frac{dD}{dt} = \\frac{-1}{20\\pi}\\text{ cm/min}$ (decreasing at $\\frac{1}{20\\pi}\\text{ cm/min}$).',
  },
  {
    number: 20,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-3',
    title: 'Related Rates — Shadow Length',
    prompt:
      'A light sits atop a $15\\text{-ft}$ pole. A $6\\text{-ft}$ person walks away from the pole at $5\\text{ ft/s}$. How fast is the length of the person’s shadow changing when they are $40\\text{ ft}$ from the pole?',
    hint: 'Set up similar right triangles: $\\frac{s}{6} = \\frac{x + s}{15}$.',
    steps: [
      {
        label: 'Similar Triangles & Differentiate',
        content:
          '$$\\frac{s}{6} = \\frac{x+s}{15} \\implies 15s = 6x + 6s \\implies 9s = 6x \\implies s = \\frac{2}{3}x$$ Differentiating w.r.t. $t$: $\\frac{ds}{dt} = \\frac{2}{3}\\frac{dx}{dt} = \\frac{2}{3}(5) = \\frac{10}{3}\\text{ ft/s}$. (Independent of the $40\\text{ ft}$ distance!)',
      },
    ],
    finalAnswer: '$\\frac{10}{3}\\text{ ft/s} \\approx 3.333\\text{ ft/s}$.',
  },
  {
    number: 21,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-3',
    title: 'Related Rates — Two Moving Ships',
    prompt:
      'At noon, Ship A is $150\\text{ km}$ due west of Ship B. Ship A travels east at $35\\text{ km/h}$ while Ship B travels north at $25\\text{ km/h}$. How fast is the straight-line distance between them changing at 4:00 PM?',
    hint: 'At $t=4$ hours, Ship A has moved $140\\text{ km}$ east, leaving $x = 10\\text{ km}$ west of the origin with $\\frac{dx}{dt} = -35$.',
    steps: [
      {
        label: 'Pythagorean Relation & Derivative',
        content:
          '$D^2 = x^2 + y^2 \\implies \\frac{dD}{dt} = \\frac{x\\frac{dx}{dt} + y\\frac{dy}{dt}}{D}$.',
      },
      {
        label: 'Plug in 4:00 PM Snapshot (t = 4)',
        content:
          '$x = 150 - 35(4) = 10$, $y = 25(4) = 100$, $D = \\sqrt{10^2 + 100^2} = \\sqrt{10100}$.\n$$\\frac{dD}{dt} = \\frac{10(-35) + 100(25)}{\\sqrt{10100}} = \\frac{2150}{\\sqrt{10100}} \\approx 21.393\\text{ km/h}$$',
      },
    ],
    finalAnswer: '$\\approx 21.39\\text{ km/h}$.',
  },
  {
    number: 22,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-4',
    title: 'Absolute Extrema on a Closed Interval',
    prompt: 'Find the absolute maximum and absolute minimum values of $f(x) = x^3 - 3x + 1$ on $[0, 3]$.',
    hint: 'Solve $f\'(x) = 3x^2 - 3 = 0$, keep critical numbers in $[0, 3]$, and compare $f(0), f(1), f(3)$.',
    steps: [
      {
        label: 'Candidates Test',
        content:
          '$f\'(x) = 3(x-1)(x+1) = 0 \\implies x = 1 \\in [0, 3]$ (discard $x = -1$).\n$f(0) = 1$, $f(1) = -1$, $f(3) = 27 - 9 + 1 = 19$.',
      },
    ],
    finalAnswer: 'Abs max $= 19$ (at $x = 3$); Abs min $= -1$ (at $x = 1$).',
  },
  {
    number: 23,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-4',
    title: 'Mean Value Theorem',
    prompt:
      'Verify that $f(x) = x^3 + x - 1$ satisfies the hypotheses of the Mean Value Theorem on $[0, 2]$, then find all values $c \\in (0, 2)$ that satisfy its conclusion.',
    hint: 'Compute $\\frac{f(2)-f(0)}{2-0} = 5$ and solve $f\'(c) = 3c^2 + 1 = 5$.',
    steps: [
      {
        label: 'Hypotheses & Calculation',
        content:
          '$f$ is a polynomial $\\implies$ continuous on $[0,2]$ and differentiable on $(0,2)$.\nAverage rate: $\\frac{f(2)-f(0)}{2-0} = \\frac{9 - (-1)}{2} = 5$.\n$3c^2 + 1 = 5 \\implies c^2 = \\frac{4}{3} \\implies c = \\frac{2\\sqrt{3}}{3} \\in (0, 2)$.',
      },
    ],
    finalAnswer: '$c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$.',
  },
  {
    number: 24,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-1',
    title: "Limits at Infinity & L'Hôpital's Rule",
    prompt:
      'Evaluate each limit:\n(a) $\\lim_{x\\to\\infty}\\frac{x^4 - x^2 + 1}{x^5 + x^3 - x}$\n(b) $\\lim_{x\\to -\\infty}\\frac{\\sqrt{x^2 + 4x}}{4x + 1}$\n(c) $\\lim_{x\\to\\pi}\\frac{\\sin x}{x^2 - \\pi^2}$\n(d) $\\lim_{x\\to\\infty} e^{-x}\\sin x$',
    hint: 'Compare degrees in (a); watch $\\sqrt{x^2}=-x$ for $x<0$ in (b); use L’Hôpital in (c); use Squeeze Theorem in (d).',
    steps: [
      {
        label: 'Evaluate All Four Parts',
        content:
          '• (a) Denominator degree ($5$) $>$ numerator degree ($4$) $\\implies 0$.\n• (b) For $x<0$, $\\frac{-x\\sqrt{1+4/x}}{x(4+1/x)} \\to -\\frac{1}{4}$.\n• (c) Form $0/0$: by L’Hôpital, $\\lim_{x\\to\\pi}\\frac{\\cos x}{2x} = -\\frac{1}{2\\pi}$.\n• (d) $-e^{-x} \\le e^{-x}\\sin x \\le e^{-x}$ and $\\lim_{x\\to\\infty} \\pm e^{-x} = 0 \\implies 0$ by Squeeze Theorem.',
      },
    ],
    finalAnswer: '(a) $0$; (b) $-\\frac{1}{4}$; (c) $-\\frac{1}{2\\pi}$; (d) $0$.',
  },
  {
    number: 25,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-5',
    title: 'Optimization — Open-Top Box',
    prompt:
      'An open-top box with a square base must hold a volume of $32{,}000\\text{ cm}^3$. Find the dimensions that minimize the total surface area of material used.',
    hint: 'Minimize $S(x) = x^2 + 4xh$ subject to $x^2 h = 32{,}000$.',
    steps: [
      {
        label: 'Objective, Derivative & Verification',
        content:
          '$h = \\frac{32{,}000}{x^2} \\implies S(x) = x^2 + \\frac{128{,}000}{x}$.\n$S\'(x) = 2x - \\frac{128{,}000}{x^2} = 0 \\implies x^3 = 64{,}000 \\implies x = 40\\text{ cm}$, $h = \\frac{32{,}000}{1600} = 20\\text{ cm}$.\nSince $S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ for all $x>0$, this is the absolute minimum.',
      },
    ],
    finalAnswer: '$40\\text{ cm} \\times 40\\text{ cm} \\times 20\\text{ cm}$.',
  },
  {
    number: 26,
    part: 3,
    partTitle: 'Part 3: Applications of Differentiation',
    moduleId: 'module-5',
    title: 'Optimization — Printed Poster',
    prompt:
      'A rectangular poster has a total area of $180\\text{ in}^2$, with $1\\text{-in}$ margins on the bottom and both sides and a $2\\text{-in}$ margin at the top. Find the overall poster dimensions that maximize the printed area.',
    hint: 'Maximize $A(w) = (w-2)(h-3)$ where $h = 180/w$.',
    steps: [
      {
        label: 'Objective, Derivative & Verification',
        content:
          '$A(w) = (w-2)(\\frac{180}{w}-3) = 186 - 3w - \\frac{360}{w}$.\n$A\'(w) = -3 + \\frac{360}{w^2} = 0 \\implies w^2 = 120 \\implies w = 2\\sqrt{30} \\approx 10.95\\text{ in}$.\n$h = \\frac{180}{2\\sqrt{30}} = 3\\sqrt{30} \\approx 16.43\\text{ in}$. Since $A\'\'(w) = -\\frac{720}{w^3} < 0$, this maximizes printed area.',
      },
    ],
    finalAnswer: '$2\\sqrt{30}\\text{ in} \\times 3\\sqrt{30}\\text{ in} \\approx 10.95\\text{ in} \\times 16.43\\text{ in}$.',
  },

  // =========================================================================
  // PART 4: INTEGRATION & RIEMANN SUMS (#27–#29)
  // =========================================================================
  {
    number: 27,
    part: 4,
    partTitle: 'Part 4: Integration & Riemann Sums',
    moduleId: 'module-6',
    title: 'Properties of Definite Integrals',
    prompt:
      'Suppose $\\int_0^1 f(t)\\,dt = 2$, $\\int_0^4 f(t)\\,dt = -6$, and $\\int_3^4 f(t)\\,dt = 1$. Find $\\int_1^3 f(t)\\,dt$.',
    hint: 'Use additivity: $\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f$.',
    steps: [
      {
        label: 'Solve for Missing Interval',
        content: '$-6 = 2 + \\int_1^3 f(t)\\,dt + 1 \\implies \\int_1^3 f(t)\\,dt = -9$.',
      },
    ],
    finalAnswer: '$-9$',
  },
  {
    number: 28,
    part: 4,
    partTitle: 'Part 4: Integration & Riemann Sums',
    moduleId: 'module-6',
    title: 'Geometric Definite Integrals',
    prompt:
      'Let $g(x)$ consist of a line segment from $(0,4)$ to $(2,0)$, a lower semicircle of radius $2$ centered at $(4,0)$ from $x=2$ to $x=6$, and a line segment from $(6,0)$ to $(7,1)$. Evaluate:\n(a) $\\int_0^2 g(x)\\,dx$   (b) $\\int_2^6 g(x)\\,dx$   (c) $\\int_0^7 g(x)\\,dx$',
    hint: 'Areas below the $x$-axis contribute negative signed area.',
    steps: [
      {
        label: 'Compute Signed Areas',
        content:
          '(a) Right triangle above axis: $\\frac{1}{2}(2)(4) = 4$.\n(b) Lower semicircle below axis ($r=2$): $-\\frac{1}{2}\\pi(2^2) = -2\\pi$.\n(c) Add triangle on $[6,7]$ of area $\\frac{1}{2}(1)(1) = 0.5$: $4 - 2\\pi + 0.5 = 4.5 - 2\\pi$.',
      },
    ],
    finalAnswer: '(a) $4$; (b) $-2\\pi$; (c) $4.5 - 2\\pi$.',
  },
  {
    number: 29,
    part: 4,
    partTitle: 'Part 4: Integration & Riemann Sums',
    moduleId: 'module-6',
    title: 'Riemann Sums from Velocity Data',
    prompt:
      'A runner accelerates steadily over $3$ seconds with speeds recorded every $0.5\\text{ s}$. Compute the lower (left-endpoint) and upper (right-endpoint) Riemann sum estimates for the total distance traveled on $[0, 3]$.',
    table: {
      headers: ['$t$ (s)', '0', '0.5', '1.0', '1.5', '2.0', '2.5', '3.0'],
      rows: [['$v$ (ft/s)', '0', '6.2', '10.8', '14.9', '18.1', '19.4', '20.2']],
    },
    hint: 'Uniform step $\\Delta t = 0.5\\text{ s}$. Multiply $\\Delta t$ by the first 6 speeds for Lower and the last 6 speeds for Upper.',
    steps: [
      {
        label: 'Left & Right Sums',
        content:
          '• Lower (Left): $0.5(0 + 6.2 + 10.8 + 14.9 + 18.1 + 19.4) = 0.5(69.4) = 34.7\\text{ ft}$\n• Upper (Right): $0.5(6.2 + 10.8 + 14.9 + 18.1 + 19.4 + 20.2) = 0.5(89.6) = 44.8\\text{ ft}$',
      },
    ],
    finalAnswer: 'Lower (Left): $34.7\\text{ ft}$; Upper (Right): $44.8\\text{ ft}$.',
  },
];
