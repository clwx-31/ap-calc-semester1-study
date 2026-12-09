import type { AnchorExample, TeacherTopicId } from '../types';

export const TEACHER_TOPICS: {
  id: TeacherTopicId;
  shortTitle: string;
  fullText: string;
  primarySection: string;
}[] = [
  {
    id: 1,
    shortTitle: 'Estimate Total Accumulation',
    fullText: 'Estimate total distance traveled, total gallons, etc. from a table or graph.',
    primarySection: '5.1–5.2',
  },
  {
    id: 2,
    shortTitle: 'Geometric Area Integrals',
    fullText: 'Evaluate a definite integral using geometric area formulas.',
    primarySection: '5.2',
  },
  {
    id: 3,
    shortTitle: 'Left, Right, Midpoint & Trapezoid',
    fullText: 'Estimate a definite integral using left, right, midpoint, and trapezoid sums.',
    primarySection: '5.1, 5.2, 7.5',
  },
  {
    id: 4,
    shortTitle: 'Rules for Definite Integrals',
    fullText: 'Use rules for definite integrals (properties, symmetry, area between curves).',
    primarySection: '5.4',
  },
  {
    id: 5,
    shortTitle: 'Average Value on [a, b]',
    fullText: 'Find the average value of a function on $[a,b]$: $f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$.',
    primarySection: '5.4',
  },
  {
    id: 6,
    shortTitle: 'Write the Definite Integral',
    fullText: 'From a graph or given information, write the appropriate definite integral.',
    primarySection: '5.3–5.4',
  },
  {
    id: 7,
    shortTitle: 'Explain Integral in Words',
    fullText: 'Explain in words what a definite integral means (with context and units).',
    primarySection: '5.3–5.4',
  },
];

export const SCHEDULE_ROWS = [
  { date: 'Mon. Nov. 23', lesson: '5.1 Part 1 — How Many Scones are in Supply?', exercises: 'p. 277: 7(a), 9–12, 21, 22, 25' },
  { date: 'Tues. Nov. 24', lesson: '5.1 Part 2 — Fast and Curious', exercises: 'p. 277: 1, 3, 5, 13, 15, 27, 29' },
  { date: 'Mon. Nov. 30', lesson: '5.2 Part 1 — How Confident Are You?', exercises: 'p. 286: 1–4, 11–17 odd' },
  { date: 'Tues. Dec. 1', lesson: '5.2 Part 2 — Fast and Curious Part 2 (Sec. 7.5)', exercises: 'p. 392: 1–13 odd, 12, 16' },
  { date: 'Wed. Dec. 2', lesson: '5.3 — How Far did Nadine Skate?', exercises: 'p. 294: 1–7, 9–37 odd, 38, 46–48' },
  { date: 'Fri. Dec. 4', lesson: '5.4 — How Much Trash Has Been Removed? / M&Ms', exercises: 'p. 305: 1–43 odd, 49, 51 (omit 37)' },
  { date: 'Mon. Dec. 7', lesson: 'Chapter 5 Review', exercises: 'p. 309: 1–27 odd, 33, 35, 39, 41, 47–55 odd' },
  { date: 'Wed. Dec. 9', lesson: 'Chapter 5 Test', exercises: 'All 7 teacher-listed test topics' },
];

export const ANCHOR_EXAMPLES: AnchorExample[] = [
  {
    id: 'anchor-1',
    number: 1,
    section: 'riemann-lab',
    title: 'Anchor Example 1 (Original): Unequal-Width Rate Table',
    context:
      'Water flows into a tank at rate $r(t)$ gallons/minute on $[0, 6]$, recorded at **unequally spaced** times below. Estimate $\\int_0^6 r(t)\\,dt$ using Left, Right, Trapezoid, and Midpoint methods.',
    table: {
      headers: ['$t$ (min)', '0', '1', '3', '6'],
      rows: [['$r(t)$ (gal/min)', '2', '4', '3', '5']],
    },
    steps: [
      {
        label: '1. State interval, subintervals, and each width individually',
        content:
          'Integration interval: $[0, 6]$. The 4 table entries create **3 subintervals** (never 4!): $[0, 1]$, $[1, 3]$, $[3, 6]$.\nDerive widths by subtracting endpoints: $\\Delta t_1 = 1 - 0 = 1$, $\\Delta t_2 = 3 - 1 = 2$, $\\Delta t_3 = 6 - 3 = 3$.\n**Trap exposed:** You CANNOT pull out a single common $\\Delta t$ because the widths differ!',
      },
      {
        label: '2. Left & Right Sums (term by term)',
        content:
          '• **Left:** $L = r(0)(1) + r(1)(2) + r(3)(3) = 2(1) + 4(2) + 3(3) = 2 + 8 + 9 = 19\\text{ gallons}$.\n• **Right:** $R = r(1)(1) + r(3)(2) + r(6)(3) = 4(1) + 3(2) + 5(3) = 4 + 6 + 15 = 25\\text{ gallons}$.',
      },
      {
        label: '3. Trapezoid Sum & Midpoint Check',
        content:
          '• **Trapezoid:** $T = \\frac{2+4}{2}(1) + \\frac{4+3}{2}(2) + \\frac{3+5}{2}(3) = 3(1) + 3.5(2) + 4(3) = 3 + 7 + 12 = 22\\text{ gallons}$. Notice $T = \\frac{L+R}{2} = \\frac{19+25}{2} = 22$ STILL holds even on a nonuniform partition!\n• **Midpoint:** **Not determined** from these 4 readings alone because we do not have $r(0.5)$, $r(2)$, or $r(4.5)$—never average the endpoint outputs and call it Midpoint (that is Trapezoid!).',
      },
      {
        label: '4. Error direction & straight-segment model',
        content:
          'This table goes $2 \\to 4 \\to 3 \\to 5$ (not monotonic), so **no global over/under conclusion** is justified. If the rate is explicitly modeled by straight segments connecting the points, the accumulation is **exact**: $22\\text{ gallons}$, and the average flow rate on $[0, 6]$ is $\\frac{22}{6} = \\frac{11}{3}\\text{ gal/min}$.',
      },
    ],
    takeaway: 'With unequal table spacing, compute $\\text{height} \\times \\Delta t_i$ separately on every subinterval, and check whether midpoint inputs actually exist in the table.',
    keyAnswers: ['L = 19 gal', 'R = 25 gal', 'T = 22 gal', 'Midpoint = Undetermined', 'Piecewise-linear avg = 11/3 gal/min'],
  },
  {
    id: 'anchor-2',
    number: 2,
    section: 'riemann-lab',
    title: 'Anchor Example 2 (Original): All Four Methods & Negative-Function Sign Check',
    context:
      'Approximate $\\int_0^4 x^2\\,dx$ using $n = 4$ equal subintervals with Left, Right, Midpoint, and Trapezoid sums. Then compare with $\\int_0^4 (-x^2)\\,dx$ to see how over/under behaves below the $x$-axis.',
    steps: [
      {
        label: '1. Why is Δx = 1 here?',
        content:
          'Never assume rectangle width is $1$! Here $\\Delta x = \\frac{b - a}{n} = \\frac{4 - 0}{4} = 1$. If you chose $n = 8$, the width would become $\\frac{4-0}{8} = 0.5$. The partition endpoints are $0, 1, 2, 3, 4$.',
      },
      {
        label: '2. Compute L₄, R₄, M₄, T₄ for f(x) = x²',
        content:
          '• **Left** (inputs $0,1,2,3$): $L_4 = (0^2 + 1^2 + 2^2 + 3^2)(1) = 14$.\n• **Right** (inputs $1,2,3,4$): $R_4 = (1^2 + 2^2 + 3^2 + 4^2)(1) = 30$.\n• **Midpoint** (inputs $0.5, 1.5, 2.5, 3.5$): $M_4 = (0.25 + 2.25 + 6.25 + 12.25)(1) = 21$.\n• **Trapezoid:** $T_4 = \\frac{L_4 + R_4}{2} = \\frac{14 + 30}{2} = 22$.\n• **Exact:** $\\left.\\frac{x^3}{3}\\right|_0^4 = \\frac{64}{3} \\approx 21.333$.\nBecause $x^2$ is **increasing** ($L_4 = 14 \\le 21.333 \\le 30 = R_4$) and **concave up** ($M_4 = 21 \\le 21.333 \\le 22 = T_4$).',
      },
      {
        label: '3. Negative-function check: g(x) = -x² on [0, 4]',
        content:
          'Negating every height gives $T_4 = -22$, Exact $= -\\frac{64}{3} \\approx -21.333$, and $M_4 = -21$.\nSince $-x^2$ is **concave down**, Trapezoid ($-22$) lies **below** the exact integral ($-21.333$) on the number line (underestimate!), while Midpoint ($-21$) lies **above** it (overestimate!). "Over" ALWAYS means greater on the number line, even for negative values.',
      },
    ],
    takeaway: 'Monotonicity controls Left/Right; concavity controls Midpoint/Trapezoid—always judged numerically on the number line, even below the $x$-axis.',
    keyAnswers: ['L₄ = 14', 'R₄ = 30', 'M₄ = 21', 'T₄ = 22', 'Exact = 64/3', 'For -x²: T₄ = -22 < -64/3 < M₄ = -21'],
  },
  {
    id: 'anchor-3',
    number: 3,
    section: 'geometry',
    title: 'Anchor Example 3 (Original): Composite Geometry with Cancellation',
    context:
      'Let $f(x)$ consist of line segments from $(0,0)$ to $(2,3)$ to $(4,0)$, followed by a **lower semicircle** centered at $(6,0)$ of radius $r = 2$ from $x = 4$ to $x = 8$. Find $\\int_0^8 f(x)\\,dx$, total geometric area $\\int_0^8 |f(x)|\\,dx$, and $f_{\\text{avg}}$ on $[0, 8]$.',
    steps: [
      {
        label: '1. Read triangle dimensions directly from coordinates',
        content:
          'On $[0, 4]$, the base runs from $x = 0$ to $x = 4$ so $b = 4 - 0 = 4$. The peak is $(2, 3)$ so $h = 3 - 0 = 3$.\n$$A_{\\text{above}} = \\frac{1}{2}(4)(3) = 6$$',
      },
      {
        label: '2. Read lower semicircle radius from diameter endpoints',
        content:
          'From $x = 4$ to $x = 8$, the diameter is $8 - 4 = 4$, so the radius is $r = 2$ (center at $(6,0)$, lowest point $(6, -2)$).\n$$A_{\\text{below}} = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi(2^2) = 2\\pi \\approx 6.283$$',
      },
      {
        label: '3. Signed integral vs. total area vs. average value',
        content:
          '• **Signed integral:** $\\int_0^8 f(x)\\,dx = A_{\\text{above}} - A_{\\text{below}} = 6 - 2\\pi \\approx -0.283$. It is slightly negative because the below-axis area magnitude ($6.283$) exceeds the above-axis area magnitude ($6$).\n• **Total geometric area:** $\\int_0^8 |f(x)|\\,dx = 6 + 2\\pi \\approx 12.283$.\n• **Average value:** $f_{\\text{avg}} = \\frac{1}{8-0}\\int_0^8 f(x)\\,dx = \\frac{6 - 2\\pi}{8} \\approx -0.0354$.',
      },
    ],
    takeaway: 'Never call a negative integral a "negative geometric area": both geometric shapes have positive magnitudes ($6$ and $2\\pi$), and the integral subtracts $A_{\\text{above}} - A_{\\text{below}}$.',
    keyAnswers: ['A_above = 6', 'A_below = 2π', '∫₀⁸ f = 6 - 2π', 'Total area = 6 + 2π', 'f_avg = (6 - 2π)/8'],
  },
  {
    id: 'anchor-4',
    number: 4,
    section: 'ftc-53',
    title: 'Anchor Example 4 (Original): FTC with Supplied Antiderivative (F vs. f)',
    context:
      'Suppose $F(x) = x^3 - 2x$, so its derivative is $f(x) = F\'(x) = 3x^2 - 2$. Compute $\\int_1^3 f(x)\\,dx$ and $f_{\\text{avg}}$ on $[1, 3]$, and explain why $f(3) - f(1)$ is WRONG.',
    steps: [
      {
        label: '1. Keep F (antiderivative) and f (integrand/rate) separate',
        content:
          'The FTC says $\\int_1^3 f(x)\\,dx = \\int_1^3 F\'(x)\\,dx = F(3) - F(1)$. You plug bounds into the **antiderivative $F$**, NOT into $f$!',
      },
      {
        label: '2. Evaluate F(3) - F(1) with parentheses',
        content:
          '$F(3) = 3^3 - 2(3) = 27 - 6 = 21$.\n$F(1) = 1^3 - 2(1) = 1 - 2 = -1$.\n$$\\int_1^3 (3x^2 - 2)\\,dx = 21 - (-1) = 22$$',
      },
      {
        label: '3. Average value & why f(3) - f(1) fails',
        content:
          '• **Average value of $f$:** $f_{\\text{avg}} = \\frac{1}{3-1}(22) = 11$.\n• **Trap check:** $f(3) - f(1) = (25) - (1) = 24 \\neq 22$. Computing $f(3) - f(1)$ equals $\\int_1^3 f\'(x)\\,dx$, which has the wrong units (it measures change in the rate $f$, not accumulation of $f$)!',
      },
    ],
    takeaway: 'Check by differentiating your antiderivative: $F\'(x) = 3x^2 - 2 = f(x)$, and always subtract $F(b) - F(a)$ with parentheses around $F(a)$.',
    keyAnswers: ['∫₁³ f(x) dx = 22', 'f_avg = 11', 'Trap: f(3) - f(1) = 24 ≠ 22'],
  },
  {
    id: 'anchor-5',
    number: 5,
    section: 'ftc-53',
    title: 'Anchor Example 5 (Original): Motion with a Reversal',
    context:
      'An object moves along a straight line with velocity $v(t) = 10 - 2t\\text{ m/s}$ on $0 \\le t \\le 7\\text{ s}$ and initial position $s(0) = -3\\text{ m}$. Find initial velocity, acceleration, reversal time, displacement, total distance, final position, average velocity, average speed, and maximum position.',
    steps: [
      {
        label: '1. Read initial velocity & acceleration directly from v(t) = 10 - 2t',
        content:
          'Substitute $t = 0$: initial velocity $v(0) = 10 - 2(0) = 10\\text{ m/s}$ (the $v$-intercept on the vertical axis!).\nThe coefficient of $t$ is the slope of the velocity line: acceleration $a(t) = v\'(t) = -2\\text{ m/s}^2$.',
      },
      {
        label: '2. Solve v(t) = 0 to find the reversal (do NOT guess!)',
        content:
          'Set $10 - 2t = 0 \\implies t = 5\\text{ s}$ (inside $[0, 7]$).\nVerify sign change: for $0 \\le t < 5$, $v(t) > 0$ (moving forward); for $5 < t \\le 7$, $v(t) < 0$ (moving backward). Motion genuinely reverses at $t = 5$.',
      },
      {
        label: '3. Derive triangle bases & heights from intercepts',
        content:
          '• **Positive triangle on $[0, 5]$:** base $= 5 - 0 = 5\\text{ s}$, height $= v(0) = 10\\text{ m/s} \\implies A_+ = \\frac{1}{2}(5)(10) = 25\\text{ m}$.\n• **Negative triangle on $[5, 7]$:** base $= 7 - 5 = 2\\text{ s}$, velocity at $t=7$ is $v(7) = 10 - 14 = -4\\text{ m/s}$ so height magnitude $= 4\\text{ m/s} \\implies A_- = \\frac{1}{2}(2)(4) = 4\\text{ m}$.',
      },
      {
        label: '4. Compute all motion quantities with units',
        content:
          '• **Displacement:** $\\int_0^7 v(t)\\,dt = 25 - 4 = 21\\text{ m}$.\n• **Total distance:** $\\int_0^7 |v(t)|\\,dt = 25 + 4 = 29\\text{ m}$.\n• **Final position:** $s(7) = s(0) + 21 = -3 + 21 = 18\\text{ m}$.\n• **Average velocity:** $\\frac{21}{7} = 3\\text{ m/s}$; **Average speed:** $\\frac{29}{7} \\approx 4.143\\text{ m/s}$.\n• **Maximum position:** Compare $s(0)=-3$, $s(5) = -3 + 25 = 22\\text{ m}$, $s(7) = 18\\text{ m} \\implies$ max position is **$22\\text{ m}$ at $t = 5\\text{ s}$**.',
      },
    ],
    takeaway: 'Every number comes from an equation: $v(0)$ gives height, $v(t)=0$ gives the split point, and $s(t) = s(0) + \\int_0^t v$ gives position.',
    keyAnswers: ['v(0)=10 m/s, a=-2 m/s²', 'Zero at t=5 s', 'Disp = 21 m, Dist = 29 m', 's(7) = 18 m, Max s = 22 m at t=5', 'Avg vel = 3 m/s, Avg speed = 29/7 m/s'],
  },
  {
    id: 'anchor-6',
    number: 6,
    section: 'ftc-53',
    title: 'Anchor Example 6 (Original): Signed Net Rate vs. Nonnegative Removal Rate',
    context:
      '**Part A (Signed Net Rate):** A tank starts with $Q(0) = 20\\text{ L}$ and has signed net flow rate $Q\'(t) = 4 - t\\text{ L/min}$ on $[0, 6]$. Find net change, $Q(6)$, total activity, and max $Q$.\n**Part B (Removal Rate):** A bin holds $100\\text{ kg}$ initially. Material is removed at a nonnegative rate $R(t)\\text{ kg/hr}$ with $\\int_0^T R(t)\\,dt = 18\\text{ kg}$. Find amount removed, change in remaining amount, and final amount.',
    steps: [
      {
        label: '1. Part A — Signed net flow Q\'(t) = 4 - t',
        content:
          'Zero at $t = 4$. Before $t=4$: triangle of base $4$, height $4 \\implies +8\\text{ L}$. After $t=4$ on $[4, 6]$: triangle of base $2$, depth $2 \\implies -2\\text{ L}$.\n• **Net change:** $\\int_0^6 Q\'(t)\\,dt = 8 - 2 = 6\\text{ L}$.\n• **Final volume:** $Q(6) = 20 + 6 = 26\\text{ L}$.\n• **Total activity:** $\\int_0^6 |Q\'(t)|\\,dt = 8 + 2 = 10\\text{ L}$.\n• **Maximum volume:** $Q(4) = 20 + 8 = 28\\text{ L}$ at $t = 4\\text{ min}$.',
      },
      {
        label: '2. Part B — Nonnegative removal rate R(t) ≥ 0',
        content:
          'Because $R(t)$ is given as a **positive removal magnitude**, the rate of change of the amount *remaining* is $M\'(t) = -R(t)$.\n• **Amount removed:** $+\\int_0^T R(t)\\,dt = +18\\text{ kg}$.\n• **Change in amount remaining:** $-\\int_0^T R(t)\\,dt = -18\\text{ kg}$.\n• **Final amount remaining:** $100 - 18 = 82\\text{ kg}$.',
      },
    ],
    takeaway: 'Check the sign convention of the given rate! A positive "leak/removal rate" subtracts from the initial amount; a signed "net rate" adds directly.',
    keyAnswers: ['Net change = 6 L, Q(6) = 26 L', 'Activity = 10 L, Max Q = 28 L at t=4', 'Removed = +18 kg, Change = -18 kg, Remaining = 82 kg'],
  },
  {
    id: 'anchor-7',
    number: 7,
    section: 'properties-54',
    title: 'Anchor Example 7 (Original): Integral Algebra & Insufficient Information',
    context:
      'Given $\\int_0^2 f(x)\\,dx = 5$ and $\\int_2^5 f(x)\\,dx = -3$, compute: (a) $\\int_0^5 f(x)\\,dx$, (b) $\\int_5^0 f(x)\\,dx$, (c) $\\int_0^5 [3f(x) + 2]\\,dx$, and (d) determine whether $\\int_0^5 [f(x)]^2\\,dx$ can be found.',
    steps: [
      {
        label: '1. Interval additivity & reversed limits (a, b)',
        content:
          '• (a) $\\int_0^5 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^5 f(x)\\,dx = 5 + (-3) = 2$.\n• (b) Reversing limits flips the sign: $\\int_5^0 f(x)\\,dx = -\\int_0^5 f(x)\\,dx = -2$.',
      },
      {
        label: '2. Linearity & integrating a constant (c)',
        content:
          '$$\\int_0^5 [3f(x) + 2]\\,dx = 3\\int_0^5 f(x)\\,dx + \\int_0^5 2\\,dx = 3(2) + 2(5 - 0) = 6 + 10 = 16$$\nNotice the constant $2$ integrates to $2(5-0) = 10$, NOT $2$!',
      },
      {
        label: '3. Trap check: ∫₀⁵ [f(x)]² dx (d)',
        content:
          '**Not determined!** In general, $\\int_a^b [f(x)]^2\\,dx \\neq \\left(\\int_a^b f(x)\\,dx\\right)^2$. Two different functions with the same integral $2$ can have wildly different squared integrals.',
      },
    ],
    takeaway: 'Integrals distribute over sums, differences, and constant multiples—NEVER over products, quotients, powers, or roots.',
    keyAnswers: ['∫₀⁵ f = 2', '∫₅⁰ f = -2', '∫₀⁵ (3f+2) = 16', '∫₀⁵ f² = Not determined'],
  },
  {
    id: 'anchor-8',
    number: 8,
    section: 'properties-54',
    title: 'Anchor Example 8 (Original): Symmetry & Horizontal Translation',
    context:
      'Solve three separate 5.4 problems:\n1. $h$ is **even** and $\\int_0^3 h(x)\\,dx = 7$. Find $\\int_{-3}^3 h(x)\\,dx$ and $h_{\\text{avg}}$ on $[-3, 3]$.\n2. $k$ is **odd** and $\\int_{-2}^5 k(x)\\,dx = 9$. Find $\\int_2^5 k(x)\\,dx$.\n3. $\\int_0^4 p(u)\\,du = 9$. Find $\\int_{-3}^1 p(x+3)\\,dx$ and decide if $\\int_0^2 p(x)\\,dx$ is determined.',
    steps: [
      {
        label: '1. Even symmetry on [-3, 3]',
        content:
          'Since $h(-x) = h(x)$, the left half equals the right half: $\\int_{-3}^3 h(x)\\,dx = 2\\int_0^3 h(x)\\,dx = 14$.\nAverage value divides by interval length $3 - (-3) = 6$: $h_{\\text{avg}} = \\frac{14}{6} = \\frac{7}{3}$.',
      },
      {
        label: '2. Odd symmetry on an asymmetric interval [-2, 5]',
        content:
          'Split $[-2, 5]$ into the symmetric piece $[-2, 2]$ plus leftover $[2, 5]$:\n$$9 = \\int_{-2}^5 k(x)\\,dx = \\underbrace{\\int_{-2}^2 k(x)\\,dx}_{= 0 \\text{ (odd!)}} + \\int_2^5 k(x)\\,dx \\implies \\int_2^5 k(x)\\,dx = 9$$',
      },
      {
        label: '3. Horizontal shift u = x + 3 & half-interval trap',
        content:
          'As $x$ runs from $-3$ to $1$, $u = x + 3$ runs from $0$ to $4$ with $du = dx$. Shifting the graph left by $3$ and shifting the window left by $3$ captures the exact same region: $\\int_{-3}^1 p(x+3)\\,dx = \\int_0^4 p(u)\\,du = 9$.\nHowever, $\\int_0^2 p(x)\\,dx$ is **not determined**—knowing the integral over $[0, 4]$ does NOT mean half the interval has half the integral!',
      },
    ],
    takeaway: 'Symmetry shortcuts require symmetric limits $[-A, A]$; split asymmetric intervals to isolate the symmetric cancellation piece.',
    keyAnswers: ['1) 14 and avg = 7/3', '2) 9', '3) 9; ∫₀² p is not determined'],
  },
  {
    id: 'anchor-9',
    number: 9,
    section: 'properties-54',
    title: 'Anchor Example 9 (Original): Area Between Curves (Single Region & Switching Order)',
    context:
      '**Part A:** Find the exact area enclosed between $y = x + 2$ and $y = x^2$.\n**Part B:** Find the total area between $y = x$ and $y = x^2$ on $[-1, 2]$ (where the upper/lower curves switch!).',
    steps: [
      {
        label: '1. Part A: Intersections & Top-Minus-Bottom',
        content:
          'Set $x^2 = x + 2 \\implies x^2 - x - 2 = (x-2)(x+1) = 0 \\implies x = -1, 2$.\nTest $x = 0$: line gives $2$, parabola gives $0$, so $x + 2 \\ge x^2$ on $[-1, 2]$.\n$$A = \\int_{-1}^2 (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^2 = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{9}{2}$$',
      },
      {
        label: '2. Part B: Split where curves cross on [-1, 2]',
        content:
          'Solve $x^2 = x \\implies x = 0, 1$. Both crossings lie inside $[-1, 2]$, creating **3 subintervals**:\n• $[-1, 0]$: $x^2 \\ge x \\implies \\int_{-1}^0 (x^2 - x)\\,dx = \\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$.\n• $[0, 1]$: $x \\ge x^2 \\implies \\int_0^1 (x - x^2)\\,dx = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.\n• $[1, 2]$: $x^2 \\ge x \\implies \\int_1^2 (x^2 - x)\\,dx = \\left(\\frac{8}{3}-2\\right) - \\left(\\frac{1}{3}-\\frac{1}{2}\\right) = \\frac{5}{6}$.\nTotal area $= \\frac{5}{6} + \\frac{1}{6} + \\frac{5}{6} = \\frac{11}{6}$.',
      },
    ],
    takeaway: 'Always solve $f(x) = g(x)$ to find crossings inside $[a, b]$, test which curve is on top on EACH subinterval, and integrate $(\\text{Top} - \\text{Bottom})$.',
    keyAnswers: ['Part A: 9/2 sq units', 'Part B: 11/6 sq units (splits at x = 0 and x = 1)'],
  },
  {
    id: 'anchor-10',
    number: 10,
    section: 'properties-54',
    title: 'Anchor Example 10 (Original): Average Value vs. Average Rate of Change',
    context:
      'For $f(x) = x^2 + 1$ on $[1, 3]$, compute ALL FIVE quantities side by side: (1) $\\int_1^3 f(x)\\,dx$, (2) Average value of $f$, (3) Arithmetic mean of endpoints, (4) Average rate of change of $f$, and (5) Average value of $f\'$.',
    steps: [
      {
        label: '1. Definite Integral & Average Value of f',
        content:
          '$$\\int_1^3 (x^2 + 1)\\,dx = \\left[\\frac{x^3}{3} + x\\right]_1^3 = (9 + 3) - \\left(\\frac{1}{3} + 1\\right) = 12 - \\frac{4}{3} = \\frac{32}{3}$$\nDivide by interval length $b - a = 3 - 1 = 2$:\n$$f_{\\text{avg}} = \\frac{1}{2} \\cdot \\frac{32}{3} = \\frac{16}{3} \\approx 5.333$$',
      },
      {
        label: '2. Compare with Endpoint Mean, AROC, and Average Value of f\'',
        content:
          '• **Endpoint arithmetic mean:** $\\frac{f(1) + f(3)}{2} = \\frac{2 + 10}{2} = 6 \\neq \\frac{16}{3}$ (because $f$ is curved concave up, the endpoint average overestimates $f_{\\text{avg}}$!).\n• **Average rate of change (AROC) of $f$:** $\\frac{f(3) - f(1)}{3 - 1} = \\frac{10 - 2}{2} = 4$.\n• **Average value of $f\'$:** $\\frac{1}{3-1}\\int_1^3 2x\\,dx = \\frac{1}{2}[x^2]_1^3 = \\frac{9-1}{2} = 4$ (agrees with AROC by the FTC!).',
      },
    ],
    takeaway: 'Average value of $f$ ($16/3$) averages the **heights** of $f$; AROC of $f$ ($4$) equals the average value of the **slopes** $f\'$; endpoint mean ($6$) is only exact for straight lines.',
    keyAnswers: ['∫₁³ f = 32/3', 'f_avg = 16/3', 'Endpoint mean = 6', 'AROC of f = 4', "Avg value of f' = 4"],
  },
  {
    id: 'anchor-11',
    number: 11,
    section: 'ftc-53',
    title: 'Anchor Example 11 (Original): The Speed-Table Zero-Crossing Trap',
    context:
      'Suppose velocity changes linearly from $v(0) = 2\\text{ m/s}$ to $v(2) = -2\\text{ m/s}$ on $[0, 2]$. Find the zero crossing, signed displacement, exact total distance, and explain why taking a single trapezoid of the endpoint speeds $|v(0)|=2$ and $|v(2)|=2$ gives the WRONG distance.',
    steps: [
      {
        label: '1. Derive formula & zero crossing',
        content:
          'Slope $= \\frac{-2 - 2}{2 - 0} = -2$, so $v(t) = 2 - 2t$. Setting $2 - 2t = 0$ reveals a sign change at **$t = 1\\text{ s}$**.',
      },
      {
        label: '2. Signed displacement vs. exact total distance',
        content:
          '• **Positive triangle $[0, 1]$:** $\\frac{1}{2}(1)(2) = 1\\text{ m}$.\n• **Negative triangle $[1, 2]$:** magnitude $\\frac{1}{2}(1)(2) = 1\\text{ m}$.\n• **Displacement:** $1 - 1 = 0\\text{ m}$ (returned to start).\n• **Exact total distance:** $1 + 1 = 2\\text{ m}$.',
      },
      {
        label: '3. Expose the speed-trapezoid trap',
        content:
          'If you blindly take $|v(0)| = 2$ and $|v(2)| = 2$ and compute one trapezoid across $[0, 2]$ without splitting at $t=1$, you get $\\frac{2+2}{2}(2) = 4\\text{ m}$—**double** the true distance! Because $|v(t)|$ dips down to a V-point at $(1, 0)$, you MUST split at the zero crossing.',
      },
    ],
    takeaway: 'Whenever velocity switches sign across an interval, split at $v(t) = 0$ before computing total distance. Also remember a finite table without a model cannot guarantee you didn’t miss a reversal between observations.',
    keyAnswers: ['Zero crossing at t = 1 s', 'Displacement = 0 m', 'Exact total distance = 2 m', 'Wrong naive speed trapezoid = 4 m'],
  },
];
