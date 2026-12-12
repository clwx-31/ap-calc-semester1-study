import type { DifficultyLevel, ModuleId, PracticeBankProblem } from '../types/study';
import { getPracticeBankForModule } from '../data/practiceBank';

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Draws `count` random problems from a single unit, stratified across distinct
 * sub-topics first so every test gives broad coverage of the entire unit.
 */
export function sampleUnitTestQuestions(
  moduleId: ModuleId,
  count: number,
  difficultyMode: 'balanced' | 'core' | 'challenge' = 'balanced',
): PracticeBankProblem[] {
  const fullBank = getPracticeBankForModule(moduleId);

  let pool = fullBank;
  if (difficultyMode === 'core') {
    const filtered = fullBank.filter((p) => p.difficulty === 'Core' || p.difficulty === 'Standard');
    if (filtered.length >= count) pool = filtered;
  } else if (difficultyMode === 'challenge') {
    const filtered = fullBank.filter(
      (p) => p.difficulty === 'Standard' || p.difficulty === 'Challenge',
    );
    if (filtered.length >= count) pool = filtered;
  }

  // Group by sub-topic so we draw from distinct topics first
  const byTopic = new Map<string, PracticeBankProblem[]>();
  for (const p of pool) {
    const arr = byTopic.get(p.topic) ?? [];
    arr.push(p);
    byTopic.set(p.topic, arr);
  }

  const topicBuckets = shuffleArray(
    Array.from(byTopic.values()).map((bucket) => shuffleArray(bucket)),
  );

  const chosen: PracticeBankProblem[] = [];
  const usedIds = new Set<string>();

  // Round-robin through distinct topics until we have `count` questions
  let round = 0;
  while (chosen.length < count) {
    let addedInRound = false;
    for (const bucket of topicBuckets) {
      if (chosen.length >= count) break;
      if (round < bucket.length) {
        const candidate = bucket[round];
        if (!usedIds.has(candidate.id)) {
          usedIds.add(candidate.id);
          chosen.push(candidate);
          addedInRound = true;
        }
      }
    }
    if (!addedInRound) break;
    round++;
  }

  // Ensure balanced difficulty mix if requested and possible
  const finalSelection = shuffleArray(chosen);
  return finalSelection.slice(0, count);
}

/**
 * Draws a balanced full-semester practice exam across all 6 units.
 * E.g. for 18 questions -> 3 per unit; for 15 -> 3 from 3 units + 2 from 3 units;
 * for 20 -> 4 from 2 units + 3 from 4 units.
 */
export function sampleSemesterExamQuestions(
  totalCount: number,
  difficultyMode: 'balanced' | 'core' | 'challenge' = 'balanced',
): PracticeBankProblem[] {
  const modIds: ModuleId[] = [
    'module-1',
    'module-2',
    'module-3',
    'module-4',
    'module-5',
    'module-6',
  ];
  const basePerUnit = Math.floor(totalCount / modIds.length);
  const remainder = totalCount % modIds.length;
  const bonusUnits = new Set(shuffleArray(modIds).slice(0, remainder));

  const picked: PracticeBankProblem[] = [];
  for (const id of modIds) {
    const n = basePerUnit + (bonusUnits.has(id) ? 1 : 0);
    picked.push(...sampleUnitTestQuestions(id, n, difficultyMode));
  }

  return shuffleArray(picked);
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function difficultyBadgeClass(diff: DifficultyLevel): string {
  if (diff === 'Core') {
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
  }
  if (diff === 'Standard') {
    return 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300';
  }
  return 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300';
}
