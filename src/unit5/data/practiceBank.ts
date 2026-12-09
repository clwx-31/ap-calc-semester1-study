import { PRACTICE_BANK_PART_1 } from './practiceBankPart1';
import { PRACTICE_BANK_PART_2 } from './practiceBankPart2';
import type { Unit5Problem } from '../types';

export const UNIT5_PRACTICE_BANK: Unit5Problem[] = [
  ...PRACTICE_BANK_PART_1,
  ...PRACTICE_BANK_PART_2,
];

/**
 * 10-question curated diagnostic spanning all 7 teacher topics,
 * weighted heavily toward 5.3 and 5.4.
 */
export const DIAGNOSTIC_PROBLEM_IDS: string[] = [
  'u5-num-1',   // Topic 1 & 3: Unequal-width table
  'u5-num-5',   // Topic 1 & 3: Unit conversion + trapezoid
  'u5-geo-1',   // Topic 2: Signed geometric area
  'u5-ftc-1',   // Topic 4 & 6 (5.3): F vs f in FTC
  'u5-ftc-6',   // Topic 1 & 6 (5.3): Initial value + signed net change
  'u5-ftc-10',  // Topic 1 & 2 (5.3): Motion reversal total distance
  'u5-prop-1',  // Topic 4 (5.4): Interval additivity & reversed limits
  'u5-prop-4',  // Topic 4 (5.4): Legal move or trap
  'u5-avg-4',   // Topic 5 (5.4): Unequal-duration weighted average
  'u5-set-1',   // Topic 6 & 7 (5.3): Calendar year bounds + initial value
];

export function getProblemById(id: string): Unit5Problem | undefined {
  return UNIT5_PRACTICE_BANK.find((p) => p.id === id);
}
