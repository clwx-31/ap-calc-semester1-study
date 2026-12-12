import { useCallback, useEffect, useState } from 'react';
import type { ModuleId, PracticeBankProblem } from '../types/study';

const STORAGE_KEY = 'ap-calc-sem1-practice-bank-v1';

export type ProblemStatus = 'correct' | 'wrong';

export interface PracticeBankProgressState {
  results: Record<string, ProblemStatus>;
  attempts: Record<string, number>;
  streak: number;
  bestStreak: number;
}

const DEFAULT_STATE: PracticeBankProgressState = {
  results: {},
  attempts: {},
  streak: 0,
  bestStreak: 0,
};

function loadState(): PracticeBankProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PracticeBankProgressState>;
    return {
      results: parsed.results ?? {},
      attempts: parsed.attempts ?? {},
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePracticeBankProgress() {
  const [state, setState] = useState<PracticeBankProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const recordBankAnswer = useCallback((problemId: string, correct: boolean) => {
    setState((prev) => {
      const nextStreak = correct ? prev.streak + 1 : 0;
      const nextBest = Math.max(prev.bestStreak, nextStreak);
      return {
        results: {
          ...prev.results,
          [problemId]: correct ? 'correct' : 'wrong',
        },
        attempts: {
          ...prev.attempts,
          [problemId]: (prev.attempts[problemId] ?? 0) + 1,
        },
        streak: nextStreak,
        bestStreak: nextBest,
      };
    });
  }, []);

  const resetModuleBank = useCallback((problemIds: string[]) => {
    const idSet = new Set(problemIds);
    setState((prev) => {
      const nextResults: Record<string, ProblemStatus> = {};
      const nextAttempts: Record<string, number> = {};
      for (const [k, v] of Object.entries(prev.results)) {
        if (!idSet.has(k)) nextResults[k] = v;
      }
      for (const [k, v] of Object.entries(prev.attempts)) {
        if (!idSet.has(k)) nextAttempts[k] = v;
      }
      return {
        ...prev,
        results: nextResults,
        attempts: nextAttempts,
      };
    });
  }, []);

  const getModuleBankStats = useCallback(
    (_moduleId: ModuleId, problems: PracticeBankProblem[]) => {
      let mastered = 0;
      let missed = 0;
      for (const p of problems) {
        const s = state.results[p.id];
        if (s === 'correct') mastered++;
        else if (s === 'wrong') missed++;
      }
      const total = problems.length;
      const attempted = mastered + missed;
      const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
      return { mastered, missed, attempted, total, percent };
    },
    [state.results],
  );

  return {
    bankState: state,
    recordBankAnswer,
    resetModuleBank,
    getModuleBankStats,
  };
}
