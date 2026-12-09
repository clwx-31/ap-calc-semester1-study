export type Unit5SectionId =
  | 'start'
  | 'sat-pdf-review'
  | 'foundations'
  | 'riemann-lab'
  | 'geometry'
  | 'ftc-53'
  | 'properties-54'
  | 'setup-interpret'
  | 'practice-mock'
  | 'mistakes'
  | 'review-sheet';

export type TeacherTopicId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type SkillTag =
  | 'Wrong interval width'
  | 'Wrong endpoint or midpoint'
  | 'Missing time-unit conversion'
  | 'Signed area treated as distance'
  | 'Lost negative sign'
  | 'f used instead of F in the FTC'
  | 'Missing initial value'
  | 'Incorrect removal-rate sign'
  | 'Missing division by interval length'
  | 'Average value confused with average rate of change'
  | 'Unjustified monotonicity or symmetry'
  | 'Illegal integral algebra'
  | 'Incorrect top/bottom function'
  | 'Insufficient information overlooked'
  | 'Units or contextual meaning missing';

export type ProblemCategory =
  | 'numerical'
  | 'geometry'
  | 'ftc-motion'
  | 'properties-area'
  | 'average-value'
  | 'setup-interpret';

export interface CommonWrongAnswer {
  /** For numeric questions, a specific wrong numeric value */
  numericValue?: number;
  /** Tolerance for matching this wrong numeric value */
  tolerance?: number;
  /** For MCQ questions, the choice index */
  choiceIndex?: number;
  /** Specific diagnostic explanation */
  feedback: string;
  /** Skill tag to record */
  skillTag: SkillTag;
}

export interface ProgressiveSolution {
  recognize: string;
  method: string;
  setup: string;
  calculate: string;
  interpret: string;
}

export interface Unit5TableData {
  headers: string[];
  rows: string[][];
}

export interface Unit5Problem {
  id: string;
  section: '5.1' | '5.2' | '5.3' | '5.4' | '7.5';
  category: ProblemCategory;
  topics: TeacherTopicId[];
  difficulty: 'Foundational' | 'Test-Level' | 'Challenge';
  sourceLabel: 'Original practice' | 'Adapted practice';
  title: string;
  prompt: string;
  table?: Unit5TableData;
  answerType: 'numeric' | 'mcq' | 'interpretation';
  /** MCQ choices */
  choices?: string[];
  correctIndex?: number;
  /** Numeric answer */
  numericAnswer?: number;
  tolerance?: number;
  exactDisplay?: string;
  units?: string;
  /** For written interpretation / setup rubric questions */
  rubricChecklist?: string[];
  modelAnswer?: string;
  /** Progressive hints (3 short hints that never spoil the final answer) */
  hints: string[];
  /** Full 5-stage progressive solution */
  solution: ProgressiveSolution;
  /** Default skill tag if missed without matching a specific common trap */
  primarySkillTag: SkillTag;
  /** Common wrong answers mapped to targeted feedback */
  commonErrors?: CommonWrongAnswer[];
  /** Related transfer problem ID for Mistakes retry */
  transferProblemId?: string;
}

export interface AnchorExample {
  id: string;
  number: number;
  section: Unit5SectionId;
  title: string;
  context: string;
  table?: Unit5TableData;
  steps: { label: string; content: string }[];
  takeaway: string;
  keyAnswers: string[];
}

export interface MockFRQPart {
  label: string;
  prompt: string;
  answerType: 'numeric' | 'interpretation';
  numericAnswer?: number;
  tolerance?: number;
  exactDisplay?: string;
  units?: string;
  rubricChecklist?: string[];
  modelAnswer: string;
  explanation: string;
}

export interface MockFRQ {
  id: string;
  number: number;
  title: string;
  topics: TeacherTopicId[];
  stem: string;
  table?: Unit5TableData;
  parts: MockFRQPart[];
}

export interface Unit5MistakeRecord {
  problemId: string;
  skillTag: SkillTag;
  attempts: number;
  resolved: boolean;
  lastMissedAt: string;
}

export interface Unit5Progress {
  lastSection: Unit5SectionId;
  visitedSections: Unit5SectionId[];
  /** Problem IDs answered correctly independently BEFORE revealing full solution */
  independentCorrect: string[];
  /** Problem IDs where user revealed the solution (counts as studied, not independent mastery) */
  studiedIds: string[];
  /** Problem IDs where at least one hint was used */
  hintsUsedIds: string[];
  /** Recorded mistakes keyed by problemId */
  mistakes: Record<string, Unit5MistakeRecord>;
  /** Skill tag miss counts */
  skillMissCounts: Partial<Record<SkillTag, number>>;
  /** Diagnostic results: questionId -> correct */
  diagnosticResults: Record<string, boolean>;
  /** Mock test best short-section percent */
  mockBestPercent: number | null;
  mockAttempts: number;
}
