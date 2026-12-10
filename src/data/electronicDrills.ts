import type { ModuleId } from '../types/study';

export type ElectronicDrillKind = 'classify' | 'step-builder' | 'rapid-choice';

export interface ClassifyRow {
  id: string;
  expression: string;
  correctCategory: string;
  explanation: string;
}

export interface StepSlot {
  label: string;
  options: string[];
  correctIndex: number;
  wrongHint: string;
}

export interface ElectronicDrill {
  id: string;
  moduleId: ModuleId;
  kind: ElectronicDrillKind;
  title: string;
  subtitle: string;
  /** For 'classify' drills */
  categories?: string[];
  rows?: ClassifyRow[];
  /** For 'step-builder' drills */
  prompt?: string;
  table?: { headers: string[]; rows: string[][] };
  slots?: StepSlot[];
  assembledLatex?: string;
  summaryNote?: string;
  /** For 'rapid-choice' drills */
  choices?: string[];
  correctIndex?: number;
  explanation?: string;
}

export const ELECTRONIC_DRILLS: ElectronicDrill[] = [
  // =========================================================================
  // UNIT 1: LIMITS, CONTINUITY & RATES OF CHANGE (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m1-1',
    moduleId: 'module-1',
    kind: 'classify',
    title: 'Limit Strategy Matcher (No Paper Needed)',
    subtitle: 'Tap the best first algebraic/analytic strategy for each limit before doing any computation.',
    categories: ['Direct Sub', 'Factor / Cancel', 'Conjugate', "L'Hôpital / Squeeze"],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$\lim_{t \to 9} \frac{9 - t}{3 - \sqrt{t}}$`,
        correctCategory: 'Conjugate',
        explanation: String.raw`Radical in denominator gives $0/0$: multiply by $(3+\sqrt{t})$ or factor $9-t=(3-\sqrt{t})(3+\sqrt{t}) \to 6$.`,
      },
      {
        id: 'r2',
        expression: String.raw`$\lim_{x \to -3} \frac{x^2 - x - 12}{x + 3}$`,
        correctCategory: 'Factor / Cancel',
        explanation: String.raw`Factors to $\frac{(x-4)(x+3)}{x+3} = x - 4 \to -7$.`,
      },
      {
        id: 'r3',
        expression: String.raw`$\lim_{x \to -4} |x + 4|$`,
        correctCategory: 'Direct Sub',
        explanation: String.raw`$|x+4|$ is continuous everywhere, so plug in directly: $|-4+4| = 0$.`,
      },
      {
        id: 'r4',
        expression: String.raw`$\lim_{x \to \pi} \frac{\sin x}{x^2 - \pi^2}$`,
        correctCategory: "L'Hôpital / Squeeze",
        explanation: String.raw`Gives $0/0$ with trig + polynomial: L'Hôpital gives $\lim_{x\to\pi}\frac{\cos x}{2x} = -\frac{1}{2\pi}$.`,
      },
    ],
  },
  {
    id: 'elec-m1-2',
    moduleId: 'module-1',
    kind: 'classify',
    title: 'Discontinuity Classifier',
    subtitle: 'Look at the behavior near $x = c$ and classify the discontinuity on screen.',
    categories: ['Continuous', 'Removable (Hole)', 'Jump', 'Infinite (VA)'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$L^- = 4,\; L^+ = 4,\; f(2) = 9$`,
        correctCategory: 'Removable (Hole)',
        explanation: String.raw`Two-sided limit exists ($4$), but $f(2) \neq 4$ — a single displaced point.`,
      },
      {
        id: 'r2',
        expression: String.raw`$L^- = -1,\; L^+ = 1,\; f(2) \text{ undefined}$`,
        correctCategory: 'Jump',
        explanation: String.raw`Finite one-sided limits disagree ($-1 \neq 1$), just like $\frac{|x-2|}{x-2}$.`,
      },
      {
        id: 'r3',
        expression: String.raw`$L^- = -\infty,\; L^+ = +\infty$`,
        correctCategory: 'Infinite (VA)',
        explanation: String.raw`Unbounded blow-up at a vertical asymptote.`,
      },
      {
        id: 'r4',
        expression: String.raw`$L^- = 3,\; L^+ = 3,\; f(1) = 3$`,
        correctCategory: 'Continuous',
        explanation: String.raw`All 3 continuity conditions hold: $f(1)$ defined, limit exists, and both equal $3$.`,
      },
    ],
  },
  {
    id: 'elec-m1-3',
    moduleId: 'module-1',
    kind: 'step-builder',
    title: 'Negative-Infinity Radical Sign Builder',
    subtitle: 'Assemble the exact logic for $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 4x}}{4x + 1}$ mentally.',
    prompt: String.raw`Why does $\lim_{x \to -\infty} \frac{\sqrt{x^2 + 4x}}{4x + 1}$ equal $-\frac{1}{4}$ instead of $+\frac{1}{4}$? Click each correct step:`,
    slots: [
      {
        label: '1. Rewrite √(x²) when x < 0',
        options: [String.raw`$\sqrt{x^2} = x$`, String.raw`$\sqrt{x^2} = -x$`, String.raw`$\sqrt{x^2} = x^2$`],
        correctIndex: 1,
        wrongHint: 'Remember $\\sqrt{x^2} = |x|$. When $x < 0$ ($x \\to -\\infty$), $|x| = -x$!',
      },
      {
        label: '2. Factor x out of numerator & denominator',
        options: [
          String.raw`$\frac{-x\sqrt{1+4/x}}{x(4+1/x)}$`,
          String.raw`$\frac{x\sqrt{1+4/x}}{x(4+1/x)}$`,
          String.raw`$\frac{\sqrt{4/x}}{1/x}$`,
        ],
        correctIndex: 0,
        wrongHint: 'Keep the minus sign from $-x$ in the numerator!',
      },
      {
        label: '3. Take x → −∞ (so 1/x → 0)',
        options: [String.raw`$+\frac{1}{4}$`, String.raw`$-\frac{1}{4}$`, String.raw`$0$`],
        correctIndex: 1,
        wrongHint: 'Canceling $x$ leaves $\\frac{-\\sqrt{1+0}}{4+0} = -\\frac{1}{4}$.',
      },
    ],
    assembledLatex: String.raw`\lim_{x\to -\infty}\frac{\sqrt{x^2+4x}}{4x+1} = \lim_{x\to -\infty}\frac{-x\sqrt{1+4/x}}{x(4+1/x)} = -\frac{1}{4}`,
    summaryNote: 'Always test the sign of numerator and denominator at $x = -1000$ to sanity-check limits at $-\\infty$!',
  },
  {
    id: 'elec-m1-4',
    moduleId: 'module-1',
    kind: 'rapid-choice',
    title: 'Instant End-Behavior Check',
    subtitle: 'Compare degrees mentally—no calculator needed.',
    prompt: String.raw`What is $\lim_{x \to \infty} \frac{x^4 - x^2 + 1}{x^5 + x^3 - x}$?`,
    choices: ['$1$', '$0$', '$\\infty$', '$-1$'],
    correctIndex: 1,
    explanation: String.raw`Denominator degree ($5$) is strictly greater than numerator degree ($4$), so the ratio shrinks to $0$.`,
  },
  {
    id: 'elec-m1-5',
    moduleId: 'module-1',
    kind: 'rapid-choice',
    title: 'Mental Symmetric Difference Quotient',
    subtitle: 'Read the two neighbors around $t = 2$ right from the table.',
    prompt: String.raw`Estimate $s'(2)$ using the symmetric difference quotient on $[1, 3]$:`,
    table: {
      headers: ['$t$ (s)', '0', '1', '2', '3', '4'],
      rows: [['$s$ (ft)', '0', '10', '32', '70', '119']],
    },
    choices: ['$38\\text{ ft/s}$', '$30\\text{ ft/s}$', '$22\\text{ ft/s}$', '$60\\text{ ft/s}$'],
    correctIndex: 1,
    explanation: String.raw`Symmetric difference quotient on $[1, 3]$: $\frac{s(3)-s(1)}{3-1} = \frac{70-10}{2} = 30\text{ ft/s}$.`,
  },

  // =========================================================================
  // UNIT 2: DIFFERENTIATION RULES & TECHNIQUES (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m2-1',
    moduleId: 'module-2',
    kind: 'classify',
    title: 'Differentiation Rule Picker',
    subtitle: 'Tap the primary rule needed to differentiate each expression cleanly.',
    categories: ['Power / Log Simplify', 'Chain Rule', 'Implicit Diff', 'Logarithmic Diff'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$y = x^{\cos x}$`,
        correctCategory: 'Logarithmic Diff',
        explanation: String.raw`Variable $x$ appears in BOTH base and exponent $\implies$ take $\ln y = \cos x\ln x$ first!`,
      },
      {
        id: 'r2',
        expression: String.raw`$x^3 + x^2 y + 4y^2 = 6$`,
        correctCategory: 'Implicit Diff',
        explanation: String.raw`$y$ is entangled implicitly; differentiate w.r.t. $x$ and attach $\frac{dy}{dx}$ to $y$-terms.`,
      },
      {
        id: 'r3',
        expression: String.raw`$y = \ln(x^2 e^x)$`,
        correctCategory: 'Power / Log Simplify',
        explanation: String.raw`Expand first to $2\ln x + x$, then differentiate effortlessly to $\frac{2}{x} + 1$!`,
      },
      {
        id: 'r4',
        expression: String.raw`$y = \arcsin(e^x)$`,
        correctCategory: 'Chain Rule',
        explanation: String.raw`Outer $\arcsin(u)$, inner $u = e^x$: $\frac{e^x}{\sqrt{1 - e^{2x}}}$.`,
      },
    ],
  },
  {
    id: 'elec-m2-2',
    moduleId: 'module-2',
    kind: 'step-builder',
    title: 'Electronic Table Chain-Rule Builder',
    subtitle: 'Click each lookup value straight from the table—zero scratch paper needed.',
    prompt: String.raw`Given $H(x) = g(f(x))$, assemble $H'(1)$ using the table below:`,
    table: {
      headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
      rows: [
        ['1', '3', '2', '4', '6'],
        ['2', '1', '8', '5', '7'],
        ['3', '7', '2', '7', '9'],
      ],
    },
    slots: [
      {
        label: '1. Chain Rule Formula',
        options: [String.raw`$g'(f(1))\cdot f'(1)$`, String.raw`$g'(1)\cdot f'(1)$`, String.raw`$f'(g(1))\cdot g'(1)$`],
        correctIndex: 0,
        wrongHint: 'Outer is $g$, inner is $f$: differentiate outer at $f(1)$, then multiply by $f\'(1)$.',
      },
      {
        label: '2. Look up inner value f(1)',
        options: ['$2$', '$3$', '$4$'],
        correctIndex: 1,
        wrongHint: 'In row $x=1$, read column $f(x)$: $f(1) = 3$.',
      },
      {
        label: "3. Multiply g'(3) · f'(1)",
        options: ['$9 \\cdot 4 = 36$', '$6 \\cdot 4 = 24$', '$5 \\cdot 6 = 30$'],
        correctIndex: 0,
        wrongHint: 'Row $x=3$ gives $g\'(3)=9$; row $x=1$ gives $f\'(1)=4$. $9 \\times 4 = 36$!',
      },
    ],
    assembledLatex: String.raw`H'(1) = g'(f(1))\cdot f'(1) = g'(3)\cdot 4 = 9\cdot 4 = 36`,
    summaryNote: 'Always look up the inner function value FIRST before reading the outer derivative row!',
  },
  {
    id: 'elec-m2-3',
    moduleId: 'module-2',
    kind: 'classify',
    title: 'Continuity vs. Differentiability Detector',
    subtitle: 'Classify each feature at $x = c$ with a single click.',
    categories: ['Cont. & Diff.', 'Cont., NOT Diff.', 'Neither Cont. nor Diff.'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`Sharp corner ($f'_-(1)=-1 \neq f'_+(1)=0$)`,
        correctCategory: 'Cont., NOT Diff.',
        explanation: 'Branches meet seamlessly (continuous), but slopes jump abruptly.',
      },
      {
        id: 'r2',
        expression: String.raw`Vertical tangent ($y = x^{1/3}$ at $x = 0$)`,
        correctCategory: 'Cont., NOT Diff.',
        explanation: 'Continuous everywhere, but slope blows up to $+\\infty$ at $x=0$.',
      },
      {
        id: 'r3',
        expression: String.raw`Removable hole ($L^- = L^+ \neq f(c)$)`,
        correctCategory: 'Neither Cont. nor Diff.',
        explanation: 'Discontinuity immediately destroys differentiability.',
      },
      {
        id: 'r4',
        expression: String.raw`Smooth polynomial $x^3 - 3x + 1$ at $x = 1$`,
        correctCategory: 'Cont. & Diff.',
        explanation: 'Every polynomial is continuous and differentiable for all real $x$.',
      },
    ],
  },
  {
    id: 'elec-m2-4',
    moduleId: 'module-2',
    kind: 'rapid-choice',
    title: 'Exponential Base-2 Trap Check',
    subtitle: 'Spot the missing $\\ln 2$ factor immediately.',
    prompt: String.raw`What is $\frac{d}{dt}\left(2^{-t^2}\right)$?`,
    choices: [
      String.raw`$-2t \cdot 2^{-t^2}$`,
      String.raw`$(-2t\ln 2)\,2^{-t^2}$`,
      String.raw`$-t^2 \cdot 2^{-t^2 - 1}$`,
      String.raw`$(\ln 2)\,2^{-t^2}$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Use $\frac{d}{dt}(a^u) = (\ln a)\,a^u u'$ with $a = 2$ and $u = -t^2 \implies u' = -2t$.`,
  },
  {
    id: 'elec-m2-5',
    moduleId: 'module-2',
    kind: 'rapid-choice',
    title: 'Quick Quotient Simplification Recognition',
    subtitle: 'Recognize the Pythagorean identity shortcut.',
    prompt: String.raw`When differentiating $y = \frac{\sin x}{1 + \cos x}$, the Quotient Rule numerator $\cos x(1 + \cos x) + \sin^2 x$ simplifies to:`,
    choices: [
      String.raw`$1 + \cos x$, giving $y' = \frac{1}{1 + \cos x}$`,
      String.raw`$\cos x$, giving $y' = \frac{\cos x}{(1 + \cos x)^2}$`,
      String.raw`$1 - \cos x$, giving $y' = \frac{1}{1 - \cos x}$`,
      String.raw`$2\cos x$, giving $y' = \frac{2\cos x}{(1+\cos x)^2}$`,
    ],
    correctIndex: 0,
    explanation: String.raw`$\cos x + \cos^2 x + \sin^2 x = \cos x + 1$, which cancels one factor of $(1+\cos x)$ in the denominator!`,
  },

  // =========================================================================
  // UNIT 3: MOTION & RELATED RATES (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m3-1',
    moduleId: 'module-3',
    kind: 'classify',
    title: 'Speeding Up vs. Slowing Down Sign Clicker',
    subtitle: 'Compare the signs of velocity $v(t)$ and acceleration $a(t)$ mentally.',
    categories: ['Speeding Up', 'Slowing Down', 'Instantaneously at Rest'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$v(3) = -9\text{ m/s},\quad a(3) = -6\text{ m/s}^2$`,
        correctCategory: 'Speeding Up',
        explanation: 'Both $v$ and $a$ are NEGATIVE (same sign) $\\implies$ speeding up in the negative direction!',
      },
      {
        id: 'r2',
        expression: String.raw`$v(1) = +15\text{ m/s},\quad a(1) = -18\text{ m/s}^2$`,
        correctCategory: 'Slowing Down',
        explanation: '$v > 0$ and $a < 0$ (opposite signs) $\\implies$ slowing down.',
      },
      {
        id: 'r3',
        expression: String.raw`$v(5) = -9\text{ m/s},\quad a(5) = +6\text{ m/s}^2$`,
        correctCategory: 'Slowing Down',
        explanation: '$v < 0$ and $a > 0$ (opposite signs) $\\implies$ slowing down.',
      },
      {
        id: 'r4',
        expression: String.raw`$v(2) = 0\text{ m/s},\quad a(2) = -12\text{ m/s}^2$`,
        correctCategory: 'Instantaneously at Rest',
        explanation: 'Whenever $v(t) = 0$, the particle is instantaneously at rest (changing direction here).',
      },
    ],
  },
  {
    id: 'elec-m3-2',
    moduleId: 'module-3',
    kind: 'step-builder',
    title: 'Related Rates Blueprint: Two Moving Ships',
    subtitle: 'Build the exact signs and derivative equation for Packet #21 without touching paper.',
    prompt: String.raw`Ship A starts $150\text{ km}$ west of Ship B and travels **east** at $35\text{ km/h}$. Ship B travels **north** at $25\text{ km/h}$. At 4:00 PM ($t=4$), assemble the related rates setup:`,
    slots: [
      {
        label: '1. Sign of dx/dt (horizontal gap x shrinking)',
        options: [String.raw`$\frac{dx}{dt} = +35$`, String.raw`$\frac{dx}{dt} = -35$`, String.raw`$\frac{dx}{dt} = 0$`],
        correctIndex: 1,
        wrongHint: 'Ship A is moving TOWARD the north-south axis, so horizontal gap $x = 150 - 35t$ is decreasing!',
      },
      {
        label: '2. Relate D, x, y & differentiate w.r.t. t',
        options: [
          String.raw`$D\frac{dD}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$`,
          String.raw`$\frac{dD}{dt} = \frac{dx}{dt} + \frac{dy}{dt}$`,
          String.raw`$D^2\frac{dD}{dt} = x^2\frac{dx}{dt} + y^2\frac{dy}{dt}$`,
        ],
        correctIndex: 0,
        wrongHint: 'Differentiating $D^2 = x^2 + y^2$ gives $2D\\,D\' = 2x\\,x\' + 2y\\,y\'$, then divide by $2$.',
      },
      {
        label: '3. Snapshot values at 4:00 PM (t = 4)',
        options: [
          String.raw`$x = 10,\; y = 100$`,
          String.raw`$x = 140,\; y = 100$`,
          String.raw`$x = 150,\; y = 25$`,
        ],
        correctIndex: 0,
        wrongHint: 'After 4 hours, Ship A covered $35(4)=140\\text{ km}$, leaving $x = 150 - 140 = 10\\text{ km}$.',
      },
    ],
    assembledLatex: String.raw`\frac{dD}{dt} = \frac{10(-35) + 100(25)}{\sqrt{10^2 + 100^2}} = \frac{2150}{\sqrt{10100}} \approx 21.39\text{ km/h}`,
    summaryNote: 'Notice how the built-in Electronic Calculator can compute $2150 / \\sqrt{10100}$ in 2 seconds!',
  },
  {
    id: 'elec-m3-3',
    moduleId: 'module-3',
    kind: 'classify',
    title: 'Related Rates Geometry Matcher',
    subtitle: 'Match each classic scenario to the exact geometric relation you differentiate.',
    categories: ['Pythagorean Theorem', 'Similar Triangles', 'Sphere Surface Area', 'Cone Volume'],
    rows: [
      {
        id: 'r1',
        expression: 'Person walking away from a 15-ft streetlight (shadow length)',
        correctCategory: 'Similar Triangles',
        explanation: String.raw`$\frac{s}{6} = \frac{x+s}{15} \implies s = \frac{2}{3}x$ (independent of distance $x$!).`,
      },
      {
        id: 'r2',
        expression: 'Snowball melting so surface area decreases at $1\\text{ cm}^2/\\text{min}$',
        correctCategory: 'Sphere Surface Area',
        explanation: String.raw`$S = \pi D^2 \implies \frac{dS}{dt} = 2\pi D\frac{dD}{dt}$.`,
      },
      {
        id: 'r3',
        expression: 'Ladder sliding down a vertical wall / two ships at right angles',
        correctCategory: 'Pythagorean Theorem',
        explanation: String.raw`$x^2 + y^2 = L^2$ (constant $L \implies L' = 0$) or $x^2 + y^2 = D^2$.`,
      },
      {
        id: 'r4',
        expression: 'Water draining from an inverted conical tank',
        correctCategory: 'Cone Volume',
        explanation: String.raw`$V = \frac{1}{3}\pi r^2 h$ (use similar triangles to eliminate $r$ in terms of $h$ first!).`,
      },
    ],
  },
  {
    id: 'elec-m3-4',
    moduleId: 'module-3',
    kind: 'rapid-choice',
    title: 'Golden Rule of Related Rates Substitution',
    subtitle: 'Avoid the #1 mistake on related rates exams.',
    prompt: 'When solving a Related Rates problem, which quantity MAY be plugged in **before** differentiating with respect to $t$?',
    choices: [
      'The snapshot radius $D = 10\\text{ cm}$ of a melting snowball',
      'The fixed height $15\\text{ ft}$ of a streetlight pole',
      'The person’s distance $x = 40\\text{ ft}$ from the pole',
      'The time $t = 4$ hours after noon',
    ],
    correctIndex: 1,
    explanation: 'ONLY true geometric constants (like a rigid 15-ft pole or a 20-ft ladder) can be substituted before differentiating. Every changing variable must stay a symbol until AFTER taking $\\frac{d}{dt}$!',
  },
  {
    id: 'elec-m3-5',
    moduleId: 'module-3',
    kind: 'rapid-choice',
    title: 'Projectile Symmetry Shortcut',
    subtitle: 'Answer mentally using vertical launch symmetry.',
    prompt: String.raw`A projectile launched straight upward from the ground at $+58\text{ m/s}$ ($H(t) = 58t - 0.83t^2$) returns to the ground at $t \approx 69.88\text{ s}$. What is its **impact velocity**?`,
    choices: ['$0\\text{ m/s}$', '$+58\\text{ m/s}$', '$-58\\text{ m/s}$', '$-29\\text{ m/s}$'],
    correctIndex: 2,
    explanation: 'With constant gravity and no air resistance, impact speed equals launch speed with reversed direction: $-58\\text{ m/s}$!',
  },

  // =========================================================================
  // UNIT 4: CURVE SKETCHING, EXTREMA & MVT (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m4-1',
    moduleId: 'module-4',
    kind: 'classify',
    title: "Reading the Graph of f'(x) Instantly",
    subtitle: 'You are looking at the graph of $f\'(x)$ (NOT $f$). Tap what each feature tells you about $f(x)$.',
    categories: ['f Local Max', 'f Local Min', 'f Inflection Point', 'f Concave Up'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$f'$ crosses the $x$-axis from $+$ to $-$`,
        correctCategory: 'f Local Max',
        explanation: String.raw`$f$ switches from increasing ($f'>0$) to decreasing ($f'<0$) $\implies$ local max.`,
      },
      {
        id: 'r2',
        expression: String.raw`$f'$ crosses the $x$-axis from $-$ to $+$`,
        correctCategory: 'f Local Min',
        explanation: String.raw`$f$ switches from decreasing to increasing $\implies$ local min.`,
      },
      {
        id: 'r3',
        expression: String.raw`$f'$ is rising (increasing) on $(a, b)$`,
        correctCategory: 'f Concave Up',
        explanation: String.raw`$f'$ rising means $f'' > 0$, so $f$ is concave up.`,
      },
      {
        id: 'r4',
        expression: String.raw`$f'$ has a local peak or valley at $x = c$`,
        correctCategory: 'f Inflection Point',
        explanation: String.raw`Where $f'$ turns around, $f''$ changes sign $\implies$ inflection point on $f$!`,
      },
    ],
  },
  {
    id: 'elec-m4-2',
    moduleId: 'module-4',
    kind: 'classify',
    title: 'Does the Mean Value Theorem Apply?',
    subtitle: 'Check Continuity on $[a, b]$ AND Differentiability on $(a, b)$ mentally.',
    categories: ['MVT Applies', 'Fails Continuity', 'Fails Differentiability'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$f(x) = x^3 + x - 1$ on $[0, 2]$`,
        correctCategory: 'MVT Applies',
        explanation: 'Polynomials are continuous and differentiable everywhere.',
      },
      {
        id: 'r2',
        expression: String.raw`$f(x) = |x - 1|$ on $[0, 3]$`,
        correctCategory: 'Fails Differentiability',
        explanation: 'Continuous on $[0, 3]$, but has a sharp corner at $x = 1 \\in (0, 3)$.',
      },
      {
        id: 'r3',
        expression: String.raw`$f(x) = \frac{1}{x - 2}$ on $[0, 4]$`,
        correctCategory: 'Fails Continuity',
        explanation: 'Vertical asymptote at $x = 2 \\in [0, 4]$.',
      },
      {
        id: 'r4',
        expression: String.raw`$f(x) = \sqrt{x}$ on $[0, 4]$`,
        correctCategory: 'MVT Applies',
        explanation: 'Continuous on $[0, 4]$ and differentiable on the OPEN interval $(0, 4)$ (vertical tangent is only at endpoint $0$)!',
      },
    ],
  },
  {
    id: 'elec-m4-3',
    moduleId: 'module-4',
    kind: 'step-builder',
    title: 'Closed Interval Method (Candidates Test) Builder',
    subtitle: 'Find absolute extrema of $f(x) = x^3 - 3x + 1$ on $[0, 3]$ right on screen.',
    prompt: String.raw`Click each valid step for finding absolute extrema of $f(x) = x^3 - 3x + 1$ on $[0, 3]$:`,
    slots: [
      {
        label: '1. Solve f′(x) = 3x² − 3 = 0',
        options: ['$x = \\pm 1$', '$x = 0, 3$', '$x = \\pm 3$'],
        correctIndex: 0,
        wrongHint: 'Factor $3(x^2 - 1) = 3(x-1)(x+1) = 0 \\implies x = -1, 1$.',
      },
      {
        label: '2. Keep ONLY valid candidates in [0, 3]',
        options: ['$x = -1, 0, 1, 3$', '$x = 0, 1, 3$', '$x = 1$ only'],
        correctIndex: 1,
        wrongHint: 'Discard $x = -1$ (outside $[0, 3]$) and ALWAYS include endpoints $0$ and $3$!',
      },
      {
        label: '3. Compare f(0)=1, f(1)=−1, f(3)=19',
        options: [
          'Abs Max $= 19$ (at $3$), Abs Min $= -1$ (at $1$)',
          'Abs Max $= 1$ (at $0$), Abs Min $= -1$ (at $1$)',
          'Abs Max $= 19$ (at $3$), Abs Min $= 1$ (at $0$)',
        ],
        correctIndex: 0,
        wrongHint: 'Largest $y$-value is $19$; smallest $y$-value is $-1$.',
      },
    ],
    assembledLatex: String.raw`\text{Candidates } \{0, 1, 3\} \implies f(0)=1,\; f(1)=-1\text{ (min)},\; f(3)=19\text{ (max)}`,
    summaryNote: 'Always throw out critical numbers outside $[a, b]$, and NEVER forget to test endpoints!',
  },
  {
    id: 'elec-m4-4',
    moduleId: 'module-4',
    kind: 'rapid-choice',
    title: 'Second Derivative Test Quick Call',
    subtitle: 'Visualize the cup shape mentally.',
    prompt: String.raw`Suppose $f'(4) = 0$ and $f''(4) = -5$. What happens at $x = 4$?`,
    choices: [
      'Local minimum (concave up cup)',
      'Local maximum (concave down cap)',
      'Inflection point',
      'Test is inconclusive',
    ],
    correctIndex: 1,
    explanation: String.raw`$f'(4) = 0$ means horizontal tangent, and $f''(4) < 0$ means concave down ($\cap$) $\implies$ local maximum!`,
  },
  {
    id: 'elec-m4-5',
    moduleId: 'module-4',
    kind: 'rapid-choice',
    title: 'Inflection Point Trap Check',
    subtitle: 'Does $f\'\'(c) = 0$ guarantee an inflection point?',
    prompt: String.raw`For $f(x) = x^4$, we have $f''(x) = 12x^2$, so $f''(0) = 0$. Does $f$ have an inflection point at $x = 0$?`,
    choices: [
      'Yes, because $f\'\'(0) = 0$.',
      'No, because $f\'\'(x) = 12x^2 \ge 0$ never changes sign across $x = 0$.',
      'Yes, because $f\'(0) = 0$ as well.',
      'Cannot be determined without $f\'\'\'(0)$.',
    ],
    correctIndex: 1,
    explanation: 'An inflection point requires $f\'\'$ to **change sign**. Since $12x^2 > 0$ on both sides of $0$, $x^4$ stays concave up everywhere!',
  },

  // =========================================================================
  // UNIT 5: APPLIED OPTIMIZATION (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m5-1',
    moduleId: 'module-5',
    kind: 'classify',
    title: 'Objective vs. Constraint Sorter',
    subtitle: 'Identify whether each equation is the PRIMARY (objective to optimize) or SECONDARY (fixed constraint).',
    categories: ['Primary (Objective)', 'Secondary (Constraint)'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$x^2 h = 32{,}000\text{ cm}^3$ (box must hold fixed volume)`,
        correctCategory: 'Secondary (Constraint)',
        explanation: 'Fixed volume is the constraint used to solve $h = \\frac{32{,}000}{x^2}$.',
      },
      {
        id: 'r2',
        expression: String.raw`$S = x^2 + 4xh$ (minimize cardboard material)`,
        correctCategory: 'Primary (Objective)',
        explanation: 'Surface area is what we differentiate and minimize!',
      },
      {
        id: 'r3',
        expression: String.raw`$A = (w - 2)(h - 3)$ (maximize printed poster area)`,
        correctCategory: 'Primary (Objective)',
        explanation: 'Printed area inside the margins is the quantity being maximized.',
      },
      {
        id: 'r4',
        expression: String.raw`$wh = 180\text{ in}^2$ (total poster area is fixed)`,
        correctCategory: 'Secondary (Constraint)',
        explanation: 'Total area $180$ links $h = 180/w$ so $A(w)$ becomes a 1-variable function.',
      },
    ],
  },
  {
    id: 'elec-m5-2',
    moduleId: 'module-5',
    kind: 'step-builder',
    title: 'Printed Poster Electronic Optimizer (Packet #26)',
    subtitle: 'Assemble the exact optimization setup without algebra errors.',
    prompt: String.raw`A poster has fixed total area $180\text{ in}^2$, with $1\text{-in}$ margins on both sides and bottom, and a $2\text{-in}$ margin at the top. Build the optimization plan:`,
    slots: [
      {
        label: '1. Printed dimensions from overall (w, h)',
        options: [String.raw`$(w - 2)(h - 3)$`, String.raw`$(w - 1)(h - 2)$`, String.raw`$(w - 2)(h - 2)$`],
        correctIndex: 0,
        wrongHint: 'Two $1$-in side margins subtract $2$ from width; $2$-in top + $1$-in bottom subtract $3$ from height!',
      },
      {
        label: '2. Feasible domain for width w',
        options: [String.raw`$w > 0$`, String.raw`$2 < w < 60$`, String.raw`$w > 180$`],
        correctIndex: 1,
        wrongHint: 'Need $w - 2 > 0$ ($w > 2$) AND $h - 3 = \\frac{180}{w} - 3 > 0$ ($w < 60$).',
      },
      {
        label: '3. Verify max using A″(w) = −720/w³',
        options: [
          String.raw`$A''(w) < 0$ for all $w > 0 \implies$ global max`,
          String.raw`$A''(w) > 0 \implies$ global min`,
          String.raw`Need endpoints $w = 0$ and $w = \infty$`,
        ],
        correctIndex: 0,
        wrongHint: 'Concave down everywhere on $(2, 60)$ guarantees the unique critical point $w = 2\\sqrt{30}$ is the global max!',
      },
    ],
    assembledLatex: String.raw`A(w) = (w-2)\left(\frac{180}{w}-3\right) \implies A'(w) = -3 + \frac{360}{w^2} = 0 \implies w = 2\sqrt{30} \approx 10.95\text{ in}`,
    summaryNote: 'Notice how every optimization problem boils down to 3 crisp steps: Objective + Constraint, Domain, and Derivative Verification.',
  },
  {
    id: 'elec-m5-3',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'Open-Top vs. Closed-Top Box Formula Check',
    subtitle: 'Catch the single-character change that shifts the whole answer.',
    prompt: String.raw`For a **closed-top** square-base box of base $x$ and height $h$, how does the surface area equation differ from an **open-top** box?`,
    choices: [
      String.raw`Closed-top has $S = 2x^2 + 4xh$ instead of $x^2 + 4xh$ (and optimal shape becomes a cube!).`,
      String.raw`Closed-top has $S = x^2 + 6xh$.`,
      String.raw`Both have the same optimal dimensions $x = 40, h = 20$.`,
      String.raw`Closed-top changes the volume formula to $V = 2x^2 h$.`,
    ],
    correctIndex: 0,
    explanation: 'Adding a lid adds a second $x^2$ face, changing $x^2 + 4xh$ to $2x^2 + 4xh$ (which makes the optimal closed box a cube, $h = x$, whereas open-top gives $h = x/2$)!',
  },
  {
    id: 'elec-m5-4',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'Barn-Wall Pasture Quick Intuition',
    subtitle: 'Solve mentally using the 50/50 fencing rule.',
    prompt: 'A farmer has $200\\text{ ft}$ of fence for 3 sides of a rectangle against a straight barn wall ($2x + y = 200$). What dimensions maximize area?',
    choices: [
      '$x = 50\\text{ ft},\\; y = 100\\text{ ft}$ (Area $= 5{,}000\\text{ ft}^2$)',
      '$x = 66.7\\text{ ft},\\; y = 66.7\\text{ ft}$ (Area $= 4{,}444\\text{ ft}^2$)',
      '$x = 40\\text{ ft},\\; y = 120\\text{ ft}$ (Area $= 4{,}800\\text{ ft}^2$)',
      '$x = 25\\text{ ft},\\; y = 150\\text{ ft}$ (Area $= 3{,}750\\text{ ft}^2$)',
    ],
    correctIndex: 0,
    explanation: 'Put HALF the fence ($100\\text{ ft}$) parallel to the barn ($y=100$) and split the other half between the two perpendicular sides ($x=50$): $A\'(x)=200-4x=0 \\implies x=50$.',
  },
  {
    id: 'elec-m5-5',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'AP Justification Check for Open-Interval Extrema',
    subtitle: 'Know what earns the full justification point on exams.',
    prompt: 'On an open domain $x \\in (0, \\infty)$, you find a single critical number $x = 40$ where $S\'(40) = 0$. What proves $x = 40$ gives the **absolute minimum**?',
    choices: [
      'Showing $S(40) > 0$',
      'Showing $S\'(x) < 0$ for all $x \\in (0, 40)$ and $S\'(x) > 0$ for all $x \\in (40, \\infty)$ (or $S\'\'(x) > 0$ for all $x > 0$)',
      'Checking $S(39) > S(40)$ and $S(41) > S(40)$ only',
      'Plugging in $x = 0$ and $x = \\infty$',
    ],
    correctIndex: 1,
    explanation: 'A global sign change on the ENTIRE domain (or $S\'\'(x) > 0$ everywhere on $(0,\\infty)$) proves the local min is also the absolute min!',
  },

  // =========================================================================
  // UNIT 6: INTEGRATION & RIEMANN SUMS (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m6-1',
    moduleId: 'module-6',
    kind: 'classify',
    title: 'Riemann Sum Over/Under Instant Classifier',
    subtitle: 'Decide Overestimate vs. Underestimate on the number line—works above OR below the $x$-axis!',
    categories: ['Overestimate', 'Underestimate'],
    rows: [
      {
        id: 'r1',
        expression: 'Left sum on an **increasing** function',
        correctCategory: 'Underestimate',
        explanation: 'Increasing $\\implies L_n \\le \\int f \\le R_n$.',
      },
      {
        id: 'r2',
        expression: 'Left sum on a **decreasing** function',
        correctCategory: 'Overestimate',
        explanation: 'Decreasing $\\implies R_n \\le \\int f \\le L_n$.',
      },
      {
        id: 'r3',
        expression: 'Trapezoid sum on a **concave-up** function (even if $f < 0$!)',
        correctCategory: 'Overestimate',
        explanation: 'Concave up $\\implies M_n \\le \\int f \\le T_n$ numerically on the number line.',
      },
      {
        id: 'r4',
        expression: 'Midpoint sum on a **concave-down** function',
        correctCategory: 'Overestimate',
        explanation: 'Concave down $\\implies T_n \\le \\int f \\le M_n$.',
      },
    ],
  },
  {
    id: 'elec-m6-2',
    moduleId: 'module-6',
    kind: 'step-builder',
    title: 'Integral Properties Mental Chain (Packet #27)',
    subtitle: 'Solve $\\int_1^3 f(t)\\,dt$ electronically with zero scratch paper.',
    prompt: String.raw`Given $\int_0^1 f(t)\,dt = 2$, $\int_0^4 f(t)\,dt = -6$, and $\int_3^4 f(t)\,dt = 1$, build $\int_1^3 f(t)\,dt$:`,
    slots: [
      {
        label: '1. Split [0, 4] into 3 adjacent pieces',
        options: [
          String.raw`$\int_0^4 f = \int_0^1 f + \int_1^3 f + \int_3^4 f$`,
          String.raw`$\int_0^4 f = \int_0^1 f \cdot \int_1^3 f \cdot \int_3^4 f$`,
          String.raw`$\int_1^3 f = \int_0^4 f + \int_0^1 f + \int_3^4 f$`,
        ],
        correctIndex: 0,
        wrongHint: 'Add consecutive intervals along the number line: $[0,1] + [1,3] + [3,4] = [0,4]$.',
      },
      {
        label: '2. Plug in known numbers',
        options: [
          String.raw`$-6 = 2 + \int_1^3 f + 1$`,
          String.raw`$2 = -6 + \int_1^3 f + 1$`,
          String.raw`$-6 = 2 - \int_1^3 f - 1$`,
        ],
        correctIndex: 0,
        wrongHint: 'Substitute $\\int_0^4 f = -6$, $\\int_0^1 f = 2$, and $\\int_3^4 f = 1$.',
      },
      {
        label: '3. Isolate ∫₁³ f(t) dt',
        options: ['$-9$', '$-3$', '$+9$'],
        correctIndex: 0,
        wrongHint: '$-6 - 2 - 1 = -9$!',
      },
    ],
    assembledLatex: String.raw`\int_1^3 f(t)\,dt = -6 - 2 - 1 = -9`,
    summaryNote: 'Visualize intervals as arrows on a number line—it eliminates sign errors every time!',
  },
  {
    id: 'elec-m6-3',
    moduleId: 'module-6',
    kind: 'classify',
    title: 'Average Value vs. Average Rate of Change Sort',
    subtitle: 'Distinguish which formula matches each phrasing on the final exam.',
    categories: ['Average Value of f', 'Average Rate of Change of f'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$\frac{1}{b-a}\int_a^b f(x)\,dx$`,
        correctCategory: 'Average Value of f',
        explanation: 'Dividing the integral of $f$ by $(b-a)$ gives the average height of $f$.',
      },
      {
        id: 'r2',
        expression: String.raw`$\frac{f(b) - f(a)}{b - a}$`,
        correctCategory: 'Average Rate of Change of f',
        explanation: 'Secant slope of $f$ over $[a, b]$.',
      },
      {
        id: 'r3',
        expression: String.raw`$\frac{1}{b-a}\int_a^b f'(x)\,dx$`,
        correctCategory: 'Average Rate of Change of f',
        explanation: String.raw`By FTC, $\frac{1}{b-a}[f(b)-f(a)]$ equals the AROC of $f$!`,
      },
      {
        id: 'r4',
        expression: 'Same units as $f(x)$ itself (e.g., $^\\circ\\text{F}$ for temperature $T(t)$)',
        correctCategory: 'Average Value of f',
        explanation: 'AROC has units of $f$ PER unit $x$; Average Value keeps the units of $f$.',
      },
    ],
  },
  {
    id: 'elec-m6-4',
    moduleId: 'module-6',
    kind: 'rapid-choice',
    title: 'Mental Geometric Integral (Packet #28)',
    subtitle: 'Combine three shapes in your head.',
    prompt: String.raw`A graph $g(x)$ has an above-axis triangle of area $4$ on $[0, 2]$, a **lower semicircle** of radius $2$ on $[2, 6]$, and an above-axis triangle of area $0.5$ on $[6, 7]$. What is $\int_0^7 g(x)\,dx$?`,
    choices: [
      String.raw`$4.5 + 2\pi$`,
      String.raw`$4.5 - 2\pi$`,
      String.raw`$4.5 - 4\pi$`,
      String.raw`$3.5 - 2\pi$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Lower semicircle of radius $2$ has area $\frac{1}{2}\pi(2^2) = 2\pi$ BELOW the axis $\implies 4 - 2\pi + 0.5 = 4.5 - 2\pi$.`,
  },
  {
    id: 'elec-m6-5',
    moduleId: 'module-6',
    kind: 'rapid-choice',
    title: 'Unequal-Width Table Sanity Check',
    subtitle: 'Spot the common table mistake without computing.',
    prompt: 'A rate table has readings at $t = 0, 1, 3, 6$ minutes. Why is pulling out a single common width $\\Delta t = 2$ WRONG for a Riemann sum?',
    choices: [
      'Because the 3 subintervals have unequal widths $\\Delta t = 1, 2, 3$ — each term must multiply by its own width!',
      'Because there are 4 subintervals instead of 3.',
      'Because Riemann sums only work for formulas, not tables.',
      'Because $\\Delta t$ should be $6 / 4 = 1.5$.',
    ],
    correctIndex: 0,
    explanation: 'You can only factor out $\\Delta t$ when all subintervals have EQUAL width. For unequal spacing $[0,1], [1,3], [3,6]$, multiply each slice by its own width ($1, 2, 3$).',
  },
];

export function getElectronicDrillsForModule(moduleId: ModuleId): ElectronicDrill[] {
  return ELECTRONIC_DRILLS.filter((d) => d.moduleId === moduleId);
}
