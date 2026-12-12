import type { DifficultyLevel, ModuleId, PracticeBankProblem } from '../../types/study';

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFrac(num: number, den: number): [number, number] {
  if (den === 0) throw new Error('Zero denominator');
  if (num === 0) return [0, 1];
  const sign = (num < 0) !== (den < 0) ? -1 : 1;
  const g = gcd(num, den);
  return [sign * (Math.abs(num) / g), Math.abs(den) / g];
}

/** Formats reduced fraction as LaTeX: e.g. 3, -4, \\frac{3}{2}, -\\frac{5}{4} */
export function fmtFrac(num: number, den: number): string {
  const [n, d] = simplifyFrac(num, den);
  if (d === 1) return `${n}`;
  return n < 0 ? `-\\frac{${Math.abs(n)}}{${d}}` : `\\frac{${n}}{${d}}`;
}

/** Formats a signed constant inside an expression, e.g., + 3 or - 2 or "" for 0 */
export function fmtSignedConst(c: number): string {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
}

/** Formats a linear expression ax + b cleanly in LaTeX */
export function fmtLinear(a: number, b: number, v = 'x'): string {
  if (a === 0) return `${b}`;
  const first = a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`;
  return `${first}${fmtSignedConst(b)}`;
}

/** Formats a quadratic ax^2 + bx + c cleanly in LaTeX */
export function fmtQuad(a: number, b: number, c: number, v = 'x'): string {
  const parts: string[] = [];
  if (a !== 0) {
    parts.push(a === 1 ? `${v}^2` : a === -1 ? `-${v}^2` : `${a}${v}^2`);
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const term = absB === 1 ? v : `${absB}${v}`;
    if (parts.length === 0) {
      parts.push(b < 0 ? `-${term}` : term);
    } else {
      parts.push(b < 0 ? `- ${term}` : `+ ${term}`);
    }
  }
  if (c !== 0) {
    if (parts.length === 0) {
      parts.push(`${c}`);
    } else {
      parts.push(c < 0 ? `- ${Math.abs(c)}` : `+ ${c}`);
    }
  }
  return parts.length > 0 ? parts.join(' ') : '0';
}

/** Formats a polynomial given descending coefficients [c_n, ..., c_0] */
export function fmtPoly(coeffs: number[], v = 'x'): string {
  const deg = coeffs.length - 1;
  const parts: string[] = [];
  coeffs.forEach((c, idx) => {
    if (c === 0) return;
    const p = deg - idx;
    const absC = Math.abs(c);
    let body = '';
    if (p === 0) {
      body = `${absC}`;
    } else if (p === 1) {
      body = absC === 1 ? v : `${absC}${v}`;
    } else {
      body = absC === 1 ? `${v}^{${p}}` : `${absC}${v}^{${p}}`;
    }
    if (parts.length === 0) {
      parts.push(c < 0 ? `-${body}` : body);
    } else {
      parts.push(c < 0 ? `- ${body}` : `+ ${body}`);
    }
  });
  return parts.length > 0 ? parts.join(' ') : '0';
}

/** Formats (x - r) cleanly as x, x - 3, or x + 3 */
export function fmtShift(r: number, v = 'x'): string {
  if (r === 0) return v;
  return r > 0 ? `${v} - ${r}` : `${v} + ${Math.abs(r)}`;
}

/** Rounds to 3 decimal places cleanly */
export function round3(x: number): number {
  return Math.round(x * 1000) / 1000;
}

/** Formats a decimal with up to 3 decimals, trimming trailing zeros */
export function fmtDec(x: number, digits = 3): string {
  const factor = Math.pow(10, digits);
  const rounded = Math.round(x * factor) / factor;
  if (Object.is(rounded, -0)) return '0';
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
}

/**
 * Deterministic 4-choice MCQ builder. Guarantees 4 unique choices and distributes
 * the correct index deterministically across A/B/C/D based on seed.
 */
export function buildMcq(
  correct: string,
  distractors: string[],
  seed: number,
): { choices: string[]; correctIndex: number } {
  const uniq: string[] = [];
  for (const d of distractors) {
    if (d !== correct && !uniq.includes(d)) {
      uniq.push(d);
    }
    if (uniq.length === 3) break;
  }
  if (uniq.length < 3) {
    throw new Error(`Not enough distinct distractors for correct="${correct}" (got ${uniq.join(', ')})`);
  }
  const slot = Math.abs(seed) % 4;
  const choices = [...uniq];
  choices.splice(slot, 0, correct);
  return { choices, correctIndex: slot };
}

export class BankBuilder {
  private items: PracticeBankProblem[] = [];
  private prefix: string;
  private moduleId: ModuleId;

  constructor(moduleId: ModuleId, prefix: string) {
    this.moduleId = moduleId;
    this.prefix = prefix;
  }

  private nextId(): string {
    const n = this.items.length + 1;
    return `${this.prefix}-${String(n).padStart(3, '0')}`;
  }

  num(params: {
    topic: string;
    sourceRef: string;
    difficulty: DifficultyLevel;
    prompt: string;
    table?: { headers: string[]; rows: string[][] };
    answer: number;
    display: string;
    tolerance?: number;
    unitHint?: string;
    hint: string;
    explanation: string;
  }) {
    this.items.push({
      id: this.nextId(),
      moduleId: this.moduleId,
      type: 'numeric',
      topic: params.topic,
      sourceRef: params.sourceRef,
      difficulty: params.difficulty,
      prompt: params.prompt,
      table: params.table,
      numericAnswer: params.answer,
      numericDisplay: params.display,
      tolerance: params.tolerance ?? 0.015,
      unitHint: params.unitHint,
      hint: params.hint,
      explanation: params.explanation,
    });
  }

  mcq(params: {
    topic: string;
    sourceRef: string;
    difficulty: DifficultyLevel;
    prompt: string;
    table?: { headers: string[]; rows: string[][] };
    correct: string;
    distractors: string[];
    hint: string;
    explanation: string;
    seedOffset?: number;
  }) {
    const seed = this.items.length * 7 + (params.seedOffset ?? 3);
    const { choices, correctIndex } = buildMcq(params.correct, params.distractors, seed);
    this.items.push({
      id: this.nextId(),
      moduleId: this.moduleId,
      type: 'mcq',
      topic: params.topic,
      sourceRef: params.sourceRef,
      difficulty: params.difficulty,
      prompt: params.prompt,
      table: params.table,
      choices,
      correctIndex,
      hint: params.hint,
      explanation: params.explanation,
    });
  }

  build(): PracticeBankProblem[] {
    return this.items;
  }
}
