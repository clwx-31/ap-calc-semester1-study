import type { Unit5TableData } from '../types';

export type PdfDiagramType =
  | 'mon-17-abs'
  | 'mon-27-avg-mag'
  | 'mon-49-lobes'
  | 'mon-53-even'
  | 'mon-55-mouse'
  | 'tue-5-below-axis';

export interface PdfReviewQuestion {
  id: string;
  day: 'monday' | 'tuesday';
  sourceBadge: string;
  problemType: string;
  highYield: boolean;
  title: string;
  prompt: string;
  table?: Unit5TableData;
  diagram?: PdfDiagramType;
  answerType: 'numeric' | 'mcq';
  numericAnswer?: number;
  tolerance?: number;
  exactDisplay?: string;
  units?: string;
  choices?: string[];
  correctIndex?: number;
  hint: string;
  workedSteps: { label: string; content: string }[];
  finalTakeaway: string;
}

/**
 * 24 verified problems directly from Chapter_5_Full_Questions_and_Solutions.pdf:
 * - Monday, Dec 7: Chapter 5 Review (p. 309)
 * - Tuesday, Dec 1: Section 7.5 Numerical Methods (p. 392)
 */
export const PDF_REVIEW_QUESTIONS: PdfReviewQuestion[] = [
  // ======================== HIGH-YIELD 5.3–5.4 & MIXED MON/TUE ========================
  {
    id: 'pdf-mon-9',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #9 (p. 309)',
    problemType: '5.3 FTC Evaluation',
    highYield: true,
    title: 'FTC with Supplied Antiderivative F(t)',
    prompt:
      String.raw`Let $F(t) = 3t^4 - 5t^3 + 5t$ and $f(t) = F'(t)$. Use the Fundamental Theorem of Calculus to evaluate $$\int_{-2}^{1} f(t)\,dt$$`,
    answerType: 'numeric',
    numericAnswer: -75,
    tolerance: 0.01,
    exactDisplay: String.raw`$-75$`,
    hint: String.raw`By FTC, $\int_{-2}^{1} F'(t)\,dt = F(1) - F(-2)$. Plug into $F$, watch signs on $(-2)^4 = 16$ and $(-2)^3 = -8$!`,
    workedSteps: [
      {
        label: '1. Identify explicit integrand (for reference)',
        content: String.raw`$f(t) = F'(t) = 12t^3 - 15t^2 + 5$, so the integral is $\int_{-2}^{1} (12t^3 - 15t^2 + 5)\,dt$.`,
      },
      {
        label: '2. Evaluate F(1) and F(−2)',
        content: String.raw`$F(1) = 3(1) - 5(1) + 5(1) = 3$. $F(-2) = 3(16) - 5(-8) + 5(-2) = 48 + 40 - 10 = 78$.`,
      },
      {
        label: '3. Subtract F(1) − F(−2)',
        content: String.raw`$$\int_{-2}^{1} f(t)\,dt = F(1) - F(-2) = 3 - 78 = -75$$`,
      },
    ],
    finalTakeaway: 'When an antiderivative $F$ is supplied, evaluate $F(b) - F(a)$ directly—never plug into $f$!',
  },
  {
    id: 'pdf-mon-51',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #51 (p. 309)',
    problemType: '5.3 FTC & Initial Value (Distractors!)',
    highYield: true,
    title: 'Roof-Ice Thickness at 4 AM',
    prompt:
      String.raw`Roof-ice thickness $t$ hours after midnight is $F(t)$ inches, with $f(t) = F'(t)$. You are given: $f(2) = 0.5$, $F(7) = 4$, $F(9) = 5$, $\int_2^{3.5} f'(t)\,dt = 0.75$, and $\int_4^7 f(t)\,dt = 1.5$. Find $F(4)$ (in inches).`,
    answerType: 'numeric',
    numericAnswer: 2.5,
    tolerance: 0.01,
    exactDisplay: String.raw`$2.5\text{ inches}$`,
    units: 'inches',
    hint: String.raw`Ignore the extra distractor values! Which integral connects $F(7)$ and $F(4)$ using $f = F'$?`,
    workedSteps: [
      {
        label: '1. Select only the relevant FTC equation',
        content: String.raw`Because $f = F'$, the Fundamental Theorem gives $\int_4^7 f(t)\,dt = F(7) - F(4) = 1.5$.`,
      },
      {
        label: '2. Solve for F(4)',
        content: String.raw`Substitute $F(7) = 4$: $4 - F(4) = 1.5 \implies F(4) = 4 - 1.5 = 2.5\text{ inches}$.`,
      },
      {
        label: '3. Contextual meaning',
        content: 'At 4:00 AM ($t = 4$), the roof ice is $2.5$ inches thick (an amount, NOT a rate of change!).',
      },
    ],
    finalTakeaway: 'Test problems love throwing in extra givens ($f(2)$, $F(9)$, $\\int f\'$) to test whether you pick the exact FTC relation you need.',
  },
  {
    id: 'pdf-mon-35',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #35 (p. 309)',
    problemType: '5.4 Integral Rules & Reversed Limits',
    highYield: true,
    title: 'Reversing Limits and Adding Intervals',
    prompt:
      String.raw`Given $\int_2^4 2f(x)\,dx = 8$ and $\int_5^4 f(x)\,dx = 1$, evaluate $$\int_2^5 f(x)\,dx$$`,
    answerType: 'numeric',
    numericAnswer: 3,
    tolerance: 0.01,
    exactDisplay: String.raw`$3$`,
    hint: String.raw`Divide the first equation by $2$ to get $\int_2^4 f$, and flip the limits on $\int_5^4 f$ to get $\int_4^5 f = -1$.`,
    workedSteps: [
      {
        label: '1. Simplify the constant multiple',
        content: String.raw`$\int_2^4 2f(x)\,dx = 8 \implies 2\int_2^4 f(x)\,dx = 8 \implies \int_2^4 f(x)\,dx = 4$.`,
      },
      {
        label: '2. Reverse limits on [5, 4]',
        content: String.raw`$\int_4^5 f(x)\,dx = -\int_5^4 f(x)\,dx = -1$.`,
      },
      {
        label: '3. Add adjacent intervals',
        content: String.raw`$\int_2^5 f(x)\,dx = \int_2^4 f(x)\,dx + \int_4^5 f(x)\,dx = 4 + (-1) = 3$.`,
      },
    ],
    finalTakeaway: 'Clean up constants and reversed limits FIRST before combining intervals.',
  },
  {
    id: 'pdf-mon-33',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #33 (p. 309)',
    problemType: '5.4 Even Symmetry',
    highYield: true,
    title: 'Even Symmetry and an Outer Interval',
    prompt:
      String.raw`The function $f$ is **even**. Given $\int_{-2}^{2} f(x)\,dx = 6$ and $\int_{-5}^{5} f(x)\,dx = 14$, evaluate $$\int_{2}^{5} f(x)\,dx$$`,
    answerType: 'numeric',
    numericAnswer: 4,
    tolerance: 0.01,
    exactDisplay: String.raw`$4$`,
    hint: String.raw`Because $f$ is even, $\int_0^A f = \frac{1}{2}\int_{-A}^A f$. Find $\int_0^2 f$ and $\int_0^5 f$, then subtract!`,
    workedSteps: [
      {
        label: '1. Halve each symmetric integral using evenness',
        content: String.raw`Since $f$ is even, $\int_0^2 f(x)\,dx = \frac{6}{2} = 3$ and $\int_0^5 f(x)\,dx = \frac{14}{2} = 7$.`,
      },
      {
        label: '2. Subtract to isolate [2, 5]',
        content: String.raw`$\int_2^5 f(x)\,dx = \int_0^5 f(x)\,dx - \int_0^2 f(x)\,dx = 7 - 3 = 4$.`,
      },
    ],
    finalTakeaway: 'For even functions, convert symmetric $[-A, A]$ integrals to $[0, A]$ by dividing by 2.',
  },
  {
    id: 'pdf-mon-47',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #47 (p. 309)',
    problemType: '5.4 Weighted Average Value',
    highYield: true,
    title: 'Weighted Average Value on [1, 8]',
    prompt:
      String.raw`The average value of $v(x)$ is $4$ on $[1, 6]$ and $5$ on $[6, 8]$. Find its **average value on the entire interval $[1, 8]$**. (Enter exact fraction like ` + '`30/7`' + ' or decimal.)',
    answerType: 'numeric',
    numericAnswer: 30 / 7,
    tolerance: 0.02,
    exactDisplay: String.raw`$\frac{30}{7} \approx 4.286$`,
    hint: String.raw`Do NOT average $4$ and $5$! Convert each average back to an integral by multiplying by its interval length ($5$ and $2$), then divide by total length $7$.`,
    workedSteps: [
      {
        label: '1. Convert both averages back to definite integrals',
        content: String.raw`$\int_1^6 v(x)\,dx = 4(6 - 1) = 20$ and $\int_6^8 v(x)\,dx = 5(8 - 6) = 10$.`,
      },
      {
        label: '2. Divide total integral by total width (8 − 1 = 7)',
        content: String.raw`$$v_{\text{avg},[1,8]} = \frac{20 + 10}{8 - 1} = \frac{30}{7} \approx 4.286$$`,
      },
    ],
    finalTakeaway: 'Unequal intervals require length-weighted averages: $\\frac{(c-a)A + (b-c)B}{b-a}$.',
  },
  {
    id: 'pdf-mon-11',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #11 (p. 309)',
    problemType: '5.4 Area Between Curve & Axis',
    highYield: true,
    title: 'Area Enclosed by y = x² − 9 and the x-Axis',
    prompt:
      String.raw`Calculate the **geometric area** of the finite region enclosed by $y = x^2 - 9$ and the $x$-axis.`,
    answerType: 'numeric',
    numericAnswer: 36,
    tolerance: 0.02,
    exactDisplay: String.raw`$36$`,
    hint: String.raw`Find where $x^2 - 9 = 0$ ($x = \pm 3$). Notice the parabola lies BELOW the $x$-axis on $[-3, 3]$, so Top − Bottom is $0 - (x^2 - 9) = 9 - x^2$!`,
    workedSteps: [
      {
        label: '1. Find x-intercepts & orientation',
        content: String.raw`$x^2 - 9 = 0 \implies x = -3, 3$. Since $y \le 0$ on $[-3, 3]$, the $x$-axis ($y=0$) is Top and $x^2-9$ is Bottom.`,
      },
      {
        label: '2. Integrate Top − Bottom',
        content: String.raw`$$A = \int_{-3}^{3} (9 - x^2)\,dx = \left[9x - \frac{x^3}{3}\right]_{-3}^{3} = (27 - 9) - (-27 + 9) = 18 - (-18) = 36$$`,
      },
    ],
    finalTakeaway: 'Geometric area is always positive: when a curve dips below the $x$-axis, integrate $0 - f(x)$.',
  },
  {
    id: 'pdf-mon-13',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #13 (p. 309)',
    problemType: '5.4 Area Between Curves',
    highYield: true,
    title: 'Area Above One Sine Arch and Below y = 1',
    prompt:
      String.raw`Calculate the exact area between the horizontal line $y = 1$ and one positive arch of $y = \sin\theta$ on $[0, \pi]$. (Enter ` + '`pi - 2`' + ' or 3-decimal value.)',
    answerType: 'numeric',
    numericAnswer: Math.PI - 2,
    tolerance: 0.01,
    exactDisplay: String.raw`$\pi - 2 \approx 1.142$`,
    hint: String.raw`On $[0, \pi]$, $y = 1$ stays above $y = \sin\theta$. Integrate $\int_0^\pi (1 - \sin\theta)\,d\theta$ (remember antiderivative of $-\sin\theta$ is $+\cos\theta$!).`,
    workedSteps: [
      {
        label: '1. Set up Top − Bottom on [0, π]',
        content: String.raw`Since $1 \ge \sin\theta$ on $[0, \pi]$, $A = \int_0^\pi (1 - \sin\theta)\,d\theta$.`,
      },
      {
        label: '2. Evaluate with FTC (in radians)',
        content: String.raw`$$\left[\theta + \cos\theta\right]_0^\pi = (\pi + \cos\pi) - (0 + \cos 0) = (\pi - 1) - (1) = \pi - 2 \approx 1.142$$`,
      },
    ],
    finalTakeaway: 'Watch $\\cos 0 = 1$ (not $0$!) and $\\cos\\pi = -1$ when evaluating trig integrals.',
  },
  {
    id: 'pdf-mon-27',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #27 (p. 309)',
    problemType: '5.4 Setup: Average of f vs. |f|',
    highYield: true,
    diagram: 'mon-27-avg-mag',
    title: 'Average Value of |f| on [0, 5] From a Graph',
    prompt:
      String.raw`The graph of $f(x)$ shown is nonnegative on $[0, 2]$ and nonpositive on $[2, 5]$. Which expression equals the **average value of $|f(x)|$** on $[0, 5]$?`,
    answerType: 'mcq',
    choices: [
      String.raw`$\frac{1}{5}\int_0^5 f(x)\,dx$`,
      String.raw`$\frac{1}{5}\left(\int_0^2 f(x)\,dx - \int_2^5 f(x)\,dx\right)$`,
      String.raw`$\int_0^2 f(x)\,dx - \int_2^5 f(x)\,dx$`,
      String.raw`$\frac{1}{5}\left(\int_0^2 f(x)\,dx + \int_2^5 f(x)\,dx\right)$`,
    ],
    correctIndex: 1,
    hint: String.raw`On $[2, 5]$, $f(x) \le 0$, so $|f(x)| = -f(x)$. Don't forget the average-value factor $\frac{1}{5-0} = \frac{1}{5}$!`,
    workedSteps: [
      {
        label: '1. Split |f| at the zero crossing x = 2',
        content: String.raw`On $[0, 2]$, $|f(x)| = f(x)$. On $[2, 5]$, $|f(x)| = -f(x)$.`,
      },
      {
        label: '2. Divide by interval length 5',
        content: String.raw`$$(|f|)_{\text{avg}} = \frac{1}{5}\int_0^5 |f(x)|\,dx = \frac{1}{5}\left(\int_0^2 f(x)\,dx - \int_2^5 f(x)\,dx\right)$$`,
      },
    ],
    finalTakeaway: 'Flip the sign on negative intervals to integrate $|f|$, then multiply by $\\frac{1}{b-a}$ for average value.',
  },
  {
    id: 'pdf-mon-49',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #49 (p. 309)',
    problemType: '5.2/5.4 Ordering Signed Integrals',
    highYield: true,
    diagram: 'mon-49-lobes',
    title: 'Ordering Five Integrals by Three Signed Lobes',
    prompt:
      String.raw`The graph has three signed lobes between $a, b, c, e$ with area magnitudes $A > B > C > 0$ (positive on $[a,b]$, negative on $[b,c]$, positive on $[c,e]$). Order $I = \int_a^b f$, $II = \int_a^c f$, $III = \int_a^e f$, $IV = \int_b^e f$, and $V = \int_b^c f$ from **least to greatest**.`,
    answerType: 'mcq',
    choices: [
      String.raw`$V < IV < II < III < I$`,
      String.raw`$IV < V < II < III < I$`,
      String.raw`$V < II < IV < III < I$`,
      String.raw`$V < IV < III < II < I$`,
    ],
    correctIndex: 0,
    hint: String.raw`Write each integral in terms of $A, B, C$: $I = A$, $II = A - B$, $III = A - B + C$, $IV = -B + C$, $V = -B$. Remember $A > B > C > 0$!`,
    workedSteps: [
      {
        label: '1. Express all five integrals using A, B, C',
        content: String.raw`$I = A$ (positive), $II = A - B$ (positive since $A > B$), $III = A - B + C$ (larger than $II$, smaller than $I$ since $B > C$), $IV = -B + C$ (negative since $B > C$), $V = -B$ (most negative).`,
      },
      {
        label: '2. Order from least to greatest',
        content: String.raw`$$-B < -B + C < 0 < A - B < A - B + C < A \implies V < IV < II < III < I$$`,
      },
    ],
    finalTakeaway: 'Replacing visual lobes with symbolic positive magnitudes $A, B, C$ makes ranking integrals effortless and error-proof.',
  },
  {
    id: 'pdf-mon-53',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #53(c) (p. 309)',
    problemType: '5.4 Even Symmetry Identities',
    highYield: true,
    diagram: 'mon-53-even',
    title: 'Expressing an Integral Using Even Symmetry',
    prompt:
      String.raw`The function $f$ shown is **even**. Given $\int_{-2}^{5} f(x)\,dx$ and $\int_{-2}^{2} f(x)\,dx$, which expression equals $\int_{0}^{5} f(x)\,dx$?`,
    answerType: 'mcq',
    choices: [
      String.raw`$\int_{-2}^{5} f(x)\,dx - \int_{-2}^{2} f(x)\,dx$`,
      String.raw`$\int_{-2}^{5} f(x)\,dx - \frac{1}{2}\int_{-2}^{2} f(x)\,dx$`,
      String.raw`$\frac{1}{2}\int_{-2}^{5} f(x)\,dx$`,
      String.raw`$\int_{-2}^{5} f(x)\,dx + \frac{1}{2}\int_{-2}^{2} f(x)\,dx$`,
    ],
    correctIndex: 1,
    hint: String.raw`To trim $[-2, 5]$ down to $[0, 5]$, subtract $\int_{-2}^{0} f(x)\,dx$. Since $f$ is even, what fraction of $\int_{-2}^{2} f$ is $\int_{-2}^{0} f$?`,
    workedSteps: [
      {
        label: '1. Split [-2, 5] at x = 0',
        content: String.raw`$\int_{-2}^{5} f(x)\,dx = \int_{-2}^{0} f(x)\,dx + \int_{0}^{5} f(x)\,dx \implies \int_{0}^{5} f(x)\,dx = \int_{-2}^{5} f(x)\,dx - \int_{-2}^{0} f(x)\,dx$.`,
      },
      {
        label: '2. Apply even symmetry to [-2, 0]',
        content: String.raw`Because $f$ is even, $\int_{-2}^{0} f(x)\,dx = \frac{1}{2}\int_{-2}^{2} f(x)\,dx$. Thus $\int_0^5 f = \int_{-2}^5 f - \frac{1}{2}\int_{-2}^2 f$.`,
      },
    ],
    finalTakeaway: 'Subtract the left half of the symmetric inner interval using $\\int_{-A}^0 f = \\frac{1}{2}\\int_{-A}^A f$.',
  },
  {
    id: 'pdf-tue-12',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #12 (p. 392)',
    problemType: '7.5 Midpoint From Table (Extra Data Trap!)',
    highYield: true,
    title: 'MID(4) From Table 7.7 on [0, 2]',
    prompt:
      String.raw`Use **MID(4)** to approximate $\int_0^2 f(x)\,dx$ by selecting the appropriate entries from the table below.`,
    table: {
      headers: ['$x$', '0', '0.25', '0.5', '0.75', '1.0', '1.25', '1.5', '1.75', '2.0', '2.25', '2.5'],
      rows: [['$f(x)$', '2.3', '5.8', '7.8', '9.3', '10.3', '10.8', '10.8', '10.3', '9.3', '7.8', '5.8']],
    },
    answerType: 'numeric',
    numericAnswer: 18.1,
    tolerance: 0.05,
    exactDisplay: String.raw`$18.1$`,
    hint: String.raw`Ignore entries past $x = 2$! On $[0, 2]$ with $n = 4$, $\Delta x = \frac{2-0}{4} = 0.5$, so the 4 subintervals are $[0, 0.5], [0.5, 1], [1, 1.5], [1.5, 2]$ with midpoints $0.25, 0.75, 1.25, 1.75$.`,
    workedSteps: [
      {
        label: '1. Find Δx and midpoint inputs on [0, 2]',
        content: String.raw`$\Delta x = \frac{2 - 0}{4} = 0.5$. Midpoints are $0.25, 0.75, 1.25, 1.75$. (Discard $x = 2.25, 2.5$ outside $[0, 2]$!)`,
      },
      {
        label: '2. Sum midpoint heights × Δx',
        content: String.raw`$$M_4 = 0.5(5.8 + 9.3 + 10.8 + 10.3) = 0.5(36.2) = 18.1$$`,
      },
    ],
    finalTakeaway: 'When a table is denser than $n$ or extends beyond $[a, b]$, pick ONLY the $n$ midpoint inputs inside $[a, b]$!',
  },
  {
    id: 'pdf-mon-23',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #23 (p. 309)',
    problemType: '5.1/5.3 Table Trapezoid + Context & Units',
    highYield: true,
    title: 'US Nitrogen-Oxide Emissions (1970–2000)',
    prompt:
      String.raw`Let $t$ be years since 1970 and $f(t)$ be US $\text{NO}_x$ emission rate in **millions of metric tons per year**. Use a 6-subinterval **trapezoid sum** to estimate $\int_0^{30} f(t)\,dt$ (total emissions in millions of metric tons).`,
    table: {
      headers: ['Year', '1970', '1975', '1980', '1985', '1990', '1995', '2000'],
      rows: [['Rate', '26.9', '26.4', '27.1', '25.8', '25.5', '25.0', '22.6']],
    },
    answerType: 'numeric',
    numericAnswer: 772.75,
    tolerance: 0.2,
    exactDisplay: String.raw`$772.75\text{ million metric tons}$`,
    units: 'million metric tons',
    hint: String.raw`Uniform step $\Delta t = 5$ years. Composite trapezoid: $5\left[\frac{26.9 + 22.6}{2} + 26.4 + 27.1 + 25.8 + 25.5 + 25.0\right]$.`,
    workedSteps: [
      {
        label: '1. Contextual meaning & units (Part a)',
        content: String.raw`$\int_0^{30} f(t)\,dt$ represents **total US nitrogen-oxide emissions from 1970 to 2000**, measured in **millions of metric tons** ($(\text{M tons/yr})\times\text{yr}$).`,
      },
      {
        label: '2. Compute 5-year composite trapezoid sum (Part b)',
        content: String.raw`$$T_6 = 5\left(\frac{26.9 + 22.6}{2} + 26.4 + 27.1 + 25.8 + 25.5 + 25.0\right) = 5(24.75 + 129.8) = 5(154.55) = 772.75$$`,
      },
    ],
    finalTakeaway: 'Composite trapezoid averages the two endpoints once and adds every interior reading with weight 1, then multiplies by $\\Delta t$.',
  },

  // ======================== ADDITIONAL MON & TUE PDF PROBLEMS ========================
  {
    id: 'pdf-mon-1',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #1 (p. 309)',
    problemType: '5.1 Decreasing Velocity Bounds',
    highYield: false,
    title: 'Car Stopping-Distance Bounds',
    prompt:
      String.raw`A car brakes to rest over 6 seconds with continuously decreasing speed (ft/s) below. Compute the **lower estimate** of stopping distance (in feet).`,
    table: {
      headers: ['$t$ (s)', '0', '2', '4', '6'],
      rows: [['$v$ (ft/s)', '88', '45', '16', '0']],
    },
    answerType: 'numeric',
    numericAnswer: 122,
    tolerance: 0.1,
    exactDisplay: String.raw`$122\text{ ft}$ (Upper: $298\text{ ft}$)`,
    units: 'ft',
    hint: 'Since speed is **decreasing**, the LOWER estimate uses the **right** endpoints ($45, 16, 0$) with $\\Delta t = 2\\text{ s}$.',
    workedSteps: [
      {
        label: '1. Identify Lower vs. Upper for decreasing speed',
        content: String.raw`Width $\Delta t = 2\text{ s}$. Because $v(t)$ is decreasing, Right sum is Lower and Left sum is Upper.`,
      },
      {
        label: '2. Compute both bounds',
        content: String.raw`Lower $= R_3 = 2(45 + 16 + 0) = 122\text{ ft}$. Upper $= L_3 = 2(88 + 45 + 16) = 298\text{ ft}$.`,
      },
    ],
    finalTakeaway: 'Never equate "Left" with "Lower"—for decreasing functions, Right is Lower and Left is Upper!',
  },
  {
    id: 'pdf-mon-5',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #5 (p. 309)',
    problemType: '5.1/5.2 Uniform Table Estimate',
    highYield: false,
    title: 'Tabulated Integral on [0, 100]',
    prompt:
      String.raw`Estimate $\int_0^{100} f(t)\,dt$ from the table below by averaging the left and right Riemann sums (equivalently, the **trapezoid sum** $T_5$).`,
    table: {
      headers: ['$t$', '0', '20', '40', '60', '80', '100'],
      rows: [['$f(t)$', '1.2', '2.8', '4.0', '4.7', '5.1', '5.2']],
    },
    answerType: 'numeric',
    numericAnswer: 396,
    tolerance: 0.2,
    exactDisplay: String.raw`$396$`,
    hint: String.raw`Width $\Delta t = 20$. Compute $L_5 = 20(1.2+2.8+4.0+4.7+5.1)$ and $R_5 = 20(2.8+4.0+4.7+5.1+5.2)$, then average them!`,
    workedSteps: [
      {
        label: '1. Left & Right sums with Δt = 20',
        content: String.raw`$L_5 = 20(17.8) = 356$, and $R_5 = 20(21.8) = 436$.`,
      },
      {
        label: '2. Average to get Trapezoid sum',
        content: String.raw`$T_5 = \frac{356 + 436}{2} = 396$.`,
      },
    ],
    finalTakeaway: 'Averaging $L_n$ and $R_n$ always gives the exact Trapezoid estimate $T_n$.',
  },
  {
    id: 'pdf-mon-7',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #7 (p. 309)',
    problemType: '5.1/7.5 Concavity & Over/Under',
    highYield: true,
    title: 'Skydiver Speed From Concave-Up Acceleration',
    prompt:
      String.raw`A skydiver falls from rest with decreasing, **concave-up** downward acceleration $a(t)$ ($\text{m/s}^2$) below. Compute the **trapezoid estimate** (average of upper & lower bounds) for speed after 5 seconds (in m/s).`,
    table: {
      headers: ['$t$ (s)', '0', '1', '2', '3', '4', '5'],
      rows: [['$a(t)$', '9.81', '8.03', '6.53', '5.38', '4.41', '3.61']],
    },
    answerType: 'numeric',
    numericAnswer: 31.06,
    tolerance: 0.05,
    exactDisplay: String.raw`$31.06\text{ m/s}$ (too high — concave up!)`,
    units: 'm/s',
    hint: String.raw`With $\Delta t = 1$, $U = L_5 = 34.16$ and $D = R_5 = 27.96$. Average them!`,
    workedSteps: [
      {
        label: '1. Upper & Lower bounds (Δt = 1 s)',
        content: String.raw`$U = 9.81+8.03+6.53+5.38+4.41 = 34.16\text{ m/s}$, $D = 8.03+6.53+5.38+4.41+3.61 = 27.96\text{ m/s}$.`,
      },
      {
        label: '2. Trapezoid average & concavity judgment',
        content: String.raw`$T_5 = \frac{34.16 + 27.96}{2} = 31.06\text{ m/s}$. Because $a(t)$ is **concave up**, trapezoid secants lie ABOVE the curve, so $31.06\text{ m/s}$ is **too high (overestimate)**.`,
      },
    ],
    finalTakeaway: 'Integrating acceleration from rest gives speed, and concave-up guarantees Trapezoid overestimates!',
  },
  {
    id: 'pdf-mon-17',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #17 (p. 309)',
    problemType: '5.2 Geometric Area',
    highYield: false,
    diagram: 'mon-17-abs',
    title: 'Geometric Integral of |x| on [−1, 1]',
    prompt:
      String.raw`Use geometry (not an antiderivative) to evaluate $$\int_{-1}^{1} |x|\,dx$$`,
    answerType: 'numeric',
    numericAnswer: 1,
    tolerance: 0.01,
    exactDisplay: String.raw`$1$`,
    hint: 'Sketch $y = |x|$ on $[-1, 1]$: it forms two symmetric right triangles above the $x$-axis, each with base $1$ and height $1$.',
    workedSteps: [
      {
        label: '1. Split into two right triangles',
        content: String.raw`Each triangle on $[-1, 0]$ and $[0, 1]$ has base $1$ and height $1$, giving area $\frac{1}{2}(1)(1) = \frac{1}{2}$.`,
      },
      {
        label: '2. Add both areas',
        content: String.raw`$\int_{-1}^1 |x|\,dx = 2\left(\frac{1}{2}\right) = 1$.`,
      },
    ],
    finalTakeaway: 'For absolute-value linear graphs, split at the vertex and sum triangle areas.',
  },
  {
    id: 'pdf-mon-19',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #19(b) (p. 309)',
    problemType: '5.1 Sampling Rate & Error Bound',
    highYield: false,
    title: 'Required Sampling Spacing for Error ≤ 20 ft',
    prompt:
      String.raw`A car slows continuously from $v(0) = 80\text{ ft/s}$ to $v(8) = 0\text{ ft/s}$ over 8 seconds (table below gives $T_4 = 260\text{ ft}$). What is the **largest sampling interval $\Delta t$** (in seconds) that guarantees the **average of upper and lower bounds** has error $\le 20\text{ ft}$?`,
    table: {
      headers: ['$t$ (s)', '0', '2', '4', '6', '8'],
      rows: [['$v$ (ft/s)', '80', '52', '28', '10', '0']],
    },
    answerType: 'numeric',
    numericAnswer: 0.5,
    tolerance: 0.01,
    exactDisplay: String.raw`$\Delta t \le 0.5\text{ s}$`,
    units: 'seconds',
    hint: String.raw`The gap between upper and lower bounds is $(80 - 0)\Delta t = 80\Delta t$. The **average** of the two bounds has error at most **half the gap** ($40\Delta t$)!`,
    workedSteps: [
      {
        label: '1. Part (a) best estimate check',
        content: String.raw`$L_4 = 2(80+52+28+10) = 340$, $R_4 = 2(52+28+10+0) = 180 \implies T_4 = 260\text{ ft}$.`,
      },
      {
        label: '2. Bound the average-estimate error',
        content: String.raw`Full gap $= |v(0) - v(8)|\Delta t = 80\Delta t$. Half-gap error bound: $40\Delta t \le 20 \implies \Delta t \le 0.5\text{ s}$.`,
      },
    ],
    finalTakeaway: 'Watch whether a question asks for the error of one bound ($\\text{gap}$) vs. the average of both bounds ($\\frac{1}{2}\\text{gap}$)!',
  },
  {
    id: 'pdf-mon-55',
    day: 'monday',
    sourceBadge: 'Mon Dec 7 • Ch. 5 Review #55 (p. 309)',
    problemType: '5.3 Motion From Velocity Graph',
    highYield: true,
    diagram: 'mon-55-mouse',
    title: 'The Mouse in the Tunnel (Reading a Velocity Graph)',
    prompt:
      String.raw`A mouse starts at the center of a straight tunnel at $t = 0$ with velocity $v(t)$ (cm/s) shown (positive = right). Based on the signed area and sign changes of $v(t)$, when is the mouse **farthest to the right** and when does it **return to the center**?`,
    answerType: 'mcq',
    choices: [
      String.raw`Farthest right at $t \approx 10\text{ s}$ (max velocity); returns to center at $t \approx 17\text{ s}$ ($v = 0$).`,
      String.raw`Farthest right at $t \approx 17\text{ s}$ (end of positive velocity lobe); returns to center at $t \approx 35\text{ s}$ (when net signed area $= 0$).`,
      String.raw`Farthest right at $t \approx 27\text{ s}$; returns to center at $t \approx 40\text{ s}$.`,
      String.raw`Farthest right at $t \approx 17\text{ s}$; never returns to the center.`,
    ],
    correctIndex: 1,
    hint: 'Maximum rightward position happens when ALL positive velocity finishes accumulating ($v$ crosses $+ \\to -$ at $t \\approx 17$), NOT at peak velocity ($t=10$). Returning to center means $\\int_0^t v = 0$!',
    workedSteps: [
      {
        label: '1. Farthest right (max accumulated area)',
        content: String.raw`Because $v > 0$ on $(0, 17)$, the mouse moves right the entire time until $t \approx 17\text{ s}$ (even while slowing down on $(10, 17)$!).`,
      },
      {
        label: '2. Returning to the center (zero net area)',
        content: String.raw`Zero velocity alone ($t \approx 17, 23, 27$) only means turning around—not returning to the center! Net signed area cancels back to $0$ around $t \approx 35\text{ s}$.`,
      },
    ],
    finalTakeaway: 'Velocity zero = turning point; net signed area zero = back to starting position!',
  },
  {
    id: 'pdf-tue-5',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #5 (p. 392)',
    problemType: '7.5 Over/Under Below x-Axis',
    highYield: true,
    diagram: 'tue-5-below-axis',
    title: 'Increasing, Concave-Up Function Below the x-Axis',
    prompt:
      String.raw`The curve shown is **increasing** and **concave up** on $[a, b]$, while lying completely **below the $x$-axis** ($f(x) < 0$). Which over/under classification is TRUE for the **signed integral** $\int_a^b f(x)\,dx$?`,
    answerType: 'mcq',
    choices: [
      String.raw`$L_2$: over, $R_2$: under, $T_2$: under, $M_2$: over`,
      String.raw`$L_2$: under, $R_2$: over, $T_2$: over, $M_2$: under`,
      String.raw`$L_2$: under, $R_2$: over, $T_2$: under, $M_2$: over`,
      String.raw`All four underestimate because $f(x) < 0$.`,
    ],
    correctIndex: 1,
    hint: 'On the number line, a more negative number is SMALLER! Increasing STILL makes $L < \\int f < R$ and concave up STILL makes $M < \\int f < T$.',
    workedSteps: [
      {
        label: '1. Apply signed-number comparison',
        content: String.raw`Left endpoints have the most negative (smallest) values $\implies L_2$ underestimates. Right endpoints are less negative (larger) $\implies R_2$ overestimates.`,
      },
      {
        label: '2. Concavity controls T and M',
        content: String.raw`Concave-up secant lines lie ABOVE the curve (less negative = numerically larger), so $T_2$ overestimates and $M_2$ underestimates.`,
      },
    ],
    finalTakeaway: 'Over/under rules depend ONLY on increasing/decreasing and concave up/down—never flip them below the axis!',
  },
  {
    id: 'pdf-tue-7',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #7 (p. 392)',
    problemType: '7.5 Four Numerical Rules',
    highYield: false,
    title: 'MID(2) Approximation to ∫₀⁶ x² dx',
    prompt:
      String.raw`Approximate $\int_0^6 x^2\,dx$ using $n = 2$ equal subintervals. Compute **MID(2)**.`,
    answerType: 'numeric',
    numericAnswer: 67.5,
    tolerance: 0.05,
    exactDisplay: String.raw`$67.5$ ($L_2=27, R_2=135, T_2=81$, Exact $= 72$)`,
    hint: String.raw`With $n = 2$ on $[0, 6]$, $\Delta x = 3$. Subintervals $[0, 3]$ and $[3, 6]$ have midpoints $1.5$ and $4.5$.`,
    workedSteps: [
      {
        label: '1. Find Δx and midpoints',
        content: String.raw`$\Delta x = \frac{6-0}{2} = 3$; midpoints are $1.5$ and $4.5$.`,
      },
      {
        label: '2. Compute MID(2) (and compare all four)',
        content: String.raw`$M_2 = 3(1.5^2 + 4.5^2) = 3(2.25 + 20.25) = 3(22.5) = 67.5$. (Check: $L_2=27, R_2=135, T_2=81$, exact $= 72$.)`,
      },
    ],
    finalTakeaway: 'Notice how much closer $M_2 = 67.5$ is to $72$ than $L_2 = 27$ or $R_2 = 135$!',
  },
  {
    id: 'pdf-tue-9',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #9 (p. 392)',
    problemType: '7.5 Midpoint vs. Trapezoid',
    highYield: false,
    title: 'TRAP(2) for ∫₀⁴ (x² + 1) dx',
    prompt:
      String.raw`Compute **TRAP(2)** for $\int_0^4 (x^2 + 1)\,dx$ with $n = 2$ equal subintervals.`,
    answerType: 'numeric',
    numericAnswer: 28,
    tolerance: 0.05,
    exactDisplay: String.raw`$28$ (overestimate; $M_2 = 24$, Exact $= \frac{76}{3} \approx 25.333$)`,
    hint: String.raw`With $\Delta x = 2$, nodes are $0, 2, 4$ with heights $f(0)=1, f(2)=5, f(4)=17$.`,
    workedSteps: [
      {
        label: '1. Evaluate composite TRAP(2)',
        content: String.raw`$T_2 = \frac{2}{2}[f(0) + 2f(2) + f(4)] = 1[1 + 2(5) + 17] = 28$.`,
      },
      {
        label: '2. Compare with MID(2) and exact value',
        content: String.raw`$M_2 = 2[f(1)+f(3)] = 2(2+10) = 24$. Since $f''(x) = 2 > 0$ (concave up), $M_2 = 24 < 25.333 < 28 = T_2$.`,
      },
    ],
    finalTakeaway: 'Interior nodes in composite trapezoid get weight 2; endpoints get weight 1.',
  },
  {
    id: 'pdf-tue-11',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #11 (p. 392)',
    problemType: '7.5 Midpoint From Negative Table',
    highYield: true,
    title: 'MID(5) From Table 7.6 on [1, 2]',
    prompt:
      String.raw`Use **MID(5)** to estimate $\int_1^2 g(t)\,dt$ from the table below. (Watch out for negative values and extra table entries!)`,
    table: {
      headers: ['$t$', '1.0', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '2.0', '2.1'],
      rows: [['$g(t)$', '-2.1', '-2.9', '-3.4', '-3.7', '-3.6', '-3.2', '-2.5', '-1.7', '-0.7', '0.5', '2.1', '4.1']],
    },
    answerType: 'numeric',
    numericAnswer: -2.2,
    tolerance: 0.05,
    exactDisplay: String.raw`$-2.2$`,
    hint: String.raw`On $[1, 2]$ with $n = 5$, $\Delta t = 0.2$, so midpoints are $1.1, 1.3, 1.5, 1.7, 1.9$. Ignore $t = 2.1$!`,
    workedSteps: [
      {
        label: '1. Identify width & 5 midpoint inputs',
        content: String.raw`$\Delta t = \frac{2 - 1}{5} = 0.2$. Subintervals $[1.0, 1.2], [1.2, 1.4], [1.4, 1.6], [1.6, 1.8], [1.8, 2.0]$ have midpoints $1.1, 1.3, 1.5, 1.7, 1.9$.`,
      },
      {
        label: '2. Multiply sum of midpoint heights by 0.2',
        content: String.raw`$$M_5 = 0.2(-2.9 - 3.7 - 3.2 - 1.7 + 0.5) = 0.2(-11) = -2.2$$`,
      },
    ],
    finalTakeaway: 'Always compute $\\Delta t = \\frac{b-a}{n}$ FIRST—don’t get distracted by extra columns in the table!',
  },
  {
    id: 'pdf-tue-13',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #13 (p. 392)',
    problemType: '7.5 Trapezoid With Fractions',
    highYield: false,
    title: 'TRAP(2) for ∫₂³ x⁻² dx',
    prompt:
      String.raw`Compute **TRAP(2)** as an approximation to $\int_2^3 \frac{1}{x^2}\,dx$. (Enter exact fraction ` + '`613/3600`' + ' or 3+ decimals.)',
    answerType: 'numeric',
    numericAnswer: 613 / 3600,
    tolerance: 0.002,
    exactDisplay: String.raw`$\frac{613}{3600} \approx 0.1703$`,
    hint: String.raw`Width $\Delta x = 0.5$, nodes $2, 2.5, 3$. Compute $\frac{0.5}{2}\left[\frac{1}{4} + 2\left(\frac{1}{6.25}\right) + \frac{1}{9}\right]$.`,
    workedSteps: [
      {
        label: '1. Evaluate at nodes 2, 2.5, 3',
        content: String.raw`$f(2) = \frac{1}{4}$, $f(2.5) = \frac{1}{6.25} = \frac{4}{25}$, $f(3) = \frac{1}{9}$.`,
      },
      {
        label: '2. Apply composite Trapezoid',
        content: String.raw`$$T_2 = \frac{0.5}{2}\left(\frac{1}{4} + \frac{8}{25} + \frac{1}{9}\right) = \frac{1}{4}\left(\frac{225 + 288 + 100}{900}\right) = \frac{613}{3600} \approx 0.1703$$`,
      },
    ],
    finalTakeaway: 'Exact value is $[-1/x]_2^3 = 1/6 \approx 0.1667$; concave-up $1/x^2$ makes $T_2$ a slight overestimate.',
  },
  {
    id: 'pdf-tue-16',
    day: 'tuesday',
    sourceBadge: 'Tue Dec 1 • Sec. 7.5 #16 (p. 392)',
    problemType: '5.1/7.5 Non-Monotone Velocity Table',
    highYield: false,
    title: 'Non-Monotone Velocity Table Distance (TRAP)',
    prompt:
      String.raw`An object has nonnegative velocity readings below for $t = 0, 1, \dots, 6$. Compute the **trapezoid estimate** $T_6$ for total distance traveled.`,
    table: {
      headers: ['$t$', '0', '1', '2', '3', '4', '5', '6'],
      rows: [['$v(t)$', '3', '4', '5', '4', '7', '8', '11']],
    },
    answerType: 'numeric',
    numericAnswer: 35,
    tolerance: 0.05,
    exactDisplay: String.raw`$35$ ($L_6 = 31$, $R_6 = 39$)`,
    hint: String.raw`With $\Delta t = 1$, $L_6 = 3+4+5+4+7+8 = 31$ and $R_6 = 4+5+4+7+8+11 = 39$. Average them for $T_6$!`,
    workedSteps: [
      {
        label: '1. Compute Left, Right & Trapezoid sums',
        content: String.raw`$L_6 = 31$, $R_6 = 39$, $T_6 = \frac{31 + 39}{2} = 35$.`,
      },
      {
        label: '2. Important non-monotone caveat',
        content: 'Because velocity dips from $5$ down to $4$ before rising again, $L_6$ and $R_6$ are NOT guaranteed lower/upper bounds!',
      },
    ],
    finalTakeaway: 'Only monotonic functions guarantee $L_n$ and $R_n$ bracket the true integral.',
  },
];
