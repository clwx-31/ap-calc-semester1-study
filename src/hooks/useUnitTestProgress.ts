import { useCallback, useEffect, useState } from 'react';
import type { ModuleId } from '../types/study';

const STORAGE_KEY = 'ap-calc-sem1-unit-tests-v1';

export interface UnitTestAttempt {
  scorePercent: number;
  correct: number;
  total: number;
  secondsUsed: number;
  timestamp: number;
}

export interface UnitTestModuleStats {
  bestScore: number | null;
  attempts: number;
  recent: UnitTestAttempt[];
}

type AllUnitTestStats = Partial<Record<ModuleId, UnitTestModuleStats>>;

function loadStats(): AllUnitTestStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return (JSON.parse(raw) as AllUnitTestStats) ?? {};
  } catch {
    return {};
  }
}

export function useUnitTestProgress() {
  const [stats, setStats] = useState<AllUnitTestStats>(loadStats);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore quota errors
    }
  }, [stats]);

  const recordUnitTestResult = useCallback(
    (moduleId: ModuleId, attempt: Omit<UnitTestAttempt, 'timestamp'>) => {
      setStats((prev) => {
        const cur = prev[moduleId] ?? { bestScore: null, attempts: 0, recent: [] };
        const entry: UnitTestAttempt = { ...attempt, timestamp: Date.now() };
        return {
          ...prev,
          [moduleId]: {
            bestScore:
              cur.bestScore === null
                ? attempt.scorePercent
                : Math.max(cur.bestScore, attempt.scorePercent),
            attempts: cur.attempts + 1,
            recent: [entry, ...cur.recent].slice(0, 5),
          },
        };
      });
    },
    [],
  );

  const getUnitTestStats = useCallback(
    (moduleId: ModuleId): UnitTestModuleStats =>
      stats[moduleId] ?? { bestScore: null, attempts: 0, recent: [] },
    [stats],
  );

  return {
    unitTestStats: stats,
    recordUnitTestResult,
    getUnitTestStats,
  };
}
