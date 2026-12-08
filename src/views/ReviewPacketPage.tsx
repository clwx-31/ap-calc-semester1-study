import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Download, ExternalLink, Search } from 'lucide-react';
import { PACKET_PROBLEMS } from '../data/packetProblems';
import { StepReveal } from '../components/StepReveal';
import type { RouteId } from '../types/study';

interface ReviewPacketPageProps {
  completedPacket: number[];
  onToggleProblem: (num: number) => void;
  onNavigate: (route: RouteId) => void;
}

const PART_FILTERS = [
  { id: 0, label: 'All 29 Problems' },
  { id: 1, label: 'Part 1: Limits (#1–7)' },
  { id: 2, label: 'Part 2: Derivatives (#8–17)' },
  { id: 3, label: 'Part 3: Applications (#18–26)' },
  { id: 4, label: 'Part 4: Integration (#27–29)' },
] as const;

export const ReviewPacketPage: React.FC<ReviewPacketPageProps> = ({
  completedPacket,
  onToggleProblem,
  onNavigate,
}) => {
  const [partFilter, setPartFilter] = useState<number>(0);
  const [query, setQuery] = useState<string>('');
  const pdfUrl = `${import.meta.env.BASE_URL}AP-Calculus-Semester-1-Review-Packet.pdf`;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PACKET_PROBLEMS.filter((p) => {
      if (partFilter !== 0 && p.part !== partFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.prompt.toLowerCase().includes(q) ||
        String(p.number) === q ||
        `#${p.number}` === q
      );
    });
  }, [partFilter, query]);

  const pct = Math.round((completedPacket.length / PACKET_PROBLEMS.length) * 100);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            COMPLETE 29-PROBLEM COMPANION
          </span>
          <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
            Semester 1 Review Packet — Interactive Solutions
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Work through every problem from your printed/PDF review packet, reveal hints and steps
            one by one, and check off completed problems as you go.
          </p>
        </div>

        <a
          href={pdfUrl}
          download="AP-Calculus-Semester-1-Review-Packet.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <Download className="h-4 w-4" />
          Download Original PDF
        </a>
      </header>

      {/* Progress Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-700 dark:text-slate-300">
            Packet Completion Progress
          </span>
          <span className="font-mono tabular-nums text-navy-700 dark:text-blue-400">
            {completedPacket.length} / 29 ({pct}%)
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {PART_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setPartFilter(f.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                partFilter === f.id
                  ? 'bg-navy-700 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search # or topic (e.g. shadow, 14)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-navy-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Problems List */}
      <div className="space-y-4">
        {filtered.map((prob) => {
          const done = completedPacket.includes(prob.number);
          return (
            <StepReveal
              key={prob.number}
              title={`#${prob.number}. ${prob.title}`}
              packetRef={`Part ${prob.part}`}
              prompt={prob.prompt}
              table={prob.table}
              hint={prob.hint}
              steps={prob.steps}
              finalAnswer={prob.finalAnswer}
              rightSlot={
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(prob.moduleId)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:border-navy-400 hover:text-navy-700 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-300"
                    title="Jump to matching interactive lesson"
                  >
                    Lesson <ExternalLink className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleProblem(prob.number)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                    {done ? 'Done' : 'Mark Done'}
                  </button>
                </div>
              }
            />
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            No packet problems match &ldquo;{query}&rdquo;.
          </div>
        )}
      </div>
    </div>
  );
};
