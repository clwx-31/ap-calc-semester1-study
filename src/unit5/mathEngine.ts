import { parseNumericExpression } from '../components/QuizEngine';

export interface SubintervalTerm {
  x0: number;
  x1: number;
  width: number;
  sampleX: number | null;
  height: number;
  contribution: number;
  /** For trapezoid visualization */
  y0: number;
  y1: number;
}

export interface RiemannResult {
  terms: SubintervalTerm[];
  total: number;
}

export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';

/**
 * Computes exact Riemann or Trapezoidal sum on a uniform partition of [a, b] into n subintervals.
 */
export function computeUniformRiemann(
  f: (x: number) => number,
  a: number,
  b: number,
  n: number,
  method: RiemannMethod,
): RiemannResult {
  const dx = (b - a) / n;
  const terms: SubintervalTerm[] = [];
  let total = 0;

  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx;
    const x1 = a + (i + 1) * dx;
    if (method === 'trapezoid') {
      const y0 = f(x0);
      const y1 = f(x1);
      const height = 0.5 * (y0 + y1);
      const contribution = height * dx;
      total += contribution;
      terms.push({ x0, x1, width: dx, sampleX: null, height, contribution, y0, y1 });
    } else {
      const sampleX = method === 'left' ? x0 : method === 'right' ? x1 : 0.5 * (x0 + x1);
      const height = f(sampleX);
      const contribution = height * dx;
      total += contribution;
      terms.push({ x0, x1, width: dx, sampleX, height, contribution, y0: height, y1: height });
    }
  }

  return { terms, total };
}

export interface TablePoint {
  x: number;
  y: number;
}

/**
 * Computes Left, Right, or Trapezoid sums from an arbitrary (possibly nonuniform) table of points.
 * Midpoint returns null unless exact midpoint table entries exist between consecutive partition points.
 */
export function computeTableRiemann(
  points: TablePoint[],
  method: RiemannMethod,
): RiemannResult | null {
  if (points.length < 2) return null;

  if (method === 'midpoint') {
    // Only valid if we have odd number of equally-spaced-around-midpoint points (2k+1 points => k subintervals)
    if (points.length < 3 || points.length % 2 === 0) return null;
    const terms: SubintervalTerm[] = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i += 2) {
      const p0 = points[i];
      const pm = points[i + 1];
      const p1 = points[i + 2];
      const expectedMid = 0.5 * (p0.x + p1.x);
      if (Math.abs(pm.x - expectedMid) > 1e-6) return null;
      const width = p1.x - p0.x;
      const contribution = pm.y * width;
      total += contribution;
      terms.push({
        x0: p0.x,
        x1: p1.x,
        width,
        sampleX: pm.x,
        height: pm.y,
        contribution,
        y0: pm.y,
        y1: pm.y,
      });
    }
    return { terms, total };
  }

  const terms: SubintervalTerm[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const width = p1.x - p0.x;
    if (method === 'left') {
      const contribution = p0.y * width;
      total += contribution;
      terms.push({
        x0: p0.x,
        x1: p1.x,
        width,
        sampleX: p0.x,
        height: p0.y,
        contribution,
        y0: p0.y,
        y1: p0.y,
      });
    } else if (method === 'right') {
      const contribution = p1.y * width;
      total += contribution;
      terms.push({
        x0: p0.x,
        x1: p1.x,
        width,
        sampleX: p1.x,
        height: p1.y,
        contribution,
        y0: p1.y,
        y1: p1.y,
      });
    } else {
      const avgH = 0.5 * (p0.y + p1.y);
      const contribution = avgH * width;
      total += contribution;
      terms.push({
        x0: p0.x,
        x1: p1.x,
        width,
        sampleX: null,
        height: avgH,
        contribution,
        y0: p0.y,
        y1: p1.y,
      });
    }
  }
  return { terms, total };
}

/**
 * Safely parses and checks numeric input with strict sign enforcement:
 * never accepts a wrong sign due to tolerance.
 */
export function checkUnit5Numeric(
  rawInput: string,
  expected: number,
  tolerance = 0.02,
): { valid: boolean; parsed: number | null; isCorrect: boolean; signError: boolean } {
  const parsed = parseNumericExpression(rawInput);
  if (parsed === null) {
    return { valid: false, parsed: null, isCorrect: false, signError: false };
  }

  // Strictly reject opposite sign when expected is non-zero
  if (Math.abs(expected) > 1e-9 && parsed * expected < 0) {
    const signError = Math.abs(Math.abs(parsed) - Math.abs(expected)) <= Math.max(tolerance, 0.05);
    return { valid: true, parsed, isCorrect: false, signError };
  }

  const isCorrect = Math.abs(parsed - expected) <= tolerance;
  return { valid: true, parsed, isCorrect, signError: false };
}

/**
 * Weighted average over two adjacent intervals [a, c] and [c, b] with averages A and B.
 */
export function combinedIntervalAverage(
  a: number,
  c: number,
  b: number,
  avgFirst: number,
  avgSecond: number,
): number {
  return ((c - a) * avgFirst + (b - c) * avgSecond) / (b - a);
}
