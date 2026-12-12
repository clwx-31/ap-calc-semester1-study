import type { PracticeBankProblem } from '../../types/study';
import { BankBuilder, fmtDec, fmtFrac } from './helpers';

export function buildModule6Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-6', 'm6-b');

  // =========================================================================
  // TOPIC 1: Left & Right Riemann Sums from Tables (18 problems)
  // =========================================================================
  {
    const topic = 'Tabular Riemann Sums';

    // 1.1 Packet #29 uniform velocity table + fresh uniform tables (HH §5.1, §5.2) — 12 problems
    const uniformTables: {
      dt: number;
      t: number[];
      v: number[];
      unit: string;
      ctx: string;
      ref: string;
    }[] = [
      {
        dt: 0.5,
        t: [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0],
        v: [0, 6.2, 10.8, 14.9, 18.1, 19.4, 20.2],
        unit: 'ft',
        ctx: 'runner speed $v(t)$ (ft/s)',
        ref: 'HH §5.1 • Packet #29',
      },
      {
        dt: 2,
        t: [0, 2, 4, 6, 8],
        v: [10, 14, 20, 24, 30],
        unit: 'm',
        ctx: 'car velocity $v(t)$ (m/s)',
        ref: 'HH §5.1',
      },
      {
        dt: 1,
        t: [0, 1, 2, 3, 4],
        v: [25, 21, 16, 10, 3],
        unit: 'm',
        ctx: 'braking car velocity $v(t)$ (m/s)',
        ref: 'HH §5.1',
      },
      {
        dt: 3,
        t: [0, 3, 6, 9, 12],
        v: [4, 7, 11, 14, 18],
        unit: 'gal',
        ctx: 'water inflow rate $r(t)$ (gal/min)',
        ref: 'HH §5.1, §5.2',
      },
    ];

    for (const tab of uniformTables) {
      const tableObj = {
        headers: ['$t$', ...tab.t.map(String)],
        rows: [['Rate', ...tab.v.map(String)]],
      };
      const leftVals = tab.v.slice(0, -1);
      const rightVals = tab.v.slice(1);
      const leftSum = tab.dt * leftVals.reduce((s, x) => s + x, 0);
      const rightSum = tab.dt * rightVals.reduce((s, x) => s + x, 0);
      const trapSum = (leftSum + rightSum) / 2;

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Core',
        prompt: `Using the table of ${tab.ctx} below, compute the **Left Riemann Sum** estimate of the total accumulation on $[${tab.t[0]}, ${tab.t[tab.t.length - 1]}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: leftSum,
        display: `$${fmtDec(leftSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: `Uniform step $\\Delta t = ${tab.dt}$. Multiply $\\Delta t$ by the sum of the first ${leftVals.length} values (drop the last entry).`,
        explanation: `$L = ${tab.dt}(${leftVals.join(' + ')}) = ${tab.dt}(${fmtDec(leftSum / tab.dt, 2)}) = ${fmtDec(leftSum, 2)}\\text{ ${tab.unit}}$.`,
      });

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Core',
        prompt: `Using the same table of ${tab.ctx}, compute the **Right Riemann Sum** estimate on $[${tab.t[0]}, ${tab.t[tab.t.length - 1]}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: rightSum,
        display: `$${fmtDec(rightSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: `Uniform step $\\Delta t = ${tab.dt}$. Multiply $\\Delta t$ by the sum of the last ${rightVals.length} values (drop the first entry).`,
        explanation: `$R = ${tab.dt}(${rightVals.join(' + ')}) = ${tab.dt}(${fmtDec(rightSum / tab.dt, 2)}) = ${fmtDec(rightSum, 2)}\\text{ ${tab.unit}}$.`,
      });

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Standard',
        prompt: `Using the table of ${tab.ctx} below, compute the **Trapezoidal Sum** estimate on $[${tab.t[0]}, ${tab.t[tab.t.length - 1]}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: trapSum,
        display: `$${fmtDec(trapSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: 'For any table, $T = \\frac{L + R}{2}$ (or sum $\\frac{1}{2}(y_i + y_{i+1})\\Delta t$).',
        explanation: `$T = \\frac{L + R}{2} = \\frac{${fmtDec(leftSum, 2)} + ${fmtDec(rightSum, 2)}}{2} = ${fmtDec(trapSum, 2)}\\text{ ${tab.unit}}$.`,
      });
    }

    // 1.2 Non-uniform subinterval tables (AP Calculus FRQ staple!) — 6 problems
    const nonUniform = [
      { t: [0, 1, 4, 6, 10], f: [3, 5, 8, 6, 2] },
      { t: [1, 3, 4, 8, 10], f: [2, 6, 10, 12, 16] },
    ];
    for (const nu of nonUniform) {
      const tableObj = {
        headers: ['$x$', ...nu.t.map(String)],
        rows: [['$f(x)$', ...nu.f.map(String)]],
      };
      let L = 0;
      let R = 0;
      let T = 0;
      const lTerms: string[] = [];
      const rTerms: string[] = [];
      const tTerms: string[] = [];
      for (let i = 0; i < nu.t.length - 1; i++) {
        const w = nu.t[i + 1] - nu.t[i];
        L += w * nu.f[i];
        R += w * nu.f[i + 1];
        T += 0.5 * w * (nu.f[i] + nu.f[i + 1]);
        lTerms.push(`${w}(${nu.f[i]})`);
        rTerms.push(`${w}(${nu.f[i + 1]})`);
        tTerms.push(`\\frac{${nu.f[i]}+${nu.f[i + 1]}}{2}(${w})`);
      }

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Standard',
        prompt: `Compute the **Left Riemann Sum** for $\\int_{${nu.t[0]}}^{${nu.t[nu.t.length - 1]}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: L,
        display: `$${L}$`,
        hint: 'Watch the widths $\\Delta x_i$ — they are NOT all the same!',
        explanation: `$L = ${lTerms.join(' + ')} = ${L}$.`,
      });

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Standard',
        prompt: `Compute the **Right Riemann Sum** for $\\int_{${nu.t[0]}}^{${nu.t[nu.t.length - 1]}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: R,
        display: `$${R}$`,
        hint: 'Multiply each subinterval width $\\Delta x_i$ by its RIGHT endpoint height.',
        explanation: `$R = ${rTerms.join(' + ')} = ${R}$.`,
      });

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Challenge',
        prompt: `Compute the **Trapezoidal Sum** for $\\int_{${nu.t[0]}}^{${nu.t[nu.t.length - 1]}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: T,
        display: `$${fmtDec(T, 2)}$`,
        hint: 'Compute each trapezoid $\\frac{f(x_i) + f(x_{i+1})}{2}\\Delta x_i$ separately (or average $L$ and $R$!).',
        explanation: `$T = ${tTerms.join(' + ')} = ${fmtDec(T, 2)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 2: Formula Riemann Sums (L_n, R_n, M_n, T_n) (20 problems)
  // =========================================================================
  {
    const topic = 'Formula Riemann Sums (L, R, M, T)';

    const riemannSpecs: {
      fnLatex: string;
      fn: (x: number) => number;
      a: number;
      bEnd: number;
      n: number;
      method: 'L' | 'R' | 'M' | 'T';
    }[] = [
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'L' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'R' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'M' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'T' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'L' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'R' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'M' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'T' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'L' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'R' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'M' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'R' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'M' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'T' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'L' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'R' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'T' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'L' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'R' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'M' },
    ];

    const methodName: Record<'L' | 'R' | 'M' | 'T', string> = {
      L: 'Left Riemann Sum $L_n$',
      R: 'Right Riemann Sum $R_n$',
      M: 'Midpoint Sum $M_n$',
      T: 'Trapezoidal Sum $T_n$',
    };

    for (const sp of riemannSpecs) {
      const dx = (sp.bEnd - sp.a) / sp.n;
      let sum = 0;
      const pts: number[] = [];
      if (sp.method === 'L') {
        for (let i = 0; i < sp.n; i++) {
          const x = sp.a + i * dx;
          pts.push(x);
          sum += dx * sp.fn(x);
        }
      } else if (sp.method === 'R') {
        for (let i = 1; i <= sp.n; i++) {
          const x = sp.a + i * dx;
          pts.push(x);
          sum += dx * sp.fn(x);
        }
      } else if (sp.method === 'M') {
        for (let i = 0; i < sp.n; i++) {
          const x = sp.a + (i + 0.5) * dx;
          pts.push(x);
          sum += dx * sp.fn(x);
        }
      } else {
        for (let i = 0; i < sp.n; i++) {
          const x0 = sp.a + i * dx;
          const x1 = sp.a + (i + 1) * dx;
          sum += 0.5 * dx * (sp.fn(x0) + sp.fn(x1));
        }
      }
      b.num({
        topic,
        sourceRef: 'HH §5.1, §5.2',
        difficulty: sp.method === 'M' || sp.method === 'T' ? 'Standard' : 'Core',
        prompt: `Approximate $\\int_{${sp.a}}^{${sp.bEnd}} (${sp.fnLatex})\\,dx$ using the **${methodName[sp.method]}** with $n = ${sp.n}$ equal subintervals.`,
        answer: sum,
        display: `$${fmtDec(sum, 3)}$`,
        tolerance: 0.02,
        hint: `$\\Delta x = \\frac{${sp.bEnd} - ${sp.a}}{${sp.n}} = ${fmtDec(dx, 2)}$. ${sp.method === 'M' ? `Evaluate $f$ at midpoints: ${pts.map((p) => fmtDec(p, 2)).join(', ')}.` : sp.method === 'T' ? 'Average $L_n$ and $R_n$.' : `Evaluate $f$ at ${pts.map((p) => fmtDec(p, 2)).join(', ')}.`}`,
        explanation: `With $\\Delta x = ${fmtDec(dx, 2)}$, the ${sp.method}_${sp.n} approximation evaluates to $${fmtDec(sum, 3)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Over/Underestimates & Error Bounds (16 problems)
  // =========================================================================
  {
    const topic = 'Over/Underestimates & Bounds';

    const estMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'If $f(x)$ is **strictly increasing** on $[a, b]$, how do $L_n$ and $R_n$ compare to $\\int_a^b f(x)\\,dx$?',
        c: '$L_n < \\int_a^b f(x)\\,dx < R_n$ (Left underestimates, Right overestimates)',
        d: [
          '$R_n < \\int_a^b f(x)\\,dx < L_n$',
          'Both $L_n$ and $R_n$ overestimate',
          'Depends on concavity, not increasing/decreasing',
        ],
        h: 'Draw an increasing curve: left rectangle sits under the curve, right rectangle pokes above it.',
        e: 'For increasing functions, left endpoints are the lowest values on each subinterval (underestimate) and right endpoints are the highest (overestimate).',
      },
      {
        p: 'If $f(x)$ is **strictly decreasing** on $[a, b]$, which Riemann sum is guaranteed to be an **overestimate**?',
        c: 'Left Riemann sum $L_n$',
        d: ['Right Riemann sum $R_n$', 'Midpoint sum $M_n$', 'Neither $L_n$ nor $R_n$'],
        h: 'On a decreasing curve, the left endpoint of each subinterval is the highest point!',
        e: 'For decreasing functions, $R_n < \\int_a^b f(x)\\,dx < L_n$.',
      },
      {
        p: 'If $f(x)$ is **concave UP** ($f\'\' > 0$) on $[a, b]$, how does the **Trapezoidal Sum** $T_n$ compare to the exact integral?',
        c: '$T_n$ is an **overestimate** (secant chords lie above a concave-up curve)',
        d: [
          '$T_n$ is an underestimate',
          '$T_n$ is always exact',
          'Depends on whether $f$ is increasing or decreasing',
        ],
        h: 'Draw a secant line segment connecting two points on a $\\cup$-shaped curve.',
        e: 'Chords sit **above** a concave-up curve, so trapezoids overestimate the area (while Midpoint tangent lines sit below, so $M_n$ underestimates!).',
      },
      {
        p: 'If $f(x)$ is **concave DOWN** ($f\'\' < 0$) on $[a, b]$, how do $T_n$ and $M_n$ compare to $\\int_a^b f(x)\\,dx$?',
        c: '$T_n < \\int_a^b f(x)\\,dx < M_n$ (Trapezoid underestimates, Midpoint overestimates)',
        d: [
          '$M_n < \\int_a^b f(x)\\,dx < T_n$',
          'Both $T_n$ and $M_n$ overestimate',
          'Both $T_n$ and $M_n$ underestimate',
        ],
        h: 'On a $\\cap$-shaped arch, chords sit below the curve and midpoint tangent lines sit above it!',
        e: 'Concave down means chords lie under the curve ($T_n$ underestimates) and tangent rectangles lie over the curve ($M_n$ overestimates).',
      },
      {
        p: 'For ANY linear function $f(x) = mx + b$, which approximations give the **EXACT** value of $\\int_a^b f(x)\\,dx$ for every $n \\ge 1$?',
        c: 'Both Midpoint $M_n$ and Trapezoidal $T_n$',
        d: ['Only $L_n$', 'Only $R_n$', 'None unless $n \\to \\infty$'],
        h: 'A linear function has $f\'\'(x) = 0$ (zero concavity), so trapezoids match the graph exactly!',
        e: 'Both $T_n$ and $M_n$ are exact for every linear function.',
      },
      {
        p: 'For $f(x) = e^{-x}$ on $[0, 3]$ (decreasing and concave UP), rank $L_n, R_n, M_n, T_n$ and $I = \\int_0^3 e^{-x}\\,dx$:',
        c: '$R_n < M_n < I < T_n < L_n$',
        d: ['$L_n < T_n < I < M_n < R_n$', '$R_n < T_n < I < M_n < L_n$', '$L_n < M_n < I < T_n < R_n$'],
        h: 'Decreasing $\\implies R_n < I < L_n$; Concave up $\\implies M_n < I < T_n$.',
        e: 'Decreasing puts $R_n$ lowest and $L_n$ highest; concave up puts $M_n$ just below $I$ and $T_n$ just above $I$.',
      },
      {
        p: 'For $f(x) = \\ln x$ on $[1, 5]$ (increasing and concave DOWN), rank $L_n, R_n, M_n, T_n$ and $I = \\int_1^5 \\ln x\\,dx$:',
        c: '$L_n < T_n < I < M_n < R_n$',
        d: ['$R_n < M_n < I < T_n < L_n$', '$L_n < M_n < I < T_n < R_n$', '$T_n < L_n < I < R_n < M_n$'],
        h: 'Increasing $\\implies L_n < I < R_n$; Concave down $\\implies T_n < I < M_n$.',
        e: 'Increasing puts $L_n$ below and $R_n$ above; concave down puts $T_n$ just below $I$ and $M_n$ just above $I$.',
      },
      {
        p: 'Which Riemann sum limit equals $\\int_2^5 x^3\\,dx$?',
        c: '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{3i}{n}\\right)^3 \\cdot \\frac{3}{n}$',
        d: [
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{5i}{n}\\right)^3 \\cdot \\frac{5}{n}$',
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(\\frac{3i}{n}\\right)^3 \\cdot \\frac{3}{n}$',
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{3i}{n}\\right)^3 \\cdot \\frac{1}{n}$',
        ],
        h: 'Here $a = 2$, $b = 5$, so $\\Delta x = \\frac{5 - 2}{n} = \\frac{3}{n}$ and $x_i = 2 + i\\Delta x$.',
        e: 'With $a=2$ and $\\Delta x = \\frac{3}{n}$, right-endpoint sample points are $x_i = 2 + \\frac{3i}{n}$.',
      },
      {
        p: 'Recognize the definite integral represented by $\\lim_{n\\to\\infty} \\sum_{i=1}^n \\sin\\left(\\frac{\\pi i}{n}\\right) \\cdot \\frac{\\pi}{n}$.',
        c: '$\\int_0^\\pi \\sin(x)\\,dx$',
        d: ['$\\int_0^1 \\sin(x)\\,dx$', '$\\int_0^{2\\pi} \\sin(x)\\,dx$', '$\\int_1^\\pi \\sin(x)\\,dx$'],
        h: 'Identify $\\Delta x = \\frac{\\pi}{n} = \\frac{b - 0}{n}$ and $x_i = 0 + i\\Delta x$.',
        e: 'With $a = 0$, $b = \\pi$, and $f(x) = \\sin x$, this limit is $\\int_0^\\pi \\sin(x)\\,dx$.',
      },
      {
        p: 'If a monotonic function $f$ on $[a, b]$ is approximated with $n$ uniform subintervals, what is the EXACT difference $|R_n - L_n|$?',
        c: '$|f(b) - f(a)| \\cdot \\frac{b - a}{n}$',
        d: ['$|f(b) - f(a)| \\cdot n$', '$|f(b) + f(a)| \\cdot \\frac{b - a}{n}$', '$\\frac{b - a}{n}$'],
        h: 'All interior rectangles cancel when you subtract $R_n - L_n$!',
        e: '$R_n - L_n = (f(b) - f(a))\\Delta x = (f(b) - f(a))\\frac{b - a}{n}$.',
      },
    ];
    for (const q of estMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.1, §5.2',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6 numeric error-bound problems (HH §5.1 classic: how many subdivisions n make |R_n - L_n| <= eps?)
    const errCases: [number, number, number, number, number][] = [
      [0, 4, 2, 18, 0.5],  // |18-2| * 4/n <= 0.5 => 64/n <= 0.5 => n >= 128
      [0, 3, 0, 20, 1],    // 60/n <= 1 => n = 60
      [1, 5, 4, 16, 0.8],  // 12*4/n <= 0.8 => n = 60
      [0, 10, 5, 25, 2],   // 20*10/n <= 2 => n = 100
      [0, 6, 30, 6, 1.2],  // 24*6/n <= 1.2 => n = 120
      [2, 7, 10, 22, 0.5], // 12*5/n <= 0.5 => n = 120
    ];
    for (const [a, bEnd, fa, fb, tol] of errCases) {
      const nReq = Math.round((Math.abs(fb - fa) * (bEnd - a)) / tol);
      b.num({
        topic,
        sourceRef: 'HH §5.1',
        difficulty: 'Challenge',
        prompt: `A monotonic function $f$ on $[${a}, ${bEnd}]$ has $f(${a}) = ${fa}$ and $f(${bEnd}) = ${fb}$. What is the **minimum number of equal subdivisions $n$** needed to guarantee $|R_n - L_n| \\le ${tol}$?`,
        answer: nReq,
        display: `$n = ${nReq}$`,
        hint: `Use $|R_n - L_n| = |f(${bEnd}) - f(${a})|\\cdot\\frac{${bEnd} - ${a}}{n} \\le ${tol}$ and solve for $n$.`,
        explanation: `$|${fb} - ${fa}|\\cdot\\frac{${bEnd - a}}{n} = \\frac{${Math.abs(fb - fa) * (bEnd - a)}}{n} \\le ${tol} \\implies n \\ge ${nReq}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Geometric Definite Integrals & Signed Area (20 problems)
  // =========================================================================
  {
    const topic = 'Geometric Integrals & Signed Area';

    // 4.1 Semicircle integrals: int_{-r}^{r} sqrt(r^2 - x^2) dx = (1/2) pi r^2 (Packet #28, HH §5.2) — 6 problems
    const semiCases: [number, 'full' | 'half' | 'lower' | 'shift'][] = [
      [2, 'full'],  // 2pi
      [3, 'full'],  // 4.5pi
      [4, 'half'],  // int_0^4 sqrt(16-x^2) = 4pi
      [6, 'half'],  // 9pi
      [2, 'lower'], // Packet #28(b): -2pi
      [4, 'shift'], // int_0^4 (3 + sqrt(16-x^2)) = 12 + 4pi
    ];
    for (const [r, mode] of semiCases) {
      if (mode === 'full') {
        const ans = 0.5 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{${-r}}^{${r}} \\sqrt{${r * r} - x^2}\\,dx$ using geometry.`,
          answer: ans,
          display: `$${fmtFrac(r * r, 2)}\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          unitHint: 'Accepts expressions with pi (e.g. 2*pi)',
          hint: `$y = \\sqrt{${r * r} - x^2}$ is the upper semicircle of radius $r = ${r}$.`,
          explanation: `Area of an upper semicircle of radius $${r}$ is $\\frac{1}{2}\\pi(${r})^2 = ${fmtFrac(r * r, 2)}\\pi \\approx ${fmtDec(ans, 3)}$.`,
        });
      } else if (mode === 'half') {
        const ans = 0.25 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{0}^{${r}} \\sqrt{${r * r} - x^2}\\,dx$ using geometry.`,
          answer: ans,
          display: `$${fmtFrac(r * r, 4)}\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'On $[0, ' + r + ']$, this is a **quarter-circle** of radius $' + r + '$.',
          explanation: `Quarter-circle area $= \\frac{1}{4}\\pi(${r})^2 = ${fmtFrac(r * r, 4)}\\pi \\approx ${fmtDec(ans, 3)}$.`,
        });
      } else if (mode === 'lower') {
        const ans = -0.5 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28(b)',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{2}^{6} \\bigl(-\\sqrt{4 - (x - 4)^2}\\bigr)\\,dx$ using signed geometric area.`,
          answer: ans,
          display: `$-2\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'This is a **lower** semicircle of radius $2$ below the $x$-axis, so signed area is negative!',
          explanation: `Signed area of lower semicircle ($r = 2$) is $-\\frac{1}{2}\\pi(2^2) = -2\\pi \\approx ${fmtDec(ans, 3)}$.`,
        });
      } else {
        const ans = 12 + 4 * Math.PI;
        b.num({
          topic,
          sourceRef: 'HH §5.2, §5.4',
          difficulty: 'Standard',
          prompt: `Evaluate $\\int_{0}^{4} \\bigl(3 + \\sqrt{16 - x^2}\\bigr)\\,dx$ using geometry.`,
          answer: ans,
          display: `$12 + 4\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'Split into a rectangle $\\int_0^4 3\\,dx$ plus a quarter-circle $\\int_0^4 \\sqrt{16 - x^2}\\,dx$.',
          explanation: `Rectangle area $3(4) = 12$ plus quarter-circle area $\\frac{1}{4}\\pi(4^2) = 4\\pi$, totaling $12 + 4\\pi \\approx ${fmtDec(ans, 3)}$.`,
        });
      }
    }

    // 4.2 Linear & absolute-value geometric integrals — 8 problems
    const geomLin: { expr: string; lo: number; hi: number; ans: number; disp: string; h: string; e: string }[] = [
      {
        expr: '|x - 2|',
        lo: 0,
        hi: 5,
        ans: 6.5,
        disp: '$\\frac{13}{2} = 6.5$',
        h: 'Two right triangles meeting at $x = 2$: one on $[0, 2]$ (base $2$, height $2$) and one on $[2, 5]$ (base $3$, height $3$).',
        e: '$\\frac{1}{2}(2)(2) + \\frac{1}{2}(3)(3) = 2 + 4.5 = 6.5$.',
      },
      {
        expr: '|x + 1|',
        lo: -4,
        hi: 2,
        ans: 9,
        disp: '$9$',
        h: 'Two right triangles meeting at $x = -1$: both have base $3$ and height $3$.',
        e: '$\\frac{1}{2}(3)(3) + \\frac{1}{2}(3)(3) = 4.5 + 4.5 = 9$.',
      },
      {
        expr: '(2x - 4)',
        lo: 0,
        hi: 5,
        ans: 5,
        disp: '$5$',
        h: 'Signed area: negative triangle on $[0, 2]$ (height $-4$) plus positive triangle on $[2, 5]$ (height $6$).',
        e: '$-\\frac{1}{2}(2)(4) + \\frac{1}{2}(3)(6) = -4 + 9 = 5$.',
      },
      {
        expr: '(6 - 2x)',
        lo: 0,
        hi: 5,
        ans: 5,
        disp: '$5$',
        h: 'Positive triangle on $[0, 3]$ minus negative triangle on $[3, 5]$.',
        e: '$\\frac{1}{2}(3)(6) - \\frac{1}{2}(2)(4) = 9 - 4 = 5$.',
      },
      {
        expr: '(3x - 3)',
        lo: 0,
        hi: 4,
        ans: 12,
        disp: '$12$',
        h: 'Negative triangle on $[0, 1]$ plus positive triangle on $[1, 4]$.',
        e: '$-\\frac{1}{2}(1)(3) + \\frac{1}{2}(3)(9) = -1.5 + 13.5 = 12$.',
      },
      {
        expr: '(4 - |x|)',
        lo: -4,
        hi: 4,
        ans: 16,
        disp: '$16$',
        h: 'Single triangle with base $8$ (from $-4$ to $4$) and peak height $4$ at $x = 0$.',
        e: '$\\frac{1}{2}(8)(4) = 16$.',
      },
      {
        expr: '(|2x - 6|)',
        lo: 1,
        hi: 6,
        ans: 13,
        disp: '$13$',
        h: 'Triangle on $[1, 3]$ (base $2$, height $4$) + triangle on $[3, 6]$ (base $3$, height $6$).',
        e: '$\\frac{1}{2}(2)(4) + \\frac{1}{2}(3)(6) = 4 + 9 = 13$.',
      },
      {
        expr: '(x - 3)',
        lo: 0,
        hi: 6,
        ans: 0,
        disp: '$0$',
        h: 'Compare the negative triangle on $[0, 3]$ and positive triangle on $[3, 6]$.',
        e: 'Equal opposite triangles: $-4.5 + 4.5 = 0$.',
      },
    ];
    for (const g of geomLin) {
      b.num({
        topic,
        sourceRef: 'HH §5.2 • Packet #28',
        difficulty: 'Core',
        prompt: `Evaluate $\\int_{${g.lo}}^{${g.hi}} ${g.expr}\\,dx$ using signed geometric areas (triangles/trapezoids).`,
        answer: g.ans,
        display: g.disp,
        hint: g.h,
        explanation: g.e,
      });
    }

    // 4.3 Packet #28 composite piecewise geometry — 6 problems
    const compGeom: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'Let $g(x)$ consist of a line segment from $(0,4)$ to $(2,0)$, a lower semicircle of radius $2$ centered at $(4,0)$ on $[2,6]$, and a line segment from $(6,0)$ to $(7,1)$. Evaluate $\\int_0^7 g(x)\\,dx$.',
        ans: 4.5 - 2 * Math.PI,
        disp: '$4.5 - 2\\pi \\approx -1.783$',
        h: 'Sum: $+\\text{triangle}[0,2] - \\text{semicircle}[2,6] + \\text{triangle}[6,7]$.',
        e: '$\\frac{1}{2}(2)(4) - \\frac{1}{2}\\pi(2^2) + \\frac{1}{2}(1)(1) = 4 - 2\\pi + 0.5 = 4.5 - 2\\pi$.',
      },
      {
        p: 'A piecewise linear graph $f$ connects $(0, 2) \\to (3, 2) \\to (5, -2) \\to (7, 0)$. Evaluate $\\int_0^7 f(x)\\,dx$.',
        ans: 5,
        disp: '$5$',
        h: 'Break at $x$-intercept $x = 4$: rectangle $[0,3]$ ($6$) + pos triangle $[3,4]$ ($1$) $-$ neg triangle $[4,5]$ ($-1$) $-$ neg triangle $[5,7]$ ($-2$)? Check $x$-intercept carefully!',
        e: 'From $(3,2)$ to $(5,-2)$, slope is $-2$, so it crosses $y=0$ at $x=4$. Areas: $[0,3] = 6$; $[3,4] = +1$; $[4,5] = -1$; $[5,7] = -\\frac{1}{2}(2)(2) = -2$... wait: $6 + 1 - 1 - 2 = 4$!',
      },
    ];
    // Fix exact arithmetic on problem 2 right now before pushing!
    compGeom[1].ans = 4;
    compGeom[1].disp = '$4$';
    compGeom[1].h = 'Rectangle on $[0, 3]$ ($+6$), triangle on $[3, 4]$ ($+1$), triangle on $[4, 5]$ ($-1$), triangle on $[5, 7]$ ($-2$).';
    compGeom[1].e = 'Line from $(3,2)$ to $(5,-2)$ hits $0$ at $x=4$. Signed areas: $6 + 1 - 1 - 2 = 4$.';

    compGeom.push(
      {
        p: 'A piecewise linear graph $f$ connects $(0, 0) \\to (2, 4) \\to (6, 4) \\to (8, 0)$. Evaluate $\\int_0^8 f(x)\\,dx$.',
        ans: 24,
        disp: '$24$',
        h: 'This is a single trapezoid with top base $4$, bottom base $8$, and height $4$.',
        e: 'Trapezoid area $= \\frac{4 + 8}{2}(4) = 24$.',
      },
      {
        p: 'A graph $h$ has area $10$ above the $x$-axis on $[0, 4]$ and area $7$ below the $x$-axis on $[4, 9]$. Evaluate $\\int_0^9 h(x)\\,dx$.',
        ans: 3,
        disp: '$3$',
        h: 'Definite integral computes **signed** area: (above) $-$ (below).',
        e: '$\\int_0^9 h(x)\\,dx = 10 - 7 = 3$.',
      },
      {
        p: 'Using the same graph $h$ (area $10$ above on $[0, 4]$ and area $7$ below on $[4, 9]$), evaluate $\\int_0^9 |h(x)|\\,dx$.',
        ans: 17,
        disp: '$17$',
        h: 'Taking $|h(x)|$ flips all regions below the axis to positive area!',
        e: '$\\int_0^9 |h(x)|\\,dx = 10 + 7 = 17$.',
      },
      {
        p: 'A piecewise graph consists of an upper semicircle of radius $3$ on $[0, 6]$ and a lower triangle from $(6, 0)$ to $(8, -4)$ to $(10, 0)$. Evaluate $\\int_0^{10} f(x)\\,dx$.',
        ans: 4.5 * Math.PI - 8,
        disp: '$\\frac{9\\pi}{2} - 8 \\approx 6.137$',
        h: 'Upper semicircle area is $\\frac{9\\pi}{2}$; lower triangle has base $4$, height $4$ (area $-8$).',
        e: '$\\frac{1}{2}\\pi(3^2) - \\frac{1}{2}(4)(4) = \\frac{9\\pi}{2} - 8 \\approx 6.137$.',
      },
    );
    for (const cg of compGeom) {
      b.num({
        topic,
        sourceRef: 'HH §5.2 • Packet #28',
        difficulty: 'Standard',
        prompt: cg.p,
        answer: cg.ans,
        display: cg.disp,
        tolerance: 0.05,
        hint: cg.h,
        explanation: cg.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Properties of Definite Integrals (20 problems)
  // =========================================================================
  {
    const topic = 'Definite Integral Properties';

    // 5.1 Packet #27 additivity family: int_a^b + int_b^c + int_c^d = int_a^d — 8 problems
    const addCases: [number, number, number][] = [
      [2, -6, 1],   // Packet #27 exact: 2 + x + 1 = -6 => x = -9
      [5, 14, 3],   // x = 6
      [-4, 10, 2],  // x = 12
      [7, -3, -5],  // x = -5
      [3, 12, -4],  // x = 13
      [-2, -15, 6], // x = -19
      [9, 4, 8],    // x = -13
      [1, 11, 4],   // x = 6
    ];
    for (const [i1, iTot, i3] of addCases) {
      const ans = iTot - i1 - i3;
      b.num({
        topic,
        sourceRef: 'HH §5.4 • Packet #27',
        difficulty: 'Core',
        prompt: `Suppose $\\int_0^1 f(t)\\,dt = ${i1}$, $\\int_0^4 f(t)\\,dt = ${iTot}$, and $\\int_3^4 f(t)\\,dt = ${i3}$. Find $\\int_1^3 f(t)\\,dt$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: 'Use interval additivity: $\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f$.',
        explanation: `$${iTot} = ${i1} + \\int_1^3 f(t)\\,dt + (${i3}) \\implies \\int_1^3 f(t)\\,dt = ${ans}$.`,
      });
    }

    // 5.2 Linearity & reversed limits — 12 problems
    const linProps: [number, number, number, number, number, boolean][] = [
      [5, -2, 3, -4, 0, false],   // int_1^5 (3f - 4g) = 15 + 8 = 23
      [5, -2, 2, 1, 3, false],    // int_1^5 (2f + g + 3) = 10 - 2 + 12 = 20
      [5, -2, 1, 0, 0, true],     // int_5^1 f = -5
      [6, 4, 2, -3, 0, false],    // 12 - 12 = 0
      [6, 4, -1, 2, 5, false],    // -6 + 8 + 20 = 22
      [6, 4, 3, 1, -2, true],     // reversed int_5^1 (3f + g - 2) = -(18 + 4 - 8) = -14
      [-3, 7, 4, 2, 1, false],    // -12 + 14 + 4 = 6
      [-3, 7, 1, -1, 0, true],    // reversed int_5^1 (f - g) = -(-3 - 7) = 10
      [8, -5, 0.5, 2, 0, false],  // 4 - 10 = -6
      [8, -5, 2, -1, 4, false],   // 16 + 5 + 16 = 37
      [4, 9, 3, -2, 1, true],     // reversed int_5^1 (3f - 2g + 1) = -(12 - 18 + 4) = 2
      [10, 3, 1, 2, -5, false],   // 10 + 6 - 20 = -4
    ];
    for (const [F, G, cf, cg, k, rev] of linProps) {
      const forward = cf * F + cg * G + k * 4;
      const ans = rev ? -forward : forward;
      const terms: string[] = [];
      if (cf !== 0) terms.push(cf === 1 ? 'f(x)' : cf === -1 ? '-f(x)' : `${cf}f(x)`);
      if (cg !== 0) {
        const s = Math.abs(cg) === 1 ? 'g(x)' : `${Math.abs(cg)}g(x)`;
        terms.push(cg > 0 ? `+ ${s}` : `- ${s}`);
      }
      if (k !== 0) terms.push(k > 0 ? `+ ${k}` : `- ${Math.abs(k)}`);
      const integrand = terms.join(' ');
      const lo = rev ? 5 : 1;
      const hi = rev ? 1 : 5;
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: rev ? 'Standard' : 'Core',
        prompt: `Given $\\int_1^5 f(x)\\,dx = ${F}$ and $\\int_1^5 g(x)\\,dx = ${G}$, evaluate $\\int_{${lo}}^{${hi}} (${integrand})\\,dx$.`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: `${rev ? 'First flip the limits of integration (putting a minus sign in front), then apply linearity!' : 'Split by linearity and remember $\\int_1^5 c\\,dx = c(5 - 1) = 4c$!'}`,
        explanation: `Forward integral on $[1, 5]$ is $${cf}(${F}) ${cg >= 0 ? `+ ${cg}` : `- ${Math.abs(cg)}`}(${G}) ${k !== 0 ? `${k > 0 ? '+' : '-'} ${Math.abs(k)}(5 - 1)` : ''} = ${fmtDec(forward, 2)}$. ${rev ? `Reversing limits flips the sign to $${fmtDec(ans, 2)}$.` : ''}`,
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Symmetry (Even/Odd), Shifts & Comparison Bounds (16 problems)
  // =========================================================================
  {
    const topic = 'Symmetry, Shifts & Bounds';

    // 6.1 Even & odd symmetric integrals (HH §5.4) — 8 problems
    const symInt: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'Suppose $f$ is an **even** function with $\\int_0^4 f(x)\\,dx = 7$. Evaluate $\\int_{-4}^4 f(x)\\,dx$.',
        ans: 14,
        disp: '$14$',
        h: 'For even functions, $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$.',
        e: '$\\int_{-4}^4 f(x)\\,dx = 2(7) = 14$.',
      },
      {
        p: 'Suppose $g$ is an **odd** function with $\\int_0^6 g(x)\\,dx = 11$. Evaluate $\\int_{-6}^6 g(x)\\,dx$.',
        ans: 0,
        disp: '$0$',
        h: 'For ANY integrable odd function on $[-a, a]$, left and right signed areas cancel completely!',
        e: '$\\int_{-6}^6 g(x)\\,dx = 0$.',
      },
      {
        p: 'Evaluate $\\int_{-5}^5 (x^7 \\cos x + 3x^3 - 4\\sin x)\\,dx$.',
        ans: 0,
        disp: '$0$',
        h: 'Check whether every term in the integrand is an **odd** function!',
        e: 'Every term ($x^7\\cos x$, $3x^3$, $-4\\sin x$) is odd on the symmetric interval $[-5, 5]$, so the integral is $0$.',
      },
      {
        p: 'Evaluate $\\int_{-3}^3 (x^5 + 2x + 4)\\,dx$.',
        ans: 24,
        disp: '$24$',
        h: 'The odd terms ($x^5 + 2x$) integrate to $0$ on $[-3, 3]$! Only the constant $4$ survives.',
        e: '$\\int_{-3}^3 (x^5 + 2x)\\,dx = 0$, leaving $\\int_{-3}^3 4\\,dx = 4(6) = 24$.',
      },
      {
        p: 'Suppose $f$ is **even** with $\\int_{-3}^3 f(x)\\,dx = 20$ and $\\int_0^1 f(x)\\,dx = 3$. Find $\\int_1^3 f(x)\\,dx$.',
        ans: 7,
        disp: '$7$',
        h: 'Even symmetry gives $\\int_0^3 f = \\frac{1}{2}(20) = 10$.',
        e: '$\\int_0^3 f = 10$, so $\\int_1^3 f = 10 - \\int_0^1 f = 10 - 3 = 7$.',
      },
      {
        p: 'Suppose $g$ is **odd** with $\\int_0^5 g(x)\\,dx = 9$ and $\\int_0^2 g(x)\\,dx = 4$. Find $\\int_{-2}^5 g(x)\\,dx$.',
        ans: 5,
        disp: '$5$',
        h: 'Since $g$ is odd, $\\int_{-2}^2 g(x)\\,dx = 0$, leaving ONLY $\\int_2^5 g(x)\\,dx$!',
        e: '$\\int_{-2}^5 g = \\int_{-2}^2 g + \\int_2^5 g = 0 + (9 - 4) = 5$.',
      },
      {
        p: 'Given $\\int_2^6 f(x)\\,dx = 15$, evaluate the shifted integral $\\int_5^9 f(x - 3)\\,dx$.',
        ans: 15,
        disp: '$15$',
        h: 'Shifting both the graph and the interval right by $3$ units preserves the exact area!',
        e: 'Let $u = x - 3$: as $x$ goes $5 \\to 9$, $u$ goes $2 \\to 6$, so $\\int_5^9 f(x-3)\\,dx = \\int_2^6 f(u)\\,du = 15$.',
      },
      {
        p: 'Given $\\int_0^4 f(x)\\,dx = 10$, evaluate $\\int_0^4 \\bigl(f(x) + 3\\bigr)\\,dx$.',
        ans: 22,
        disp: '$22$',
        h: 'Vertical shift by $+3$ over width $4$ adds a rectangle of area $3 \\times 4 = 12$.',
        e: '$\\int_0^4 f(x)\\,dx + \\int_0^4 3\\,dx = 10 + 12 = 22$.',
      },
    ];
    for (const q of symInt) {
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Standard',
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6.2 Comparison bounds & conceptual §5.4 theorems — 8 problems
    const bndCases: [number, number, number, number, 'min' | 'max'][] = [
      [1, 5, 2, 7, 'min'],
      [1, 5, 2, 7, 'max'],
      [0, 6, -3, 4, 'min'],
      [2, 8, 5, 11, 'max'],
    ];
    for (const [a, bEnd, m, M, mode] of bndCases) {
      const ans = (mode === 'min' ? m : M) * (bEnd - a);
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Core',
        prompt: `Suppose $${m} \\le f(x) \\le ${M}$ for all $x \\in [${a}, ${bEnd}]$. What is the tightest guaranteed **${mode === 'min' ? 'lower bound' : 'upper bound'}** for $\\int_{${a}}^{${bEnd}} f(x)\\,dx$?`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Comparison Property: $m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$.`,
        explanation: `Width is $${bEnd} - ${a} = ${bEnd - a}$. The guaranteed ${mode === 'min' ? 'lower' : 'upper'} bound is $${mode === 'min' ? m : M}(${bEnd - a}) = ${ans}$.`,
      });
    }

    const compMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Compare $\\int_0^1 x^2\\,dx$ and $\\int_0^1 x^3\\,dx$ WITHOUT integrating.',
        c: '$\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$, because $x^2 > x^3$ for all $x \\in (0, 1)$',
        d: [
          '$\\int_0^1 x^3\\,dx > \\int_0^1 x^2\\,dx$, because $3 > 2$',
          'They are equal',
          'Cannot be compared without antiderivatives',
        ],
        h: 'Test $x = 0.5$: $(0.5)^2 = 0.25$ vs. $(0.5)^3 = 0.125$.',
        e: 'On $(0, 1)$, higher powers are smaller ($x^2 > x^3$), so by the Comparison Theorem $\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$.',
      },
      {
        p: 'Which statement about $\\int_0^4 f(x)\\,dx$ is ALWAYS true?',
        c: '$\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$ and $\\int_a^a f(x)\\,dx = 0$',
        d: [
          '$\\int_a^b f(x)g(x)\\,dx = \\left(\\int_a^b f\\,dx\\right)\\left(\\int_a^b g\\,dx\\right)$',
          '$\\int_a^b \\frac{1}{f(x)}\\,dx = \\frac{1}{\\int_a^b f(x)\\,dx}$',
          '$\\int_a^b f(x)\\,dx$ is always positive',
        ],
        h: 'Careful: integrals NEVER split across products or quotients!',
        e: 'Reversing limits negates the integral, and a zero-width integral equals $0$. Products/quotients cannot be split.',
      },
      {
        p: 'If $\\int_0^6 f(x)\\,dx = 12$, what is $\\int_0^3 f(2x)\\,dx$?',
        c: '$6$ (compressing horizontally by factor $2$ halves the area)',
        d: ['$24$', '$12$', '$3$'],
        h: 'Use $u = 2x \\implies dx = \\frac{1}{2}du$, with limits $0 \\to 6$.',
        e: '$\\int_0^3 f(2x)\\,dx = \\frac{1}{2}\\int_0^6 f(u)\\,du = \\frac{1}{2}(12) = 6$.',
      },
      {
        p: 'Since $1 \\le \\sqrt{1 + x^3} \\le 3$ on $[0, 2]$, which bounds MUST contain $\\int_0^2 \\sqrt{1 + x^3}\\,dx$?',
        c: '$2 \\le \\int_0^2 \\sqrt{1 + x^3}\\,dx \\le 6$',
        d: ['$1 \\le I \\le 3$', '$0 \\le I \\le 3$', '$2 \\le I \\le 9$'],
        h: 'Multiply both bounds ($1$ and $3$) by the interval length $(2 - 0) = 2$.',
        e: '$1(2) \\le \\int_0^2 \\sqrt{1+x^3}\\,dx \\le 3(2) \\implies 2 \\le I \\le 6$.',
      },
    ];
    for (const q of compMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.4',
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
  // TOPIC 7: FTC Part 1 — Evaluation & Net Change (20 problems)
  // =========================================================================
  {
    const topic = 'FTC Evaluation & Net Change';

    // 7.1 Exact definite integrals via FTC (HH §5.3) — 14 problems
    const ftcCases: { expr: string; lo: string; hi: string; ans: number; disp: string; h: string; e: string }[] = [
      { expr: '3x^2 + 2x', lo: '1', hi: '3', ans: 34, disp: '$34$', h: 'Antiderivative is $x^3 + x^2$.', e: '$[x^3 + x^2]_1^3 = (27 + 9) - (1 + 1) = 36 - 2 = 34$.' },
      { expr: '4x^3 - 6x', lo: '0', hi: '2', ans: 4, disp: '$4$', h: 'Antiderivative is $x^4 - 3x^2$.', e: '$[x^4 - 3x^2]_0^2 = (16 - 12) - 0 = 4$.' },
      { expr: '(x^2 - 1)', lo: '0', hi: '3', ans: 6, disp: '$6$', h: 'Antiderivative is $\\frac{1}{3}x^3 - x$.', e: '$[\\frac{1}{3}x^3 - x]_0^3 = (9 - 3) - 0 = 6$.' },
      { expr: '\\sqrt{x}', lo: '0', hi: '9', ans: 18, disp: '$18$', h: 'Antiderivative of $x^{1/2}$ is $\\frac{2}{3}x^{3/2}$.', e: '$[\\frac{2}{3}x^{3/2}]_0^9 = \\frac{2}{3}(27) - 0 = 18$.' },
      { expr: '\\frac{1}{\\sqrt{x}}', lo: '1', hi: '9', ans: 4, disp: '$4$', h: 'Antiderivative of $x^{-1/2}$ is $2\\sqrt{x}$.', e: '$[2\\sqrt{x}]_1^9 = 2(3) - 2(1) = 4$.' },
      { expr: '\\frac{1}{x^2}', lo: '1', hi: '4', ans: 0.75, disp: '$\\frac{3}{4}$', h: 'Antiderivative of $x^{-2}$ is $-\\frac{1}{x}$.', e: '$[-\\frac{1}{x}]_1^4 = -\\frac{1}{4} - (-1) = \\frac{3}{4}$.' },
      { expr: '\\frac{1}{x}', lo: '1', hi: 'e^3', ans: 3, disp: '$3$', h: 'Antiderivative of $1/x$ is $\\ln|x|$.', e: '$[\\ln x]_1^{e^3} = \\ln(e^3) - \\ln(1) = 3 - 0 = 3$.' },
      { expr: 'e^x', lo: '0', hi: '\\ln 5', ans: 4, disp: '$4$', h: 'Antiderivative is $e^x$, and $e^{\\ln 5} = 5$.', e: '$[e^x]_0^{\\ln 5} = 5 - 1 = 4$.' },
      { expr: '2e^{2x}', lo: '0', hi: '\\ln 3', ans: 8, disp: '$8$', h: 'Antiderivative is $e^{2x}$, and $e^{2\\ln 3} = 3^2 = 9$.', e: '$[e^{2x}]_0^{\\ln 3} = 9 - 1 = 8$.' },
      { expr: '\\sin x', lo: '0', hi: '\\pi', ans: 2, disp: '$2$', h: 'Antiderivative is $-\\cos x$.', e: '$[-\\cos x]_0^\\pi = -(-1) - (-1) = 2$.' },
      { expr: '\\cos x', lo: '0', hi: '\\pi/2', ans: 1, disp: '$1$', h: 'Antiderivative is $\\sin x$.', e: '$[\\sin x]_0^{\\pi/2} = 1 - 0 = 1$.' },
      { expr: '\\sec^2 x', lo: '0', hi: '\\pi/4', ans: 1, disp: '$1$', h: 'Antiderivative of $\\sec^2 x$ is $\\tan x$.', e: '$[\\tan x]_0^{\\pi/4} = 1 - 0 = 1$.' },
      { expr: '\\frac{1}{1 + x^2}', lo: '0', hi: '1', ans: Math.PI / 4, disp: '$\\frac{\\pi}{4}$', h: 'Recognize the derivative of $\\arctan x$!', e: '$[\\arctan x]_0^1 = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$.' },
      { expr: '(6x^2 - 4x + 5)', lo: '1', hi: '2', ans: 13, disp: '$13$', h: 'Antiderivative is $2x^3 - 2x^2 + 5x$.', e: '$[2x^3 - 2x^2 + 5x]_1^2 = (16 - 8 + 10) - (2 - 2 + 5) = 18 - 5 = 13$.' },
    ];
    for (const fc of ftcCases) {
      b.num({
        topic,
        sourceRef: 'HH §5.3',
        difficulty: 'Core',
        prompt: `Evaluate $\\int_{${fc.lo}}^{${fc.hi}} ${fc.expr}\\,dx$ using the Fundamental Theorem of Calculus.`,
        answer: fc.ans,
        display: fc.disp,
        tolerance: 0.02,
        hint: fc.h,
        explanation: fc.e,
      });
    }

    // 7.2 Net Change Theorem: F(b) = F(a) + int_a^b F'(t) dt (HH §5.3) — 6 problems
    const netCases: [number, number, number, string][] = [
      [12, 18, 30, 'water tank volume (gal)'],
      [50, -14, 36, 'battery charge (mAh)'],
      [4, 21, 25, 'particle position $s(t)$ (m)'],
      [100, -35, 65, 'snowpack depth (cm)'],
      [-8, 19, 11, 'position $x(t)$ (ft)'],
      [250, 75, 325, 'town population'],
    ];
    for (const [initVal, change, finalVal, ctx] of netCases) {
      b.num({
        topic,
        sourceRef: 'HH §5.3',
        difficulty: 'Core',
        prompt: `The ${ctx} is $F(2) = ${initVal}$ at $t = 2$, and the net rate integral is $\\int_2^7 F'(t)\\,dt = ${change}$. Find $F(7)$.`,
        answer: finalVal,
        display: `$${finalVal}$`,
        hint: 'Fundamental Theorem of Calculus (Net Change): $F(7) = F(2) + \\int_2^7 F\'(t)\\,dt$.',
        explanation: `$F(7) = ${initVal} + (${change}) = ${finalVal}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: FTC Part 2 (Accumulation) & Interpretation (14 problems)
  // =========================================================================
  {
    const topic = 'Accumulation & Interpretation';

    const accMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'Let $g(x) = \\int_2^x \\sqrt{t^3 + 1}\\,dt$. What is $g\'(x)$?',
        c: '$\\sqrt{x^3 + 1}$',
        d: ['$\\sqrt{x^3 + 1} - 3$', '$\\frac{3x^2}{2\\sqrt{x^3 + 1}}$', '$\\sqrt{x^3 + 1} + C$'],
        h: 'By FTC Part 2, $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$ — the lower constant $2$ disappears!',
        e: 'Directly by FTC Part 2, $g\'(x) = \\sqrt{x^3 + 1}$.',
      },
      {
        p: 'Let $g(x) = \\int_1^{x^3} \\cos(t)\\,dt$. What is $g\'(x)$?',
        c: '$3x^2 \\cos(x^3)$',
        d: ['$\\cos(x^3)$', '$-3x^2 \\sin(x^3)$', '$\\sin(x^3)$'],
        h: 'Combine FTC Part 2 with the Chain Rule: $f(u(x)) \\cdot u\'(x)$.',
        e: '$g\'(x) = \\cos(x^3) \\cdot \\frac{d}{dx}(x^3) = 3x^2\\cos(x^3)$.',
      },
      {
        p: 'Let $h(x) = \\int_x^5 e^{t^2}\\,dt$. What is $h\'(x)$?',
        c: '$-e^{x^2}$',
        d: ['$e^{x^2}$', '$e^{25} - e^{x^2}$', '$-2x e^{x^2}$'],
        h: 'Flip the limits FIRST: $\\int_x^5 = -\\int_5^x$!',
        e: '$h(x) = -\\int_5^x e^{t^2}\\,dt \\implies h\'(x) = -e^{x^2}$.',
      },
      {
        p: 'Let $A(x) = \\int_0^x f(t)\\,dt$, where $f(t) > 0$ on $(0, 3)$ and $f(t) < 0$ on $(3, 7)$. Where does $A(x)$ attain its **local maximum**?',
        c: '$x = 3$',
        d: ['$x = 0$', '$x = 7$', 'Where $f\'(t) = 0$'],
        h: 'Remember $A\'(x) = f(x)$, so $A$ has a local max where $f$ changes from $+$ to $-$!',
        e: 'Since $A\'(x) = f(x)$ changes sign from positive to negative at $x = 3$, $A(x)$ reaches a local maximum at $x = 3$.',
      },
      {
        p: 'If $r(t)$ is the rate at which water flows into a tank in **gallons per minute** ($t$ in minutes), what are the units and meaning of $\\int_0^{10} r(t)\\,dt = 85$?',
        c: 'Total **85 gallons** of water flowed into the tank during the first $10$ minutes',
        d: [
          'The flow rate at $t = 10$ minutes is $85\\text{ gal/min}$',
          'The average flow rate was $85\\text{ gal/min}$',
          'Water volume increased at $85\\text{ gal/min}^2$',
        ],
        h: 'Integral units = (integrand units) $\\times$ (differential $dt$ units).',
        e: '$(\\text{gal/min}) \\times \\text{min} = \\text{gallons}$; the definite integral gives total net accumulation on $[0, 10]$.',
      },
      {
        p: 'For a particle with velocity $v(t)$, what is the difference between $\\int_a^b v(t)\\,dt$ and $\\int_a^b |v(t)|\\,dt$?',
        c: '$\\int_a^b v(t)\\,dt$ is **net displacement**; $\\int_a^b |v(t)|\\,dt$ is **total distance traveled**',
        d: [
          'They are always equal',
          '$\\int_a^b v(t)\\,dt$ is total distance; $\\int_a^b |v(t)|\\,dt$ is acceleration',
          '$\\int_a^b v(t)\\,dt$ is average velocity',
        ],
        h: 'Velocity can be negative (backward motion), which cancels in displacement but adds in total distance.',
        e: 'Signed area under $v(t)$ gives net change in position (displacement); integrating speed $|v(t)|$ gives total distance.',
      },
      {
        p: 'Let $g(x) = \\int_3^x (t^2 - 4)\\,dt$. On which interval is $g(x)$ **concave UP**?',
        c: '$(0, \\infty)$',
        d: ['$(-2, 2)$', '$(2, \\infty)$', '$(-\\infty, -2) \\cup (2, \\infty)$'],
        h: '$g\'(x) = x^2 - 4$, so compute $g\'\'(x) = 2x$ and solve $g\'\'(x) > 0$!',
        e: '$g\'\'(x) = 2x > 0 \\iff x > 0$, so $g$ is concave up on $(0, \\infty)$.',
      },
      {
        p: 'Let $F(x) = \\int_{x}^{2x} \\ln(t)\\,dt$ ($x > 0$). What is $F\'(x)$?',
        c: '$2\\ln(2x) - \\ln(x)$',
        d: ['$\\ln(2x) - \\ln(x)$', '$\\frac{2}{2x} - \\frac{1}{x}$', '$2\\ln(2x)$'],
        h: 'Split at a constant $c$: $F(x) = \\int_c^{2x} \\ln t\\,dt - \\int_c^x \\ln t\\,dt$, then differentiate using Chain Rule.',
        e: '$F\'(x) = \\ln(2x)\\cdot 2 - \\ln(x)\\cdot 1 = 2\\ln(2x) - \\ln(x)$.',
      },
    ];
    for (const q of accMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.3',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 6 numeric FTC-2 evaluations at a point
    const ftc2Num: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'Let $g(x) = \\int_1^x (t^2 + 5)\\,dt$. Evaluate $g\'(3)$.',
        ans: 14,
        disp: '$14$',
        h: '$g\'(x) = x^2 + 5$.',
        e: '$g\'(3) = 3^2 + 5 = 14$.',
      },
      {
        p: 'Let $g(x) = \\int_4^x (t^2 + 5)\\,dt$. Evaluate $g(4)$.',
        ans: 0,
        disp: '$0$',
        h: 'Any definite integral from $4$ to $4$ has zero width!',
        e: '$g(4) = \\int_4^4 (t^2 + 5)\\,dt = 0$.',
      },
      {
        p: 'Let $g(x) = \\int_0^{x^2} (t + 1)\\,dt$. Evaluate $g\'(2)$.',
        ans: 20,
        disp: '$20$',
        h: '$g\'(x) = (x^2 + 1) \\cdot 2x$.',
        e: '$g\'(2) = (2^2 + 1)(2\\cdot 2) = 5 \\cdot 4 = 20$.',
      },
      {
        p: 'Let $g(x) = \\int_x^2 (3t + 1)\\,dt$. Evaluate $g\'(4)$.',
        ans: -13,
        disp: '$-13$',
        h: 'Flip limits: $g\'(x) = -(3x + 1)$.',
        e: '$g\'(4) = -(3(4) + 1) = -13$.',
      },
      {
        p: 'Let $g(x) = \\int_1^x \\sqrt{t^2 + 9}\\,dt$. Evaluate $g\'(4)$.',
        ans: 5,
        disp: '$5$',
        h: '$g\'(x) = \\sqrt{x^2 + 9}$.',
        e: '$g\'(4) = \\sqrt{16 + 9} = 5$.',
      },
      {
        p: 'Let $g(x) = \\int_0^x (t^3 - 6t)\\,dt$. Evaluate $g\'\'(3)$.',
        ans: 21,
        disp: '$21$',
        h: '$g\'(x) = x^3 - 6x$, so differentiate once more to get $g\'\'(x) = 3x^2 - 6$.',
        e: '$g\'\'(3) = 3(9) - 6 = 21$.',
      },
    ];
    for (const q of ftc2Num) {
      b.num({
        topic,
        sourceRef: 'HH §5.3',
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
  // TOPIC 9: Average Value & Area Between Curves (12 problems)
  // =========================================================================
  {
    const topic = 'Average Value & Area Between Curves';

    // 9.1 Average value f_avg = 1/(b-a) int_a^b f(x) dx (HH §5.4) — 6 problems
    const avgCases: { expr: string; lo: number; hi: number; ans: number; disp: string; h: string; e: string }[] = [
      { expr: 'x^2', lo: 0, hi: 3, ans: 3, disp: '$3$', h: '$f_{\\text{avg}} = \\frac{1}{3 - 0}\\int_0^3 x^2\\,dx$.', e: '$\\frac{1}{3}[\\frac{1}{3}x^3]_0^3 = \\frac{1}{3}(9) = 3$.' },
      { expr: '3x^2 + 1', lo: 0, hi: 2, ans: 5, disp: '$5$', h: '$\\frac{1}{2}\\int_0^2 (3x^2 + 1)\\,dx$.', e: '$\\frac{1}{2}[x^3 + x]_0^2 = \\frac{1}{2}(10) = 5$.' },
      { expr: '4x^3', lo: 1, hi: 3, ans: 40, disp: '$40$', h: '$\\frac{1}{3 - 1}\\int_1^3 4x^3\\,dx$.', e: '$\\frac{1}{2}[x^4]_1^3 = \\frac{1}{2}(81 - 1) = 40$.' },
      { expr: '2x + 5', lo: 1, hi: 5, ans: 11, disp: '$11$', h: 'For a linear function, average value equals its midpoint height $f(3)$!', e: '$\\frac{1}{4}[x^2 + 5x]_1^5 = \\frac{1}{4}(50 - 6) = 11$.' },
      { expr: '\\sqrt{x}', lo: 0, hi: 4, ans: 4 / 3, disp: '$\\frac{4}{3}$', h: '$\\frac{1}{4}[\\frac{2}{3}x^{3/2}]_0^4$.', e: '$\\frac{1}{4}\\cdot\\frac{2}{3}(8) = \\frac{4}{3}$.' },
      { expr: '\\sin x', lo: 0, hi: Math.PI, ans: 2 / Math.PI, disp: '$\\frac{2}{\\pi}$', h: '$\\frac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\frac{2}{\\pi}$.', e: '$\\frac{1}{\\pi}[-\\cos x]_0^\\pi = \\frac{2}{\\pi} \\approx 0.637$.' },
    ];
    for (const ac of avgCases) {
      const hiStr = ac.hi === Math.PI ? '\\pi' : String(ac.hi);
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Core',
        prompt: `Find the **average value** of $f(x) = ${ac.expr}$ on $[${ac.lo}, ${hiStr}]$.`,
        answer: ac.ans,
        display: ac.disp,
        tolerance: 0.02,
        hint: ac.h,
        explanation: ac.e,
      });
    }

    // 9.2 Area between two curves (HH §5.4) — 6 problems
    const areaBetween: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'Find the area enclosed between $y = x$ and $y = x^2$ on $[0, 1]$.',
        ans: 1 / 6,
        disp: '$\\frac{1}{6}$',
        h: 'On $[0, 1]$, $x \\ge x^2$, so integrate $\\int_0^1 (x - x^2)\\,dx$.',
        e: '$\\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3\\right]_0^1 = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.',
      },
      {
        p: 'Find the area enclosed between $y = 4 - x^2$ and $y = 0$ on $[-2, 2]$.',
        ans: 32 / 3,
        disp: '$\\frac{32}{3}$',
        h: 'Use even symmetry: $2\\int_0^2 (4 - x^2)\\,dx$.',
        e: '$2\\left[4x - \\frac{1}{3}x^3\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$.',
      },
      {
        p: 'Find the area enclosed between $y = 2x$ and $y = x^2$ (between their intersection points).',
        ans: 4 / 3,
        disp: '$\\frac{4}{3}$',
        h: 'Intersections: $x^2 = 2x \\implies x = 0, 2$. Integrate $\\int_0^2 (2x - x^2)\\,dx$.',
        e: '$\\left[x^2 - \\frac{1}{3}x^3\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$.',
      },
      {
        p: 'Find the area enclosed between $y = 6 - x^2$ and $y = 2$.',
        ans: 32 / 3,
        disp: '$\\frac{32}{3}$',
        h: 'Intersections: $6 - x^2 = 2 \\implies x = \\pm 2$. Integrate $\\int_{-2}^2 ((6 - x^2) - 2)\\,dx$.',
        e: '$2\\int_0^2 (4 - x^2)\\,dx = \\frac{32}{3}$.',
      },
      {
        p: 'Find the area between $y = \\sqrt{x}$ and $y = x$ on $[0, 1]$.',
        ans: 1 / 6,
        disp: '$\\frac{1}{6}$',
        h: 'On $[0, 1]$, $\\sqrt{x} \\ge x$, so compute $\\int_0^1 (x^{1/2} - x)\\,dx$.',
        e: '$\\left[\\frac{2}{3}x^{3/2} - \\frac{1}{2}x^2\\right]_0^1 = \\frac{2}{3} - \\frac{1}{2} = \\frac{1}{6}$.',
      },
      {
        p: 'Find the area bounded by $y = 3x^2$ and $y = 12$ on $[-2, 2]$.',
        ans: 32,
        disp: '$32$',
        h: 'Top curve is $y = 12$, bottom is $y = 3x^2$. Integrate $2\\int_0^2 (12 - 3x^2)\\,dx$.',
        e: '$2\\left[12x - x^3\\right]_0^2 = 2(24 - 8) = 32$.',
      },
    ];
    for (const ab of areaBetween) {
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Standard',
        prompt: ab.p,
        answer: ab.ans,
        display: ab.disp,
        tolerance: 0.02,
        hint: ab.h,
        explanation: ab.e,
      });
    }
  }

  return b.build();
}
