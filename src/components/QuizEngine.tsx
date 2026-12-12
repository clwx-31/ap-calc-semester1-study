import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../types/study';
import { MathText } from './MathText';

/**
 * Safely parses simple numeric/math expressions such as:
 * "3.5", "-1/4", "10/3", "-1/(2*pi)", "2*sqrt(3)/3", "4.5 - 2*pi"
 */
export function parseNumericExpression(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/π/g, 'pi')
    .replace(/\s+/g, '');
  if (!cleaned) return null;

  // Tokenize numbers, pi, e, sqrt, ln, exp, abs, operators, parentheses
  const tokens: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if ('+-*/^()'.includes(ch)) {
      tokens.push(ch);
      i++;
    } else if (cleaned.startsWith('pi', i)) {
      tokens.push('pi');
      i += 2;
    } else if (cleaned.startsWith('sqrt', i)) {
      tokens.push('sqrt');
      i += 4;
    } else if (cleaned.startsWith('exp', i)) {
      tokens.push('exp');
      i += 3;
    } else if (cleaned.startsWith('abs', i)) {
      tokens.push('abs');
      i += 3;
    } else if (cleaned.startsWith('ln', i)) {
      tokens.push('ln');
      i += 2;
    } else if (ch === 'e' && (i === 0 || !/[0-9.]/.test(cleaned[i - 1]))) {
      tokens.push('e');
      i++;
    } else if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        num += cleaned[i];
        i++;
      }
      tokens.push(num);
    } else {
      return null;
    }
  }

  // Insert implicit multiplication (e.g., 2pi -> 2*pi, 2(3) -> 2*(3), 2sqrt(3) -> 2*sqrt(3))
  const expanded: string[] = [];
  for (let t = 0; t < tokens.length; t++) {
    const cur = tokens[t];
    const prev = expanded[expanded.length - 1];
    if (
      prev !== undefined &&
      (prev === ')' || prev === 'pi' || prev === 'e' || /^[0-9.]+$/.test(prev)) &&
      (cur === '(' || cur === 'pi' || cur === 'e' || cur === 'sqrt' || cur === 'ln' || cur === 'exp' || cur === 'abs')
    ) {
      expanded.push('*');
    }
    expanded.push(cur);
  }

  let pos = 0;
  const peek = () => expanded[pos];
  const consume = () => expanded[pos++];

  const parseExpr = (): number => {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const rhs = parsePower();
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  };

  const parsePower = (): number => {
    let val = parseUnary();
    if (peek() === '^') {
      consume();
      const exp = parsePower();
      val = Math.pow(val, exp);
    }
    return val;
  };

  const parseUnary = (): number => {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    const tok = peek();
    if (tok === undefined) return NaN;
    if (tok === 'pi') {
      consume();
      return Math.PI;
    }
    if (tok === 'e') {
      consume();
      return Math.E;
    }
    if (tok === 'sqrt' || tok === 'ln' || tok === 'exp' || tok === 'abs') {
      consume();
      if (peek() !== '(') return NaN;
      consume();
      const inner = parseExpr();
      if (peek() !== ')') return NaN;
      consume();
      if (tok === 'sqrt') return Math.sqrt(inner);
      if (tok === 'ln') return Math.log(inner);
      if (tok === 'exp') return Math.exp(inner);
      return Math.abs(inner);
    }
    if (tok === '(') {
      consume();
      const inner = parseExpr();
      if (peek() !== ')') return NaN;
      consume();
      return inner;
    }
    consume();
    const n = Number(tok);
    return Number.isFinite(n) ? n : NaN;
  };

  const result = parseExpr();
  if (pos !== expanded.length || !Number.isFinite(result)) return null;
  return result;
}

interface QuizEngineProps {
  title?: string;
  questions: QuizQuestion[];
  savedResults: Record<string, boolean>;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  title = 'Practice Check',
  questions,
  savedResults,
  onRecordAnswer,
}) => {
  const [selectedMcq, setSelectedMcq] = useState<Record<string, number>>({});
  const [numericInputs, setNumericInputs] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [localCorrect, setLocalCorrect] = useState<Record<string, boolean>>({});

  const masteredCount = questions.filter((q) => savedResults[q.id] === true).length;

  const handleMcqSelect = (q: QuizQuestion, idx: number) => {
    setSelectedMcq((prev) => ({ ...prev, [q.id]: idx }));
    const isCorrect = idx === q.correctIndex;
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    setLocalCorrect((prev) => ({ ...prev, [q.id]: isCorrect }));
    onRecordAnswer(q.id, isCorrect);
  };

  const handleNumericCheck = (q: QuizQuestion) => {
    const raw = numericInputs[q.id] ?? '';
    const parsed = parseNumericExpression(raw);
    const tol = q.tolerance ?? 0.02;
    const isCorrect =
      parsed !== null &&
      q.numericAnswer !== undefined &&
      Math.abs(parsed - q.numericAnswer) <= tol;
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    setLocalCorrect((prev) => ({ ...prev, [q.id]: isCorrect }));
    onRecordAnswer(q.id, isCorrect);
  };

  const handleResetQuiz = () => {
    setSelectedMcq({});
    setNumericInputs({});
    setSubmitted({});
    setLocalCorrect({});
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Instant feedback with full KaTeX worked explanations. Progress saves automatically.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            Mastered:{' '}
            <span className="tabular-nums text-navy-700 dark:text-blue-400">
              {masteredCount}/{questions.length}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const isSub = submitted[q.id];
          const isOk = localCorrect[q.id];
          const prevMastered = savedResults[q.id] === true;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-700 text-xs font-bold text-white dark:bg-blue-600">
                    {qIdx + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {q.type === 'mcq' ? 'Multiple Choice' : 'Numeric Entry'}
                  </span>
                  {q.packetRef && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {q.packetRef}
                    </span>
                  )}
                </div>
                {prevMastered && !isSub && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Previously mastered
                  </span>
                )}
              </div>

              <div className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <MathText text={q.prompt} />
              </div>

              {q.table && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                        {q.table.headers.map((h, i) => (
                          <th key={i} className="px-3 py-1.5 font-semibold">
                            <MathText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map((row, rIdx) => (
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

              {q.type === 'mcq' && q.choices && (
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {q.choices.map((choice, cIdx) => {
                    const isSelected = selectedMcq[q.id] === cIdx;
                    const isRightChoice = cIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50/50 hover:border-navy-400 hover:bg-navy-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-blue-500/60';
                    if (isSub) {
                      if (isRightChoice) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isSelected && !isRightChoice) {
                        cls =
                          'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100';
                      } else {
                        cls = 'border-slate-200 opacity-60 dark:border-slate-800';
                      }
                    }

                    return (
                      <button
                        key={cIdx}
                        type="button"
                        onClick={() => handleMcqSelect(q, cIdx)}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 text-xs font-bold">
                          {String.fromCharCode(65 + cIdx)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <MathText text={choice} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'numeric' && (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <input
                    type="text"
                    value={numericInputs[q.id] ?? ''}
                    onChange={(e) =>
                      setNumericInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleNumericCheck(q);
                    }}
                    placeholder={q.unitHint ?? 'Enter exact fraction or decimal (e.g. 10/3 or 3.333)'}
                    className="w-64 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleNumericCheck(q)}
                    className="rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    Check Answer
                  </button>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Accepts decimals, fractions, <code className="font-mono">pi</code>, <code className="font-mono">sqrt()</code>
                  </span>
                </div>
              )}

              {isSub && (
                <div
                  className={`mt-4 rounded-xl border p-4 text-sm ${
                    isOk
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                      : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-2 font-semibold">
                    {isOk ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                        <span>
                          Not quite.
                          {q.type === 'numeric' && q.numericDisplay && (
                            <>
                              {' '}
                              Expected: <MathText text={q.numericDisplay} />
                            </>
                          )}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="leading-relaxed">
                    <MathText text={q.explanation} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
