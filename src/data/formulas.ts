import type { FormulaItem } from '../types/study';

export const FORMULA_CATEGORIES = [
  'Limits & Continuity',
  'Basic Derivative Rules',
  'Trig & Inverse Trig',
  'Exponential & Logarithmic',
  'Motion & Related Rates',
  'Extrema, Concavity & MVT',
  'Optimization Strategy',
  'Integration & Riemann Sums',
] as const;

export const FORMULAS: FormulaItem[] = [
  // Limits & Continuity
  {
    id: 'lim-def',
    category: 'Limits & Continuity',
    name: 'Two-Sided Limit Existence',
    formula: '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L',
    notes: 'A limit depends only on behavior near $c$, never on $f(c)$ itself.',
    tags: ['limit', 'one-sided', 'dne'],
  },
  {
    id: 'cont-3part',
    category: 'Limits & Continuity',
    name: '3-Part Definition of Continuity at x = c',
    formula: '1)\\; f(c) \\text{ defined}, \\quad 2)\\; \\lim_{x \\to c} f(x) \\text{ exists}, \\quad 3)\\; \\lim_{x \\to c} f(x) = f(c)',
    notes: 'Left-continuous: $\\lim_{x\\to c^-} f(x) = f(c)$. Right-continuous: $\\lim_{x\\to c^+} f(x) = f(c)$.',
    tags: ['continuity', 'discontinuity', 'removable', 'jump'],
  },
  {
    id: 'lhopital',
    category: 'Limits & Continuity',
    name: "L'Hôpital's Rule",
    formula: '\\text{If } \\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\frac{0}{0} \\text{ or } \\frac{\\pm\\infty}{\\pm\\infty}, \\quad \\text{then } \\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f\'(x)}{g\'(x)}',
    notes: 'Always verify indeterminate form first! Differentiate numerator and denominator separately (NOT Quotient Rule).',
    tags: ['lhopital', 'indeterminate', 'infinity'],
  },
  {
    id: 'aroc-iroc',
    category: 'Limits & Continuity',
    name: 'Average vs. Instantaneous Rate of Change',
    formula: '\\text{AROC} = \\frac{f(b)-f(a)}{b-a}, \\qquad f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}',
    notes: 'AROC is the secant slope; IROC is the tangent slope at $x=a$.',
    tags: ['secant', 'tangent', 'rate', 'derivative definition'],
  },
  {
    id: 'abs-limit',
    category: 'Limits & Continuity',
    name: 'Classic Jump Limit (Absolute Value)',
    formula: '\\lim_{x \\to a^+} \\frac{|x-a|}{x-a} = +1, \\qquad \\lim_{x \\to a^-} \\frac{|x-a|}{x-a} = -1',
    notes: 'Two-sided limit does not exist (jump of 2).',
    tags: ['absolute value', 'jump', 'dne'],
  },

  // Basic Derivative Rules
  {
    id: 'power-rule',
    category: 'Basic Derivative Rules',
    name: 'Power Rule',
    formula: '\\frac{d}{dx}\\left(x^n\\right) = n x^{n-1}',
    notes: 'Rewrite radicals and denominators as fractional/negative powers first (e.g., $\\frac{1}{\\sqrt{x}} = x^{-1/2}$).',
    tags: ['power', 'polynomial', 'radical'],
  },
  {
    id: 'product-rule',
    category: 'Basic Derivative Rules',
    name: 'Product Rule',
    formula: '\\frac{d}{dx}[f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)',
    notes: 'Derivative of first times second, plus first times derivative of second.',
    tags: ['product'],
  },
  {
    id: 'quotient-rule',
    category: 'Basic Derivative Rules',
    name: 'Quotient Rule',
    formula: '\\frac{d}{dx}\\left[\\frac{f(x)}{g(x)}\\right] = \\frac{f\'(x)g(x) - f(x)g\'(x)}{[g(x)]^2}',
    notes: '"Low d-High minus High d-Low, all over Low squared."',
    tags: ['quotient', 'fraction'],
  },
  {
    id: 'chain-rule',
    category: 'Basic Derivative Rules',
    name: 'Chain Rule',
    formula: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)',
    notes: 'Differentiate the outer function evaluated at the inner function, then multiply by the derivative of the inner function.',
    tags: ['chain', 'composite', 'table'],
  },
  {
    id: 'tangent-line',
    category: 'Basic Derivative Rules',
    name: 'Tangent Line Equation at (a, f(a))',
    formula: 'y - f(a) = f\'(a)(x - a)',
    notes: 'You need two ingredients: the point $(a, f(a))$ and the slope $m = f\'(a)$.',
    tags: ['tangent', 'linearization'],
  },
  {
    id: 'implicit-log',
    category: 'Basic Derivative Rules',
    name: 'Implicit & Logarithmic Differentiation',
    formula: '\\frac{d}{dx}[g(y)] = g\'(y)\\frac{dy}{dx}, \\qquad y = f(x)^{g(x)} \\implies \\ln y = g(x)\\ln f(x)',
    notes: 'Use logarithmic differentiation whenever BOTH the base and exponent contain $x$.',
    tags: ['implicit', 'logarithmic', 'dy/dx'],
  },

  // Trig & Inverse Trig
  {
    id: 'trig-basic',
    category: 'Trig & Inverse Trig',
    name: 'Six Trigonometric Derivatives',
    formula: '\\begin{aligned}(\\sin x)\' &= \\cos x & (\\cos x)\' &= -\\sin x \\\\ (\\tan x)\' &= \\sec^2 x & (\\cot x)\' &= -\\csc^2 x \\\\ (\\sec x)\' &= \\sec x\\tan x & (\\csc x)\' &= -\\csc x\\cot x\\end{aligned}',
    notes: 'Memory trick: all "co-" functions ($\\cos, \\cot, \\csc$) have negative derivatives.',
    tags: ['trig', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot'],
  },
  {
    id: 'inv-trig',
    category: 'Trig & Inverse Trig',
    name: 'Inverse Trigonometric Derivatives',
    formula: '\\frac{d}{dx}(\\arcsin u) = \\frac{u\'}{\\sqrt{1-u^2}}, \\qquad \\frac{d}{dx}(\\arctan u) = \\frac{u\'}{1+u^2}',
    notes: 'Also $(\\arccos u)\' = -\\frac{u\'}{\\sqrt{1-u^2}}$. Essential for AP Calculus AB.',
    tags: ['arcsin', 'arctan', 'inverse trig'],
  },

  // Exponential & Logarithmic
  {
    id: 'exp-derivs',
    category: 'Exponential & Logarithmic',
    name: 'Exponential Derivatives',
    formula: '\\frac{d}{dx}(e^u) = e^u \\cdot u\', \\qquad \\frac{d}{dx}(a^u) = (\\ln a)\\, a^u \\cdot u\'',
    notes: 'Notice the extra factor of $\\ln a$ when the base is a constant $a \\neq e$ (e.g., $2^{-t^2}$).',
    tags: ['exponential', 'e^x', 'a^x'],
  },
  {
    id: 'log-derivs',
    category: 'Exponential & Logarithmic',
    name: 'Logarithmic Derivatives',
    formula: '\\frac{d}{dx}(\\ln u) = \\frac{u\'}{u}, \\qquad \\frac{d}{dx}(\\log_a u) = \\frac{u\'}{u\\ln a}',
    notes: 'Simplify using log laws ($\\ln(ab) = \\ln a + \\ln b$, $\\ln(a^k) = k\\ln a$) BEFORE differentiating!',
    tags: ['ln', 'log', 'logarithm'],
  },

  // Motion & Related Rates
  {
    id: 'kinematics',
    category: 'Motion & Related Rates',
    name: 'Position, Velocity, Acceleration & Speed',
    formula: 'v(t) = s\'(t), \\qquad a(t) = v\'(t) = s\'\'(t), \\qquad \\text{Speed} = |v(t)|',
    notes: '**Speeding up** when $v(t)$ and $a(t)$ have the **same sign**; **slowing down** when they have **opposite signs**.',
    tags: ['motion', 'velocity', 'acceleration', 'speeding up'],
  },
  {
    id: 'rr-steps',
    category: 'Motion & Related Rates',
    name: '5-Step Related Rates Framework',
    formula: '\\text{1) Draw} \\to \\text{2) List known/unknown } \\frac{d}{dt} \\to \\text{3) Relate vars} \\to \\text{4) Diff w.r.t. } t \\to \\text{5) Plug in snapshot}',
    notes: 'NEVER plug in changing quantities before differentiating! Only true constants (like a 15-ft pole) go in early.',
    tags: ['related rates', 'implicit', 'shadow', 'sphere', 'ships'],
  },
  {
    id: 'geom-formulas',
    category: 'Motion & Related Rates',
    name: 'Common Geometry Formulas',
    formula: 'S_{\\text{sphere}} = 4\\pi r^2 = \\pi D^2, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3, \\quad D^2 = x^2 + y^2',
    notes: 'Similar triangles: $\\frac{h_1}{b_1} = \\frac{h_2}{b_2}$. Cone volume: $V = \\frac{1}{3}\\pi r^2 h$.',
    tags: ['geometry', 'sphere', 'pythagorean', 'similar triangles'],
  },

  // Extrema, Concavity & MVT
  {
    id: 'first-deriv-test',
    category: 'Extrema, Concavity & MVT',
    name: 'First Derivative & Concavity Tests',
    formula: 'f\' > 0 \\implies f \\uparrow, \\quad f\' < 0 \\implies f \\downarrow, \\quad f\'\' > 0 \\implies \\text{Concave Up}, \\quad f\'\' < 0 \\implies \\text{Concave Down}',
    notes: 'Local max where $f\'$ changes $+ \\to -$; local min where $f\'$ changes $- \\to +$. Inflection point where $f\'\'$ changes sign.',
    tags: ['extrema', 'critical', 'concavity', 'inflection'],
  },
  {
    id: 'closed-interval',
    category: 'Extrema, Concavity & MVT',
    name: 'Closed Interval Method (Candidates Test)',
    formula: '\\text{Evaluate } f(x) \\text{ at endpoints } a, b \\text{ and all critical numbers } c \\in (a, b)',
    notes: 'Guaranteed by the Extreme Value Theorem when $f$ is continuous on $[a,b]$. Largest value = abs max; smallest = abs min.',
    tags: ['absolute extrema', 'candidates test', 'evt'],
  },
  {
    id: 'mvt',
    category: 'Extrema, Concavity & MVT',
    name: 'Mean Value Theorem (MVT)',
    formula: 'f\'(c) = \\frac{f(b) - f(a)}{b - a} \\quad \\text{for at least one } c \\in (a, b)',
    notes: 'Required hypotheses: $f$ must be **continuous on $[a,b]$** and **differentiable on $(a,b)$**.',
    tags: ['mvt', 'mean value theorem', 'secant', 'parallel tangent'],
  },

  // Optimization Strategy
  {
    id: 'opt-steps',
    category: 'Optimization Strategy',
    name: 'Optimization Recipe',
    formula: '\\text{Objective } Q(x,y) + \\text{Constraint } C(x,y)=k \\implies Q(x) \\implies \\text{Solve } Q\'(x) = 0',
    notes: 'Always state the feasible domain and verify max/min using First Derivative sign change or Second Derivative Test ($Q\'\'(c) > 0 \\implies \\min$, $Q\'\'(c) < 0 \\implies \\max$).',
    tags: ['optimization', 'box', 'poster', 'constraint'],
  },

  // Integration & Riemann Sums
  {
    id: 'riemann-sums',
    category: 'Integration & Riemann Sums',
    name: 'Left, Right, Midpoint & Trapezoidal Sums',
    formula: 'L_n = \\sum_{i=0}^{n-1} f(x_i)\\Delta x, \\quad R_n = \\sum_{i=1}^{n} f(x_i)\\Delta x, \\quad T_n = \\frac{\\Delta x}{2}\\left[f(x_0) + 2\\sum_{i=1}^{n-1}f(x_i) + f(x_n)\\right]',
    notes: 'For non-uniform tables, sum each subinterval individually: $\\Delta x_i \\cdot f(x_i^*)$ or $\\frac{f(x_{i-1})+f(x_i)}{2}\\Delta x_i$.',
    tags: ['riemann', 'left', 'right', 'midpoint', 'trapezoid'],
  },
  {
    id: 'integral-props',
    category: 'Integration & Riemann Sums',
    name: 'Properties of Definite Integrals',
    formula: '\\int_b^a f = -\\int_a^b f, \\qquad \\int_a^a f = 0, \\qquad \\int_a^b f + \\int_b^c f = \\int_a^c f',
    notes: 'Also linearity: $\\int_a^b [k\\,f(x) \\pm g(x)]\\,dx = k\\int_a^b f(x)\\,dx \\pm \\int_a^b g(x)\\,dx$. Signed area below the $x$-axis is negative.',
    tags: ['integral', 'properties', 'signed area', 'semicircle'],
  },
  {
    id: 'avg-value',
    category: 'Integration & Riemann Sums',
    name: 'Average Value of a Function',
    formula: 'f_{\\text{avg}} = \\frac{1}{b-a} \\int_a^b f(x)\\,dx',
    notes: 'Do not confuse with Average Rate of Change $\\frac{f(b)-f(a)}{b-a}$!',
    tags: ['average value', 'integral'],
  },
];
