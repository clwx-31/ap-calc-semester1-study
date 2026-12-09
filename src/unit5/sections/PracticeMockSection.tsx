import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Filter, Play, RotateCcw, XCircle } from 'lucide-react';
import type { ProblemCategory, SkillTag, TeacherTopicId, Unit5Progress } from '../types';
import { UNIT5_PRACTICE_BANK } from '../data/practiceBank';
import { MOCK_FRQS, MOCK_SHORT_QUESTIONS } from '../data/mockTest';
import { Unit5ProblemCard } from '../components/Unit5ProblemCard';
import { checkUnit5Numeric } from '../mathEngine';
import { MathText } from '../../components/MathText';

interface PracticeMockProps {
  progress: Unit5Progress;
  onAttempt: (id: string, correct: boolean, revealedBefore: boolean, tag?: SkillTag) => void;
  onHintUsed: (id: string) => void;
  onStudied: (id: string) => void;
  onRecordMockScore: (pct: number) => void;
}

export const PracticeMockSection: React.FC<PracticeMockProps> = ({
  progress,
  onAttempt,
  onHintUsed,
  onStudied,
  onRecordMockScore,
}) => {
  const [mode, setMode] = useState<'mixed' | 'mock'>('mixed');

  // Mixed practice filters
  const [catFilter, setCatFilter] = useState<'all' | ProblemCategory>('all');
  const [topicFilter, setTopicFilter] = useState<0 | TeacherTopicId>(0);
  const [diffFilter, setDiffFilter] = useState<'all' | 'Foundational' | 'Test-Level' | 'Challenge'>('all');

  // Mock test state (solutions stay hidden until submit!)
  const [mockPhase, setMockPhase] = useState<'intro' | 'running' | 'submitted'>('intro');
  const [timed, setTimed] = useState(false);
  const [secLeft, setSecLeft] = useState(3000); // 50 minutes
  const [shortMcq, setShortMcq] = useState<Record<string, number>>({});
  const [shortNum, setShortNum] = useState<Record<string, string>>({});
  const [frqDrafts, setFrqDrafts] = useState<Record<string, string>>({});
  const [shortGraded, setShortGraded] = useState<Record<string, boolean>>({});
  const [frqNumGraded, setFrqNumGraded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (mockPhase !== 'running' || !timed) return;
    if (secLeft <= 0) {
      submitMock();
      return;
    }
    const id = window.setInterval(() => setSecLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mockPhase, timed, secLeft]);

  const filteredBank = useMemo(() => {
    return UNIT5_PRACTICE_BANK.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (topicFilter !== 0 && !p.topics.includes(topicFilter)) return false;
      if (diffFilter !== 'all' && p.difficulty !== diffFilter) return false;
      return true;
    });
  }, [catFilter, topicFilter, diffFilter]);

  const startMock = () => {
    setShortMcq({});
    setShortNum({});
    setFrqDrafts({});
    setShortGraded({});
    setFrqNumGraded({});
    setSecLeft(3000);
    setMockPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitMock = () => {
    const sg: Record<string, boolean> = {};
    let right = 0;
    for (const q of MOCK_SHORT_QUESTIONS) {
      let ok = false;
      if (q.answerType === 'mcq') {
        ok = shortMcq[q.id] === q.correctIndex;
      } else if (q.numericAnswer !== undefined) {
        ok = checkUnit5Numeric(shortNum[q.id] ?? '', q.numericAnswer, q.tolerance ?? 0.02).isCorrect;
      }
      sg[q.id] = ok;
      if (ok) right++;
    }

    const fg: Record<string, boolean> = {};
    for (const frq of MOCK_FRQS) {
      frq.parts.forEach((part, pIdx) => {
        const key = `${frq.id}-${pIdx}`;
        if (part.answerType === 'numeric' && part.numericAnswer !== undefined) {
          fg[key] = checkUnit5Numeric(
            frqDrafts[key] ?? '',
            part.numericAnswer,
            part.tolerance ?? 0.05,
          ).isCorrect;
        }
      });
    }

    const pct = Math.round((right / MOCK_SHORT_QUESTIONS.length) * 100);
    setShortGraded(sg);
    setFrqNumGraded(fg);
    onRecordMockScore(pct);
    setMockPhase('submitted');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('mixed')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === 'mixed'
                ? 'bg-navy-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Mixed Practice Bank ({UNIT5_PRACTICE_BANK.length} Problems)
          </button>
          <button
            type="button"
            onClick={() => setMode('mock')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === 'mock'
                ? 'bg-navy-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Original Mock Test (12 Short + 3 FRQ)
          </button>
        </div>
        {progress.mockBestPercent !== null && (
          <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Best Mock Short-Section: {progress.mockBestPercent}% ({progress.mockAttempts} attempt(s))
          </span>
        )}
      </div>

      {/* MIXED PRACTICE BANK */}
      {mode === 'mixed' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2.5 flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
              <Filter className="h-3.5 w-3.5" />
              Filter {UNIT5_PRACTICE_BANK.length} Original/Adapted Problems (showing {filteredBank.length})
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value as 'all' | ProblemCategory)}
                aria-label="Filter by category"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="all">All Categories (50)</option>
                <option value="ftc-motion">5.3 FTC &amp; Motion (12)</option>
                <option value="properties-area">5.4 Properties &amp; Area (10)</option>
                <option value="average-value">5.4 Average Value (6)</option>
                <option value="setup-interpret">Setup &amp; Interpret (8)</option>
                <option value="numerical">Numerical Sums (8)</option>
                <option value="geometry">Geometry &amp; Signed Area (6)</option>
              </select>

              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(Number(e.target.value) as 0 | TeacherTopicId)}
                aria-label="Filter by teacher topic"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={0}>All 7 Teacher Topics</option>
                <option value={1}>Topic 1: Estimate Total Accumulation</option>
                <option value={2}>Topic 2: Geometric Area Integrals</option>
                <option value={3}>Topic 3: L / R / M / T Sums</option>
                <option value={4}>Topic 4: Integral Rules</option>
                <option value={5}>Topic 5: Average Value</option>
                <option value={6}>Topic 6: Write Definite Integral</option>
                <option value={7}>Topic 7: Explain in Words</option>
              </select>

              <select
                value={diffFilter}
                onChange={(e) =>
                  setDiffFilter(e.target.value as 'all' | 'Foundational' | 'Test-Level' | 'Challenge')
                }
                aria-label="Filter by difficulty"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="all">All Difficulties</option>
                <option value="Foundational">Foundational</option>
                <option value="Test-Level">Test-Level</option>
                <option value="Challenge">Challenge</option>
              </select>
            </div>
          </div>

          {filteredBank.map((p) => (
            <Unit5ProblemCard
              key={p.id}
              problem={p}
              isIndependentMastered={progress.independentCorrect.includes(p.id)}
              isStudied={progress.studiedIds.includes(p.id)}
              onAttempt={(ok, rev, tag) => onAttempt(p.id, ok, rev, tag)}
              onHintUsed={() => onHintUsed(p.id)}
              onStudied={() => onStudied(p.id)}
            />
          ))}
        </div>
      )}

      {/* MOCK TEST */}
      {mode === 'mock' && mockPhase === 'intro' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Award className="h-4 w-4" />
            Unseen Test-Style Practice (Not Exposed in Study Path)
          </div>
          <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Chapter 5 Original Mock Test — 12 Short Questions + 3 Multipart FRQs
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Aligned to all 7 teacher topics (this is original test-style practice, not a prediction of
            specific test items). Solutions stay completely hidden until you click{' '}
            <strong>Submit &amp; Reveal Solutions</strong>.
          </p>

          <label className="mt-4 flex max-w-md cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
            <span className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300">
              <Clock className="h-4 w-4 text-navy-700 dark:text-blue-400" />
              Optional 50-minute countdown timer
            </span>
            <input
              type="checkbox"
              checked={timed}
              onChange={(e) => setTimed(e.target.checked)}
              className="h-4 w-4 accent-navy-700"
            />
          </label>

          <button
            type="button"
            onClick={startMock}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Play className="h-4 w-4" />
            Start Mock Test
          </button>
        </section>
      )}

      {mode === 'mock' && mockPhase === 'running' && (
        <div className="space-y-6">
          <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
            <span className="font-serif text-base font-bold text-slate-900 dark:text-white">
              Mock Test Active — Solutions Hidden Until Submit
            </span>
            <div className="flex items-center gap-3">
              {timed && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-navy-50 px-3 py-1 font-mono text-xs font-bold text-navy-700 dark:bg-blue-950/60 dark:text-blue-300">
                  <Clock className="h-3.5 w-3.5" />
                  {formatTime(secLeft)}
                </span>
              )}
              <button
                type="button"
                onClick={submitMock}
                className="rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Submit &amp; Reveal Solutions
              </button>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            Part I: 12 Short Questions
          </h3>
          {MOCK_SHORT_QUESTIONS.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-navy-700 dark:text-blue-400">
                  Question {idx + 1} of 12 — {q.title}
                </span>
                <span className="font-mono text-slate-400">Sec {q.section}</span>
              </div>
              <div className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                <MathText text={q.prompt} />
              </div>
              {q.table && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full max-w-md border-collapse text-center text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                        {q.table.headers.map((h, i) => (
                          <th key={i} className="px-3 py-1.5 font-semibold"><MathText text={h} /></th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map((r, ri) => (
                        <tr key={ri} className="border-b border-slate-200 dark:border-slate-800">
                          {r.map((c, ci) => (
                            <td key={ci} className="px-3 py-1.5"><MathText text={c} /></td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {q.answerType === 'mcq' && q.choices ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.choices.map((ch, ci) => (
                    <button
                      key={ci}
                      type="button"
                      onClick={() => setShortMcq((prev) => ({ ...prev, [q.id]: ci }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${
                        shortMcq[q.id] === ci
                          ? 'border-navy-700 bg-navy-50 dark:border-blue-500 dark:bg-blue-950/40'
                          : 'border-slate-200 bg-slate-50/50 dark:border-slate-700 dark:bg-slate-800/40'
                      }`}
                    >
                      <strong className="mr-2">{String.fromCharCode(65 + ci)}.</strong>
                      <MathText text={ch} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    value={shortNum[q.id] ?? ''}
                    onChange={(e) => setShortNum((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Enter exact fraction, decimal, or pi expression"
                    className="w-64 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                  {q.units && <span className="text-xs text-slate-500">{q.units}</span>}
                </div>
              )}
            </div>
          ))}

          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            Part II: 3 Multipart Free-Response Problems
          </h3>
          {MOCK_FRQS.map((frq) => (
            <div
              key={frq.id}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-navy-700 dark:text-blue-400">
                  FRQ #{frq.number} • Topics {frq.topics.join(', ')}
                </div>
                <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {frq.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <MathText text={frq.stem} />
                </p>
                {frq.table && (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full max-w-md border-collapse text-center text-xs">
                      <thead>
                        <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                          {frq.table.headers.map((h, i) => (
                            <th key={i} className="px-3 py-1.5 font-semibold"><MathText text={h} /></th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {frq.table.rows.map((r, ri) => (
                          <tr key={ri} className="border-b border-slate-200 dark:border-slate-800">
                            {r.map((c, ci) => (
                              <td key={ci} className="px-3 py-1.5"><MathText text={c} /></td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {frq.parts.map((part, pIdx) => {
                  const key = `${frq.id}-${pIdx}`;
                  return (
                    <div key={key} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {part.label}
                      </div>
                      <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        <MathText text={part.prompt} />
                      </div>
                      {part.answerType === 'numeric' ? (
                        <div className="mt-2.5 flex items-center gap-2">
                          <input
                            type="text"
                            value={frqDrafts[key] ?? ''}
                            onChange={(e) => setFrqDrafts((prev) => ({ ...prev, [key]: e.target.value }))}
                            placeholder="Numeric answer..."
                            className="w-56 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
                          />
                          {part.units && <span className="text-xs text-slate-500">{part.units}</span>}
                        </div>
                      ) : (
                        <textarea
                          rows={2}
                          value={frqDrafts[key] ?? ''}
                          onChange={(e) => setFrqDrafts((prev) => ({ ...prev, [key]: e.target.value }))}
                          placeholder="Write your setup or contextual explanation (with units)..."
                          className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={submitMock}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Submit &amp; Reveal All Solutions
            </button>
          </div>
        </div>
      )}

      {mode === 'mock' && mockPhase === 'submitted' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white p-6 dark:border-emerald-900/50 dark:bg-slate-900">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Mock Test Results
              </div>
              <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
                Short Section: {Object.values(shortGraded).filter(Boolean).length} / 12 (
                {Math.round((Object.values(shortGraded).filter(Boolean).length / 12) * 100)}%)
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Compare your FRQ setups and written sentences carefully against the rubric criteria below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMockPhase('intro')}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-xs font-semibold text-white dark:bg-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Mock Test
            </button>
          </div>

          {MOCK_SHORT_QUESTIONS.map((q, idx) => {
            const ok = shortGraded[q.id];
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 ${
                  ok
                    ? 'border-emerald-200 bg-white dark:border-emerald-900/50 dark:bg-slate-900'
                    : 'border-rose-200 bg-white dark:border-rose-900/50 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                    Q{idx + 1}: {q.title}
                  </span>
                  <span className={ok ? 'text-emerald-600' : 'text-rose-600'}>
                    {ok ? 'Correct' : 'Review'}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  <MathText text={q.prompt} />
                </div>
                <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed dark:bg-slate-800/50">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400">
                    Answer:{' '}
                    {q.answerType === 'mcq' && q.choices && q.correctIndex !== undefined ? (
                      <MathText text={q.choices[q.correctIndex]} />
                    ) : (
                      <MathText text={q.exactDisplay ?? ''} />
                    )}
                  </div>
                  <div className="mt-1">
                    <MathText text={`${q.solution.setup} ${q.solution.calculate} ${q.solution.interpret}`} />
                  </div>
                </div>
              </div>
            );
          })}

          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            FRQ Solutions &amp; Rubrics
          </h3>
          {MOCK_FRQS.map((frq) => (
            <div
              key={frq.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                FRQ #{frq.number}: {frq.title}
              </h4>
              {frq.parts.map((part, pIdx) => {
                const key = `${frq.id}-${pIdx}`;
                const numOk = frqNumGraded[key];
                return (
                  <div key={key} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                    <div className="flex items-center justify-between font-bold text-navy-700 dark:text-blue-300">
                      <span>{part.label}</span>
                      {part.answerType === 'numeric' && (
                        <span className={numOk ? 'text-emerald-600' : 'text-rose-600'}>
                          {numOk ? 'Numeric Match ✓' : `Your entry: ${frqDrafts[key] || 'blank'}`}
                        </span>
                      )}
                    </div>
                    {part.answerType === 'interpretation' && frqDrafts[key] && (
                      <div className="mt-1.5 rounded bg-white p-2 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                        <strong>Your response:</strong> {frqDrafts[key]}
                      </div>
                    )}
                    <div className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">
                      Model: <MathText text={part.modelAnswer} />
                    </div>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                      <MathText text={part.explanation} />
                    </p>
                    {part.rubricChecklist && (
                      <ul className="mt-2 list-disc space-y-0.5 pl-4 text-slate-600 dark:text-slate-400">
                        {part.rubricChecklist.map((r, ri) => (
                          <li key={ri}><MathText text={r} /></li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
