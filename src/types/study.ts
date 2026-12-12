export type RouteId =
  | 'overview'
  | 'computer-only'
  | 'unit-5-prep'
  | 'module-1'
  | 'module-2'
  | 'module-3'
  | 'module-4'
  | 'module-5'
  | 'module-6'
  | 'review-packet'
  | 'formula-sheet'
  | 'final-exam';

export type ModuleId =
  | 'module-1'
  | 'module-2'
  | 'module-3'
  | 'module-4'
  | 'module-5'
  | 'module-6';

export interface ConceptBlock {
  title: string;
  summary: string;
  keyFormulas?: string[];
  bullets: string[];
  apTip?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  packetRef?: string;
  prompt: string;
  hint: string;
  steps: {
    label: string;
    content: string;
  }[];
  finalAnswer: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  packetRef?: string;
  type: 'mcq' | 'numeric';
  prompt: string;
  /** Table data if the question includes a data table */
  table?: {
    headers: string[];
    rows: string[][];
  };
  /** MCQ choices (supports KaTeX via $...$) */
  choices?: string[];
  /** Zero-based index for MCQ */
  correctIndex?: number;
  /** Numeric answer target */
  numericAnswer?: number;
  /** Accepted tolerance for numeric entry (default 0.02) */
  tolerance?: number;
  /** Human-readable exact numeric display */
  numericDisplay?: string;
  /** Placeholder hint for numeric input */
  unitHint?: string;
  explanation: string;
}

export type DifficultyLevel = 'Core' | 'Standard' | 'Challenge';

export interface PracticeBankProblem extends QuizQuestion {
  topic: string;
  sourceRef: string;
  difficulty: DifficultyLevel;
  hint: string;
}

export interface ModuleMeta {
  id: ModuleId;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  packetProblems: string;
  concepts: ConceptBlock[];
  examples: WorkedExample[];
  quiz: QuizQuestion[];
}

export interface PacketProblem {
  number: number;
  part: 1 | 2 | 3 | 4;
  partTitle: string;
  moduleId: ModuleId;
  title: string;
  prompt: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  hint: string;
  steps: {
    label: string;
    content: string;
  }[];
  finalAnswer: string;
}

export interface FormulaItem {
  id: string;
  category: string;
  name: string;
  formula: string;
  notes: string;
  tags: string[];
}

export interface StudyProgress {
  /** questionId -> whether answered correctly on latest attempt */
  quizResults: Record<string, boolean>;
  /** packet problem numbers marked completed */
  completedPacket: number[];
  /** best final exam percentage */
  bestExamScore: number | null;
  /** number of final exams completed */
  examsCompleted: number;
}
