import { useCallback, useEffect, useState } from 'react';
import type { ModuleId, QuizQuestion, StudyProgress } from '../types/study';

const STORAGE_KEY = 'ap-calc-sem1-study-progress-v1';
const THEME_KEY = 'ap-calc-sem1-theme-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  quizResults: {},
  completedPacket: [],
  bestExamScore: null,
  examsCompleted: 0,
};

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      quizResults: parsed.quizResults ?? {},
      completedPacket: Array.isArray(parsed.completedPacket) ? parsed.completedPacket : [],
      bestExamScore: typeof parsed.bestExamScore === 'number' ? parsed.bestExamScore : null,
      examsCompleted: typeof parsed.examsCompleted === 'number' ? parsed.examsCompleted : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  const recordAnswer = useCallback((questionId: string, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [questionId]: correct,
      },
    }));
  }, []);

  const togglePacketProblem = useCallback((problemNumber: number) => {
    setProgress((prev) => {
      const exists = prev.completedPacket.includes(problemNumber);
      return {
        ...prev,
        completedPacket: exists
          ? prev.completedPacket.filter((n) => n !== problemNumber)
          : [...prev.completedPacket, problemNumber].sort((a, b) => a - b),
      };
    });
  }, []);

  const recordExamResult = useCallback((scorePercent: number) => {
    setProgress((prev) => ({
      ...prev,
      bestExamScore:
        prev.bestExamScore === null ? scorePercent : Math.max(prev.bestExamScore, scorePercent),
      examsCompleted: prev.examsCompleted + 1,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const getModuleMastery = useCallback(
    (moduleId: ModuleId, allQuestions: QuizQuestion[]) => {
      const modQuestions = allQuestions.filter((q) => q.moduleId === moduleId);
      if (modQuestions.length === 0) return { correct: 0, total: 0, percent: 0 };
      const correct = modQuestions.filter((q) => progress.quizResults[q.id] === true).length;
      return {
        correct,
        total: modQuestions.length,
        percent: Math.round((correct / modQuestions.length) * 100),
      };
    },
    [progress.quizResults],
  );

  return {
    progress,
    recordAnswer,
    togglePacketProblem,
    recordExamResult,
    resetProgress,
    getModuleMastery,
  };
}

export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  return { dark, toggleTheme: () => setDark((d) => !d) };
}
