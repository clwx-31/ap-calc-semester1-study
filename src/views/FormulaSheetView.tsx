import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FORMULAS, FORMULA_CATEGORIES } from '../data/formulas';
import { MathBlock, MathText } from '../components/MathText';

interface FormulaSheetContentProps {
  compact?: boolean;
}

export const FormulaSheetContent: React.FC<FormulaSheetContentProps> = ({ compact = false }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      {!compact && (
        <header className="space-y-2 border-b border-slate-200 pb-5 dark:border-slate-800">
          <span className="inline-block rounded-full bg-navy-50 px-3 py-0.5 text-xs font-bold text-navy-700 dark:bg-blue-950/60 dark:text-blue-300">
            QUICK REFERENCE
          </span>
          <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
            AP Calculus AB — Semester 1 Formula Sheet
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Filter by topic or search any rule, theorem, derivative, or integral property.
          </p>
        </header>
      )}

      {/* Search + Category Pills */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas (e.g. arcsin, MVT, trapezoid, L'Hôpital, chain rule)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 focus:border-navy-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', ...FORMULA_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-navy-700 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Formula Cards */}
      <div className="grid gap-3.5 md:grid-cols-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-navy-600 dark:text-blue-400">
                {item.category}
              </div>
              <h3 className="mt-0.5 font-serif text-base font-bold text-slate-900 dark:text-white">
                {item.name}
              </h3>
              <div className="my-2.5 rounded-lg bg-slate-50 px-3 py-1.5 dark:bg-slate-950/70">
                <MathBlock math={item.formula} />
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <MathText text={item.notes} />
            </p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
          No formulas match &ldquo;{query}&rdquo;.
        </div>
      )}
    </div>
  );
};

interface FormulaModalProps {
  open: boolean;
  onClose: () => void;
}

export const FormulaModal: React.FC<FormulaModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Quick Reference Formula Sheet
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Available anytime while solving examples or taking quizzes
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close formula sheet"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">
          <FormulaSheetContent compact />
        </div>
      </div>
    </div>
  );
};
