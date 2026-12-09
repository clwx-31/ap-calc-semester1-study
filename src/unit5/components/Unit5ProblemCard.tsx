import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eye,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import type { SkillTag, Unit5Problem } from '../types';
import { checkUnit5Numeric } from '../mathEngine';
import { MathText } from '../../components/MathText';

interface Unit5ProblemCardProps {
  problem: Unit5Problem;
  isIndependentMastered: boolean;
  isStudied: boolean;
  onAttempt: (correct: boolean, revealedBefore: boolean, skillTag?: SkillTag) => void;
  onHintUsed: () => void;
  onStudied: () => void;
  compactHeader?: boolean;
}

const STAGE_LABELS: { key: keyof Unit5Problem['solution']; label: string }[] = [
  { key: 'recognize', label: '1. Recognize the Quantity' },
  { key: 'method', label: '2. Choose Method / Formula' },
  { key: 'setup', label: '3. Set Up the Expression' },
  { key: 'calculate', label: '4. Perform Calculation' },
  { key: 'interpret', label: '5. Interpret & Check' },
];

export const Unit5ProblemCard: React.FC<Unit5ProblemCardProps> = ({
  problem,
  isIndependentMastered,
  isStudied,
  onAttempt,
  onHintUsed,
  onStudied,
}) => {
  const [numericInput, setNumericInput] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [writtenDraft, setWrittenDraft] = useState('');
  const [checkedRubric, setCheckedRubric] = useState<boolean[]>(
    () => (problem.rubricChecklist ?? []).map(() => false),
  );
  const [rubricRevealed, setRubricRevealed] = useState(false);

  const [hintsShown, setHintsShown] = useState(0);
  const [solutionStages, setSolutionStages] = useState(0);
  const [revealedFull, setRevealedFull] = useState(false);

  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    skillTag?: SkillTag;
  } | null>(null);

  const handleHint = () => {
    if (hintsShown < problem.hints.length) {
      setHintsShown((h) => h + 1);
      onHintUsed();
    }
  };

  const handleRevealNextStage = () => {
    const next = Math.min(STAGE_LABELS.length, solutionStages + 1);
    setSolutionStages(next);
    if (next >= STAGE_LABELS.length) {
      setRevealedFull(true);
      onStudied();
    }
  };

  const handleRevealAll = () => {
    setSolutionStages(STAGE_LABELS.length);
    setRevealedFull(true);
    onStudied();
  };

  const handleCheckNumeric = () => {
    if (problem.numericAnswer === undefined) return;
    const res = checkUnit5Numeric(numericInput, problem.numericAnswer, problem.tolerance ?? 0.02);
    if (!res.valid) {
      setFeedback({
        correct: false,
        message: 'Could not read that number. Try a decimal, fraction (e.g. `11/3`), or expression with `pi` or `sqrt()`.',
      });
      return;
    }

    if (res.isCorrect) {
      setFeedback({
        correct: true,
        message: revealedFull
          ? 'Correct! (Recorded as studied since the full solution was already revealed.)'
          : 'Correct — independent mastery recorded!',
      });
      onAttempt(true, revealedFull);
      return;
    }

    // Check common wrong answers first
    if (res.parsed !== null && problem.commonErrors) {
      for (const err of problem.commonErrors) {
        if (
          err.numericValue !== undefined &&
          Math.abs(res.parsed - err.numericValue) <= (err.tolerance ?? 0.08)
        ) {
          setFeedback({ correct: false, message: err.feedback, skillTag: err.skillTag });
          onAttempt(false, revealedFull, err.skillTag);
          return;
        }
      }
    }

    if (res.signError) {
      setFeedback({
        correct: false,
        message: 'Check your sign! Your magnitude matches, but the sign (+ / −) is reversed.',
        skillTag: 'Lost negative sign',
      });
      onAttempt(false, revealedFull, 'Lost negative sign');
      return;
    }

    setFeedback({
      correct: false,
      message: `Not quite (you entered ${res.parsed?.toFixed(3)}). Try a hint to inspect the setup before revealing the full solution.`,
      skillTag: problem.primarySkillTag,
    });
    onAttempt(false, revealedFull, problem.primarySkillTag);
  };

  const handleSelectMcq = (idx: number) => {
    setSelectedChoice(idx);
    const ok = idx === problem.correctIndex;
    if (ok) {
      setFeedback({
        correct: true,
        message: revealedFull
          ? 'Correct! (Counted as studied because the solution was already revealed.)'
          : 'Correct — independent mastery recorded!',
      });
      onAttempt(true, revealedFull);
      return;
    }

    const specific = problem.commonErrors?.find((e) => e.choiceIndex === idx);
    const tag = specific?.skillTag ?? problem.primarySkillTag;
    setFeedback({
      correct: false,
      message:
        specific?.feedback ??
        'That choice has a conceptual trap. Reveal a hint or check the 5-step solution below.',
      skillTag: tag,
    });
    onAttempt(false, revealedFull, tag);
  };

  const handleSelfGradeInterpretation = (metAll: boolean) => {
    if (metAll) {
      setFeedback({
        correct: true,
        message:
          'Self-check recorded! Remember: automated checking cannot grade free-text prose semantically, so verify every rubric item honestly against the model answer.',
      });
      onAttempt(true, revealedFull);
    } else {
      setFeedback({
        correct: false,
        message:
          'Logged to My Mistakes so you can practice this wording/setup again before the test.',
        skillTag: problem.primarySkillTag,
      });
      onAttempt(false, revealedFull, problem.primarySkillTag);
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      {/* Metadata Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-navy-50 px-2 py-0.5 font-mono text-[11px] font-bold text-navy-700 dark:bg-blue-950/60 dark:text-blue-300">
            Sec {problem.section}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {problem.difficulty}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {problem.sourceLabel}
          </span>
          {problem.topics.map((t) => (
            <span
              key={t}
              className="rounded-md border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
            >
              Topic {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          {isIndependentMastered ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Independent Mastery
            </span>
          ) : isStudied ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
              <BookOpen className="h-3.5 w-3.5" />
              Studied (Revealed)
            </span>
          ) : null}
        </div>
      </div>

      <h4 className="mt-2 font-serif text-base font-bold text-slate-900 dark:text-white">
        {problem.title}
      </h4>

      <div className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <MathText text={problem.prompt} />
      </div>

      {problem.table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                {problem.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-1.5 font-semibold">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {problem.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-200 dark:border-slate-800">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-1.5 tabular-nums">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Answer Input Area */}
      {problem.answerType === 'numeric' && (
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={numericInput}
            onChange={(e) => setNumericInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCheckNumeric();
            }}
            placeholder={problem.units ? `Answer in ${problem.units} (e.g. 11/3)` : 'Exact fraction, decimal, pi, sqrt()'}
            aria-label={`Answer for ${problem.title}`}
            className="w-64 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          {problem.units && (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {problem.units}
            </span>
          )}
          <button
            type="button"
            onClick={handleCheckNumeric}
            className="rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Check Answer
          </button>
        </div>
      )}

      {problem.answerType === 'mcq' && problem.choices && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {problem.choices.map((ch, idx) => {
            const picked = selectedChoice === idx;
            const isRight = idx === problem.correctIndex;
            let cls =
              'border-slate-200 bg-slate-50/50 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800/50';
            if (feedback && picked) {
              cls = isRight
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40';
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectMcq(idx)}
                className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 text-xs font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="leading-snug">
                  <MathText text={ch} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {problem.answerType === 'interpretation' && (
        <div className="mt-4 space-y-3">
          <textarea
            rows={2}
            value={writtenDraft}
            onChange={(e) => setWrittenDraft(e.target.value)}
            placeholder="Write your setup or contextual sentence (with bounds and units) before comparing with the rubric..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          {!rubricRevealed ? (
            <button
              type="button"
              onClick={() => setRubricRevealed(true)}
              className="rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-600 dark:bg-blue-600"
            >
              Compare Against Model &amp; Rubric
            </button>
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
              <div>
                <div className="font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
                  Model Answer
                </div>
                <div className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                  <MathText text={problem.modelAnswer ?? ''} />
                </div>
              </div>
              {problem.rubricChecklist && (
                <div>
                  <div className="mb-1.5 font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Self-Check Rubric (Honest Check — Not Auto-Graded Prose)
                  </div>
                  <div className="space-y-1.5">
                    {problem.rubricChecklist.map((item, i) => (
                      <label key={i} className="flex cursor-pointer items-start gap-2 text-slate-700 dark:text-slate-300">
                        <input
                          type="checkbox"
                          checked={checkedRubric[i] ?? false}
                          onChange={() =>
                            setCheckedRubric((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
                          }
                          className="mt-0.5 h-4 w-4 accent-emerald-600"
                        />
                        <span>
                          <MathText text={item} />
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleSelfGradeInterpretation(true)}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  My Answer Met All Criteria
                </button>
                <button
                  type="button"
                  onClick={() => handleSelfGradeInterpretation(false)}
                  className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300"
                >
                  I Missed a Piece (Save to My Mistakes)
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-3 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
            feedback.correct
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
              : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
          }`}
        >
          <div className="flex items-start gap-2">
            {feedback.correct ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            )}
            <div className="space-y-1">
              <MathText text={feedback.message} />
              {feedback.skillTag && !feedback.correct && (
                <div className="flex items-center gap-1.5 pt-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Logged Skill Tag: {feedback.skillTag}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Progressive Hints */}
      {hintsShown > 0 && (
        <div className="mt-3 space-y-2">
          {problem.hints.slice(0, hintsShown).map((h, i) => (
            <div
              key={i}
              className="rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100"
            >
              <span className="font-bold text-amber-700 dark:text-amber-400">Hint {i + 1}: </span>
              <MathText text={h} />
            </div>
          ))}
        </div>
      )}

      {/* 5-Stage Progressive Solution */}
      {solutionStages > 0 && (
        <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
          {STAGE_LABELS.slice(0, solutionStages).map((st) => (
            <div key={st.key} className="border-b border-slate-200/70 pb-2 last:border-none last:pb-0 dark:border-slate-700/70">
              <div className="font-bold uppercase tracking-wide text-navy-700 dark:text-blue-300">
                {st.label}
              </div>
              <div className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                <MathText text={problem.solution[st.key]} />
              </div>
            </div>
          ))}
          {solutionStages >= STAGE_LABELS.length && problem.exactDisplay && (
            <div className="pt-1 font-semibold text-emerald-700 dark:text-emerald-400">
              Exact Result: <MathText text={problem.exactDisplay} />
            </div>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {hintsShown < problem.hints.length && (
          <button
            type="button"
            onClick={handleHint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50/60 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Hint ({hintsShown}/{problem.hints.length})
          </button>
        )}
        {solutionStages < STAGE_LABELS.length && (
          <button
            type="button"
            onClick={handleRevealNextStage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            Next Solution Step ({solutionStages}/5)
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
        {solutionStages < STAGE_LABELS.length && (
          <button
            type="button"
            onClick={handleRevealAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
          >
            <Eye className="h-3.5 w-3.5" />
            Reveal Full Solution
          </button>
        )}
      </div>
    </article>
  );
};
