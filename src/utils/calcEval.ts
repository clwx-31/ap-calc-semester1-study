/**
 * Safe recursive-descent math expression evaluator (no eval/Function).
 * Supports variables (x), constants (pi, e), operators (+, -, *, /, ^),
 * and standard functions (sin, cos, tan, asin, acos, atan, sqrt, abs, ln, log, exp).
 */

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: string }
  | { type: 'paren'; value: '(' | ')' };

const FUNCTIONS = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'arcsin',
  'arccos',
  'arctan',
  'sqrt',
  'abs',
  'ln',
  'log',
  'exp',
]);

function tokenize(raw: string): Token[] | null {
  const s = raw.trim().toLowerCase().replace(/π/g, 'pi').replace(/\s+/g, '');
  if (!s) return null;

  const rawTokens: Token[] = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (ch === '(' || ch === ')') {
      rawTokens.push({ type: 'paren', value: ch });
      i++;
    } else if ('+-*/^'.includes(ch)) {
      rawTokens.push({ type: 'op', value: ch });
      i++;
    } else if (/[0-9.]/.test(ch)) {
      let numStr = '';
      while (i < s.length && /[0-9.]/.test(s[i])) {
        numStr += s[i++];
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) return null;
      rawTokens.push({ type: 'num', value: val });
    } else if (/[a-z]/.test(ch)) {
      let ident = '';
      while (i < s.length && /[a-z]/.test(s[i])) {
        ident += s[i++];
      }
      rawTokens.push({ type: 'ident', value: ident });
    } else {
      return null;
    }
  }

  // Insert implicit multiplication (e.g. 2x, 3pi, 2sin(x), (x+1)(x-1), x(x+1))
  const out: Token[] = [];
  for (const tok of rawTokens) {
    const prev = out[out.length - 1];
    if (prev) {
      const prevIsVal =
        prev.type === 'num' ||
        (prev.type === 'paren' && prev.value === ')') ||
        (prev.type === 'ident' && !FUNCTIONS.has(prev.value));
      const curStartsVal =
        tok.type === 'num' ||
        tok.type === 'ident' ||
        (tok.type === 'paren' && tok.value === '(');
      if (prevIsVal && curStartsVal) {
        out.push({ type: 'op', value: '*' });
      }
    }
    out.push(tok);
  }
  return out;
}

export function evaluateMathExpr(expr: string, xVal = 0): number | null {
  const tokens = tokenize(expr);
  if (!tokens || tokens.length === 0) return null;

  let pos = 0;
  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token => tokens[pos++];

  const parseAddSub = (): number => {
    let val = parseMulDiv();
    while (peek()?.type === 'op' && (peek()?.value === '+' || peek()?.value === '-')) {
      const op = consume().value;
      const rhs = parseMulDiv();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseMulDiv = (): number => {
    let val = parseUnary();
    while (peek()?.type === 'op' && (peek()?.value === '*' || peek()?.value === '/')) {
      const op = consume().value;
      const rhs = parseUnary();
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  };

  const parseUnary = (): number => {
    if (peek()?.type === 'op' && peek()?.value === '+') {
      consume();
      return parseUnary();
    }
    if (peek()?.type === 'op' && peek()?.value === '-') {
      consume();
      return -parseUnary();
    }
    return parsePow();
  };

  const parsePow = (): number => {
    const base = parsePrimary();
    if (peek()?.type === 'op' && peek()?.value === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  };

  const parsePrimary = (): number => {
    const tok = peek();
    if (!tok) return NaN;

    if (tok.type === 'num') {
      consume();
      return tok.value;
    }

    if (tok.type === 'paren' && tok.value === '(') {
      consume();
      const inner = parseAddSub();
      if (peek()?.type !== 'paren' || peek()?.value !== ')') return NaN;
      consume();
      return inner;
    }

    if (tok.type === 'ident') {
      consume();
      if (tok.value === 'x' || tok.value === 't') return xVal;
      if (tok.value === 'pi') return Math.PI;
      if (tok.value === 'e') return Math.E;

      if (FUNCTIONS.has(tok.value)) {
        if (peek()?.type !== 'paren' || peek()?.value !== '(') return NaN;
        consume();
        const arg = parseAddSub();
        if (peek()?.type !== 'paren' || peek()?.value !== ')') return NaN;
        consume();
        switch (tok.value) {
          case 'sin':
            return Math.sin(arg);
          case 'cos':
            return Math.cos(arg);
          case 'tan':
            return Math.tan(arg);
          case 'asin':
          case 'arcsin':
            return Math.asin(arg);
          case 'acos':
          case 'arccos':
            return Math.acos(arg);
          case 'atan':
          case 'arctan':
            return Math.atan(arg);
          case 'sqrt':
            return Math.sqrt(arg);
          case 'abs':
            return Math.abs(arg);
          case 'ln':
            return Math.log(arg);
          case 'log':
            return Math.log10(arg);
          case 'exp':
            return Math.exp(arg);
        }
      }
      return NaN;
    }

    return NaN;
  };

  const res = parseAddSub();
  if (pos !== tokens.length || !Number.isFinite(res)) return null;
  return res;
}

/**
 * Symmetric numerical derivative f'(a) using 4-point Richardson extrapolation.
 */
export function numericalDerivative(expr: string, a: number): { fa: number; dfa: number } | null {
  const fa = evaluateMathExpr(expr, a);
  if (fa === null) return null;
  const h = 1e-4;
  const f1 = evaluateMathExpr(expr, a + h);
  const fm1 = evaluateMathExpr(expr, a - h);
  const f2 = evaluateMathExpr(expr, a + 2 * h);
  const fm2 = evaluateMathExpr(expr, a - 2 * h);
  if (f1 === null || fm1 === null || f2 === null || fm2 === null) return null;
  const dfa = (-f2 + 8 * f1 - 8 * fm1 + fm2) / (12 * h);
  if (!Number.isFinite(dfa)) return null;
  return { fa, dfa };
}

/**
 * High-accuracy composite Simpson numerical definite integral over [a, b].
 */
export function numericalIntegral(
  expr: string,
  a: number,
  b: number,
  n = 400,
): { integral: number; avgValue: number | null } | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (Math.abs(b - a) < 1e-12) return { integral: 0, avgValue: null };

  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  const fa = evaluateMathExpr(expr, a);
  const fb = evaluateMathExpr(expr, b);
  if (fa === null || fb === null) return null;

  let sum = fa + fb;
  for (let i = 1; i < steps; i++) {
    const val = evaluateMathExpr(expr, a + i * h);
    if (val === null) return null;
    sum += (i % 2 === 0 ? 2 : 4) * val;
  }

  const integral = (sum * h) / 3;
  if (!Number.isFinite(integral)) return null;
  return { integral, avgValue: integral / (b - a) };
}
