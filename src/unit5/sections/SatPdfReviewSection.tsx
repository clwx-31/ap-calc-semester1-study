import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Grid,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  PDF_REVIEW_QUESTIONS,
  type PdfDiagramType,
  type PdfReviewQuestion,
} from '../data/pdfReviewProblems';
import { checkUnit5Numeric } from '../mathEngine';
import { MathText } from '../../components/MathText';

type DeckFilter = 'all' | 'high-yield' | 'monday' | 'tuesday';

const SAT_STORAGE_KEY = 'ap-calc-unit5-sat-pdf-v1';

interface SatSavedState {
  results: Record<string, boolean>;
  flagged: string[];
}

function loadSatState(): SatSavedState {
  try {
    const raw = localStorage.getItem(SAT_STORAGE_KEY);
    if (!raw) return { results: {}, flagged: [] };
    const p = JSON.parse(raw) as Partial<SatSavedState>;
    return {
      results: p.results && typeof p.results === 'object' ? p.results : {},
      flagged: Array.isArray(p.flagged) ? p.flagged : [],
    };
  } catch {
    return { results: {}, flagged: [] };
  }
}

/**
 * Clean, mathematically accurate inline SVGs for the graph-based PDF problems
 * so Jack never sees a vague "see figure" placeholder.
 */
const PdfProblemDiagram: React.FC<{ type: PdfDiagramType }> = ({ type }) => {
  if (type === 'mon-17-abs') {
    return (
      <svg viewBox="0 0 360 150" className="mx-auto h-auto w-full max-w-sm select-none">
        <line x1={30} y1={120} x2={330} y2={120} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <line x1={180} y1={15} x2={180} y2={135} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <polygon points="80,120 80,40 180,120" fill="#10b981" fillOpacity={0.22} />
        <polygon points="180,120 280,40 280,120" fill="#10b981" fillOpacity={0.22} />
        <polyline points="80,40 180,120 280,40" fill="none" stroke="#2563eb" strokeWidth={3} />
        <text x={80} y={138} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">-1</text>
        <text x={180} y={138} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">0</text>
        <text x={280} y={138} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">1</text>
        <text x={190} y={44} className="fill-slate-600 font-mono text-xs dark:fill-slate-300">y = 1</text>
        <text x={288} y={38} className="fill-blue-600 text-xs font-bold dark:fill-blue-400">y = |x|</text>
      </svg>
    );
  }

  if (type === 'mon-27-avg-mag') {
    return (
      <svg viewBox="0 0 420 165" className="mx-auto h-auto w-full max-w-md select-none">
        <line x1={40} y1={90} x2={390} y2={90} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <line x1={60} y1={15} x2={60} y2={150} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <path d="M 60 90 Q 120 20 180 90 L 180 90 Z" fill="#10b981" fillOpacity={0.22} />
        <path d="M 180 90 Q 270 165 360 90 Z" fill="#f43f5e" fillOpacity={0.22} />
        <path d="M 60 90 Q 120 20 180 90 Q 270 165 360 90" fill="none" stroke="#2563eb" strokeWidth={3} />
        <text x={60} y={108} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">0</text>
        <text x={180} y={108} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">2</text>
        <text x={360} y={108} textAnchor="middle" className="fill-slate-600 font-mono text-xs dark:fill-slate-300">5</text>
        <text x={120} y={72} textAnchor="middle" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-400">f ≥ 0</text>
        <text x={270} y={118} textAnchor="middle" className="fill-rose-700 text-xs font-bold dark:fill-rose-400">f ≤ 0</text>
      </svg>
    );
  }

  if (type === 'mon-49-lobes') {
    return (
      <svg viewBox="0 0 460 175" className="mx-auto h-auto w-full max-w-md select-none">
        <line x1={30} y1={105} x2={430} y2={105} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        {/* Large positive lobe A on [a,b], medium negative lobe B on [b,c], small positive lobe C on [c,e] */}
        <path d="M 55 105 Q 135 -10 215 105 Z" fill="#10b981" fillOpacity={0.25} />
        <path d="M 215 105 Q 275 185 335 105 Z" fill="#f43f5e" fillOpacity={0.25} />
        <path d="M 335 105 Q 370 55 405 105 Z" fill="#10b981" fillOpacity={0.25} />
        <path d="M 55 105 Q 135 -10 215 105 Q 275 185 335 105 Q 370 55 405 105" fill="none" stroke="#2563eb" strokeWidth={3} />
        <text x={55} y={124} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">a</text>
        <text x={215} y={124} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">b</text>
        <text x={335} y={124} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">c</text>
        <text x={405} y={124} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">e</text>
        <text x={135} y={76} textAnchor="middle" className="fill-emerald-700 font-mono text-xs font-bold dark:fill-emerald-300">+A (largest)</text>
        <text x={275} y={136} textAnchor="middle" className="fill-rose-700 font-mono text-xs font-bold dark:fill-rose-300">−B (med)</text>
        <text x={370} y={92} textAnchor="middle" className="fill-emerald-700 font-mono text-xs font-bold dark:fill-emerald-300">+C</text>
      </svg>
    );
  }

  if (type === 'mon-53-even') {
    return (
      <svg viewBox="0 0 440 160" className="mx-auto h-auto w-full max-w-md select-none">
        <line x1={30} y1={125} x2={410} y2={125} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <line x1={180} y1={15} x2={180} y2={140} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        {/* Symmetric even curve from -2 (x=100) to 0 (x=180) to 2 (x=260) and continuing to 5 (x=380) */}
        <path d="M 100 125 L 100 55 Q 140 30 180 50 L 180 125 Z" fill="#f59e0b" fillOpacity={0.22} />
        <path d="M 180 125 L 180 50 Q 220 30 260 55 Q 320 90 380 40 L 380 125 Z" fill="#3b82f6" fillOpacity={0.22} />
        <path d="M 100 55 Q 140 30 180 50 Q 220 30 260 55 Q 320 90 380 40" fill="none" stroke="#2563eb" strokeWidth={3} />
        <line x1={100} y1={55} x2={100} y2={125} stroke="#f59e0b" strokeDasharray="4 3" />
        <line x1={260} y1={55} x2={260} y2={125} stroke="#64748b" strokeDasharray="4 3" />
        <line x1={380} y1={40} x2={380} y2={125} stroke="#2563eb" strokeDasharray="4 3" />
        <text x={100} y={142} textAnchor="middle" className="fill-slate-700 font-mono text-xs dark:fill-slate-200">-2</text>
        <text x={180} y={142} textAnchor="middle" className="fill-slate-700 font-mono text-xs dark:fill-slate-200">0</text>
        <text x={260} y={142} textAnchor="middle" className="fill-slate-700 font-mono text-xs dark:fill-slate-200">2</text>
        <text x={380} y={142} textAnchor="middle" className="fill-slate-700 font-mono text-xs dark:fill-slate-200">5</text>
        <text x={140} y={96} textAnchor="middle" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">half of [-2,2]</text>
        <text x={285} y={96} textAnchor="middle" className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">target [0, 5]</text>
      </svg>
    );
  }

  if (type === 'mon-55-mouse') {
    // Mouse velocity graph: positive on [0,17] peak at 10, negative on [17,23], small positive on [23,27], negative on [27,40]
    return (
      <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-lg select-none">
        <line x1={48} y1={95} x2={455} y2={95} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <line x1={48} y1={18} x2={48} y2={165} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} />
        <path
          d="M 48 95 C 90 25, 130 22, 148 25 C 175 30, 195 65, 218 95 C 235 128, 255 128, 278 95 C 292 70, 305 70, 318 95 C 350 140, 395 155, 448 160"
          fill="none"
          stroke="#2563eb"
          strokeWidth={3}
        />
        {[0, 10, 17, 23, 27, 35, 40].map((tVal) => {
          const x = 48 + (tVal / 40) * 400;
          return (
            <g key={tVal}>
              <line x1={x} y1={91} x2={x} y2={99} className="stroke-slate-500" />
              <text x={x} y={114} textAnchor="middle" className="fill-slate-600 font-mono text-[10px] dark:fill-slate-300">
                {tVal}
              </text>
            </g>
          );
        })}
        <text x={42} y={28} textAnchor="end" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-300">+20</text>
        <text x={42} y={99} textAnchor="end" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-300">0</text>
        <text x={42} y={162} textAnchor="end" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-300">-20</text>
        <text x={56} y={24} className="fill-slate-600 text-[11px] font-bold dark:fill-slate-300">v(t) [cm/s]</text>
        <text x={448} y={178} textAnchor="end" className="fill-slate-500 text-[10px]">t (seconds)</text>
      </svg>
    );
  }

  // tue-5-below-axis: increasing, concave-up curve below x-axis
  return (
    <svg viewBox="0 0 400 165" className="mx-auto h-auto w-full max-w-md select-none">
      <line x1={35} y1={28} x2={370} y2={28} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.6} />
      <text x={372} y={32} className="fill-slate-500 font-mono text-xs dark:fill-slate-300">x</text>
      <path d="M 75 142 Q 210 132 335 48" fill="none" stroke="#2563eb" strokeWidth={3} />
      {/* Secant line showing trapezoid lies ABOVE the curve (less negative = larger) */}
      <line x1={75} y1={142} x2={335} y2={48} stroke="#f59e0b" strokeDasharray="5 4" strokeWidth={2} />
      <line x1={75} y1={28} x2={75} y2={142} className="stroke-slate-400" strokeDasharray="3 3" />
      <line x1={335} y1={28} x2={335} y2={48} className="stroke-slate-400" strokeDasharray="3 3" />
      <text x={75} y={20} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">a</text>
      <text x={335} y={20} textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-200">b</text>
      <text x={205} y={154} textAnchor="middle" className="fill-slate-600 text-xs dark:fill-slate-300">
        Increasing &amp; concave up, entirely below x-axis (f &lt; 0)
      </text>
    </svg>
  );
};

export const SatPdfReviewSection: React.FC = () => {
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPalette, setShowPalette] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const [saved, setSaved] = useState<SatSavedState>(loadSatState);
  const [numDrafts, setNumDrafts] = useState<Record<string, string>>({});
  const [mcqDrafts, setMcqDrafts] = useState<Record<string, number>>({});
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [hintOpenIds, setHintOpenIds] = useState<Record<string, boolean>>({});
  const [solutionOpenIds, setSolutionOpenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      localStorage.setItem(SAT_STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore
    }
  }, [saved]);

  const deck = useMemo<PdfReviewQuestion[]>(() => {
    if (deckFilter === 'high-yield') return PDF_REVIEW_QUESTIONS.filter((q) => q.highYield);
    if (deckFilter === 'monday') return PDF_REVIEW_QUESTIONS.filter((q) => q.day === 'monday');
    if (deckFilter === 'tuesday') return PDF_REVIEW_QUESTIONS.filter((q) => q.day === 'tuesday');
    return PDF_REVIEW_QUESTIONS;
  }, [deckFilter]);

  const safeIdx = Math.min(currentIndex, Math.max(0, deck.length - 1));
  const q = deck[safeIdx];

  const switchDeck = (next: DeckFilter) => {
    setDeckFilter(next);
    setCurrentIndex(0);
    setShowSummary(false);
    setShowPalette(false);
  };

  const toggleFlag = (id: string) => {
    setSaved((prev) => ({
      ...prev,
      flagged: prev.flagged.includes(id)
        ? prev.flagged.filter((x) => x !== id)
        : [...prev.flagged, id],
    }));
  };

  const handleSubmitCurrent = () => {
    if (!q) return;
    let isRight = false;
    if (q.answerType === 'mcq') {
      if (mcqDrafts[q.id] === undefined) return;
      isRight = mcqDrafts[q.id] === q.correctIndex;
    } else if (q.numericAnswer !== undefined) {
      const check = checkUnit5Numeric(numDrafts[q.id] ?? '', q.numericAnswer, q.tolerance ?? 0.02);
      if (!check.valid) return;
      isRight = check.isCorrect;
    }

    setSubmittedIds((prev) => ({ ...prev, [q.id]: true }));
    setSolutionOpenIds((prev) => ({ ...prev, [q.id]: true }));
    setSaved((prev) => ({
      ...prev,
      results: { ...prev.results, [q.id]: isRight },
    }));
  };

  const deckCorrectCount = deck.filter((item) => saved.results[item.id] === true).length;
  const deckAttemptedCount = deck.filter((item) => saved.results[item.id] !== undefined).length;

  // SUMMARY SCREEN
  if (showSummary) {
    const pct = deck.length > 0 ? Math.round((deckCorrectCount / deck.length) * 100) : 0;
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-blue-400">
                SAT-Format PDF Review Summary
              </div>
              <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900 dark:text-white">
                {deckCorrectCount} / {deck.length} Correct ({pct}%)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Click any problem below to jump straight back to that screen and review its worked solution.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowSummary(false)}
                className="rounded-xl bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-600 dark:bg-blue-600"
              >
                Back to Questions
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaved({ results: {}, flagged: [] });
                  setSubmittedIds({});
                  setSolutionOpenIds({});
                  setNumDrafts({});
                  setMcqDrafts({});
                  setCurrentIndex(0);
                  setShowSummary(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-rose-400 dark:border-slate-700 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Deck
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {deck.map((item, idx) => {
              const res = saved.results[item.id];
              const isFlag = saved.flagged.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowSummary(false);
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-xs transition hover:border-navy-400 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 dark:text-white">
                      Q{idx + 1}: {item.title}
                    </div>
                    <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {item.sourceBadge} • {item.problemType}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {isFlag && <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />}
                    {res === true ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : res === false ? (
                      <XCircle className="h-4 w-4 text-rose-500" />
                    ) : (
                      <span className="font-mono text-[11px] text-slate-400">—</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (!q) return null;

  const isSubmitted = submittedIds[q.id] || saved.results[q.id] !== undefined;
  const isCorrect = saved.results[q.id] === true;
  const isFlagged = saved.flagged.includes(q.id);
  const showSol = solutionOpenIds[q.id] || isSubmitted;

  return (
    <div className="space-y-5">
      {/* Deck Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as DeckFilter, label: `All Mon & Tue PDF (${PDF_REVIEW_QUESTIONS.length})` },
            {
              id: 'high-yield' as DeckFilter,
              label: `Most Likely on Test (${PDF_REVIEW_QUESTIONS.filter((x) => x.highYield).length})`,
            },
            {
              id: 'monday' as DeckFilter,
              label: `Mon Ch. 5 Review (${PDF_REVIEW_QUESTIONS.filter((x) => x.day === 'monday').length})`,
            },
            {
              id: 'tuesday' as DeckFilter,
              label: `Tue Sec. 7.5 (${PDF_REVIEW_QUESTIONS.filter((x) => x.day === 'tuesday').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchDeck(tab.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                deckFilter === tab.id
                  ? 'bg-navy-700 text-white dark:bg-blue-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
          Score: <span className="text-emerald-600 dark:text-emerald-400">{deckCorrectCount}</span> /{' '}
          {deckAttemptedCount} attempted
        </div>
      </div>

      {/* SAT Single-Question Card */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Bluebook-style Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-navy-700 px-2 font-mono text-xs font-bold text-white dark:bg-blue-600">
              {safeIdx + 1} / {deck.length}
            </span>
            <span className="rounded-md bg-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              {q.sourceBadge}
            </span>
            <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-navy-800 dark:bg-blue-950/70 dark:text-blue-300">
              {q.problemType}
            </span>
            {q.highYield && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
                <Flame className="h-3.5 w-3.5" />
                High-Yield Test Classic
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleFlag(q.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition ${
              isFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-600 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-400 text-amber-500' : ''}`} />
            {isFlagged ? 'Marked for Review' : 'Mark for Review'}
          </button>
        </div>

        {/* Question Body */}
        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {q.title}
            </h2>
            <div className="mt-3 text-base leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={q.prompt} />
            </div>
          </div>

          {q.diagram && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <PdfProblemDiagram type={q.diagram} />
            </div>
          )}

          {q.table && (
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl border-collapse text-center text-sm">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    {q.table.headers.map((h, i) => (
                      <th key={i} className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-100">
                        <MathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {q.table.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-slate-200 dark:border-slate-800">
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-200">
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Answer Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            {q.answerType === 'numeric' ? (
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                  Your Answer {q.units ? `(${q.units})` : '(exact fraction, decimal, or pi expression)'}
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={numDrafts[q.id] ?? ''}
                    onChange={(e) =>
                      setNumDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSubmitCurrent();
                    }}
                    placeholder="Type answer (e.g. -75, 30/7, pi - 2)"
                    className="w-72 rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 focus:border-navy-700 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
                  />
                  {q.units && (
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {q.units}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleSubmitCurrent}
                    className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    Submit Answer
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                  Select One Choice
                </div>
                <div className="grid gap-2.5">
                  {q.choices?.map((ch, idx) => {
                    const picked = mcqDrafts[q.id] === idx;
                    const rightChoice = idx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900';
                    if (isSubmitted) {
                      if (rightChoice) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                      } else if (picked && !rightChoice) {
                        cls = 'border-rose-400 bg-rose-50 dark:bg-rose-950/40';
                      }
                    } else if (picked) {
                      cls = 'border-navy-700 bg-navy-50 dark:border-blue-500 dark:bg-blue-950/40';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setMcqDrafts((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition ${cls}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-slate-800 dark:text-slate-100">
                          <MathText text={ch} />
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  disabled={mcqDrafts[q.id] === undefined}
                  onClick={handleSubmitCurrent}
                  className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-600 disabled:opacity-40 dark:bg-blue-600"
                >
                  Submit Choice
                </button>
              </div>
            )}

            {/* Hint / Reveal Controls */}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setHintOpenIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {hintOpenIds[q.id] ? 'Hide Hint' : 'Show Hint'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSolutionOpenIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {showSol ? 'Hide Worked Solution' : 'Reveal Worked Solution'}
              </button>
            </div>
          </div>

          {/* Hint Box */}
          {hintOpenIds[q.id] && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-100">
              <strong>Hint: </strong>
              <MathText text={q.hint} />
            </div>
          )}

          {/* Result Banner */}
          {isSubmitted && (
            <div
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold ${
                isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span>
                {isCorrect ? 'Correct!' : 'Not quite — check the worked solution below.'}{' '}
                {q.exactDisplay && (
                  <>
                    Expected: <MathText text={q.exactDisplay} />
                  </>
                )}
              </span>
            </div>
          )}

          {/* Full PDF Worked Solution */}
          {showSol && (
            <div className="space-y-3 rounded-2xl border border-navy-200 bg-navy-50/40 p-5 dark:border-blue-900/60 dark:bg-blue-950/25">
              <div className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-blue-300">
                Worked Solution ({q.sourceBadge})
              </div>
              {q.workedSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <div className="mb-1 text-xs font-bold text-navy-700 dark:text-blue-300">
                    {st.label}
                  </div>
                  <MathText text={st.content} />
                </div>
              ))}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-sm text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100">
                <strong>Test Takeaway: </strong>
                <MathText text={q.finalTakeaway} />
              </div>
            </div>
          )}
        </div>

        {/* SAT Bottom Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/60">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-navy-400 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <button
            type="button"
            onClick={() => setShowPalette((p) => !p)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-bold text-slate-800 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Grid className="h-3.5 w-3.5" />
            Question {safeIdx + 1} of {deck.length}
          </button>

          <div className="flex items-center gap-2">
            {safeIdx < deck.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(deck.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                Next Question
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSummary(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Finish &amp; View Summary
              </button>
            )}
          </div>
        </div>

        {/* Question Palette Grid Drawer */}
        {showPalette && (
          <div className="border-t border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                Jump to Any Question
              </span>
              <button
                type="button"
                onClick={() => setShowSummary(true)}
                className="font-semibold text-navy-700 underline dark:text-blue-400"
              >
                View Full Score Summary
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
              {deck.map((item, idx) => {
                const res = saved.results[item.id];
                const fl = saved.flagged.includes(item.id);
                const cur = idx === safeIdx;
                let style =
                  'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
                if (res === true) {
                  style = 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200';
                } else if (res === false) {
                  style = 'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-200';
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowPalette(false);
                    }}
                    className={`relative rounded-lg border py-2 font-mono text-xs font-bold transition ${style} ${
                      cur ? 'ring-2 ring-navy-700 dark:ring-blue-400' : ''
                    }`}
                  >
                    {idx + 1}
                    {fl && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
