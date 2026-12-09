import { useCallback, useEffect, useState } from 'react';
import type { SkillTag, Unit5Progress, Unit5SectionId } from './types';

const STORAGE_KEY = 'ap-calc-unit5-ch5-prep-v1';

const DEFAULT_UNIT5_PROGRESS: Unit5Progress = {
  lastSection: 'start',
  visitedSections: ['start'],
  independentCorrect: [],
  studiedIds: [],
  hintsUsedIds: [],
  mistakes: {},
  skillMissCounts: {},
  diagnosticResults: {},
  mockBestPercent: null,
  mockAttempts: 0,
};

function loadUnit5Progress(): Unit5Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_UNIT5_PROGRESS;
    const p = JSON.parse(raw) as Partial<Unit5Progress>;
    return {
      lastSection: p.lastSection ?? 'start',
      visitedSections: Array.isArray(p.visitedSections) ? p.visitedSections : ['start'],
      independentCorrect: Array.isArray(p.independentCorrect) ? p.independentCorrect : [],
      studiedIds: Array.isArray(p.studiedIds) ? p.studiedIds : [],
      hintsUsedIds: Array.isArray(p.hintsUsedIds) ? p.hintsUsedIds : [],
      mistakes: p.mistakes && typeof p.mistakes === 'object' ? p.mistakes : {},
      skillMissCounts:
        p.skillMissCounts && typeof p.skillMissCounts === 'object' ? p.skillMissCounts : {},
      diagnosticResults:
        p.diagnosticResults && typeof p.diagnosticResults === 'object' ? p.diagnosticResults : {},
      mockBestPercent: typeof p.mockBestPercent === 'number' ? p.mockBestPercent : null,
      mockAttempts: typeof p.mockAttempts === 'number' ? p.mockAttempts : 0,
    };
  } catch {
    return DEFAULT_UNIT5_PROGRESS;
  }
}

export function useUnit5Progress() {
  const [progress, setProgress] = useState<Unit5Progress>(loadUnit5Progress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const visitSection = useCallback((section: Unit5SectionId) => {
    setProgress((prev) => ({
      ...prev,
      lastSection: section,
      visitedSections: prev.visitedSections.includes(section)
        ? prev.visitedSections
        : [...prev.visitedSections, section],
    }));
  }, []);

  const recordHintUsed = useCallback((problemId: string) => {
    setProgress((prev) => ({
      ...prev,
      hintsUsedIds: prev.hintsUsedIds.includes(problemId)
        ? prev.hintsUsedIds
        : [...prev.hintsUsedIds, problemId],
    }));
  }, []);

  const recordStudied = useCallback((problemId: string) => {
    setProgress((prev) => ({
      ...prev,
      studiedIds: prev.studiedIds.includes(problemId)
        ? prev.studiedIds
        : [...prev.studiedIds, problemId],
    }));
  }, []);

  const recordAttempt = useCallback(
    (problemId: string, correct: boolean, revealedBeforeAttempt: boolean, skillTag?: SkillTag) => {
      setProgress((prev) => {
        const nextIndependent = new Set(prev.independentCorrect);
        const nextStudied = new Set(prev.studiedIds);
        const nextMistakes = { ...prev.mistakes };
        const nextSkillCounts = { ...prev.skillMissCounts };

        if (correct) {
          if (!revealedBeforeAttempt && !prev.studiedIds.includes(problemId)) {
            nextIndependent.add(problemId);
          } else {
            nextStudied.add(problemId);
          }
          if (nextMistakes[problemId]) {
            nextMistakes[problemId] = {
              ...nextMistakes[problemId],
              resolved: true,
            };
          }
        } else if (skillTag) {
          const existing = nextMistakes[problemId];
          nextMistakes[problemId] = {
            problemId,
            skillTag,
            attempts: (existing?.attempts ?? 0) + 1,
            resolved: false,
            lastMissedAt: new Date().toISOString(),
          };
          nextSkillCounts[skillTag] = (nextSkillCounts[skillTag] ?? 0) + 1;
        }

        return {
          ...prev,
          independentCorrect: Array.from(nextIndependent),
          studiedIds: Array.from(nextStudied),
          mistakes: nextMistakes,
          skillMissCounts: nextSkillCounts,
        };
      });
    },
    [],
  );

  const recordDiagnosticAnswer = useCallback((problemId: string, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      diagnosticResults: {
        ...prev.diagnosticResults,
        [problemId]: correct,
      },
    }));
  }, []);

  const recordMockScore = useCallback((percent: number) => {
    setProgress((prev) => ({
      ...prev,
      mockBestPercent:
        prev.mockBestPercent === null ? percent : Math.max(prev.mockBestPercent, percent),
      mockAttempts: prev.mockAttempts + 1,
    }));
  }, []);

  const resetUnit5Progress = useCallback(() => {
    setProgress(DEFAULT_UNIT5_PROGRESS);
  }, []);

  return {
    progress,
    visitSection,
    recordHintUsed,
    recordStudied,
    recordAttempt,
    recordDiagnosticAnswer,
    recordMockScore,
    resetUnit5Progress,
  };
}
