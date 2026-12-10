import { useCallback, useEffect, useState } from 'react';
import type { ModuleId } from '../types/study';
import { ELECTRONIC_DRILLS } from '../data/electronicDrills';

const STORAGE_KEY = 'ap-calc-electronic-drills-v1';

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useElectronicProgress() {
  const [completedIds, setCompletedIds] = useState<string[]>(loadCompleted);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  const markDrillComplete = useCallback((drillId: string) => {
    setCompletedIds((prev) => (prev.includes(drillId) ? prev : [...prev, drillId]));
  }, []);

  const resetElectronicProgress = useCallback(() => {
    setCompletedIds([]);
  }, []);

  const getUnitElectronicCount = useCallback(
    (moduleId: ModuleId) => {
      const drills = ELECTRONIC_DRILLS.filter((d) => d.moduleId === moduleId);
      const done = drills.filter((d) => completedIds.includes(d.id)).length;
      return { done, total: drills.length };
    },
    [completedIds],
  );

  return {
    completedIds,
    markDrillComplete,
    resetElectronicProgress,
    getUnitElectronicCount,
  };
}
