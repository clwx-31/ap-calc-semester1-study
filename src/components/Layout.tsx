import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Compass,
  Download,
  FileText,
  FunctionSquare,
  Laptop,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId } from '../types/study';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  modules: ModuleMeta[];
  getMasteryPercent: (id: ModuleId) => number;
  packetCompletedCount: number;
  dark: boolean;
  onToggleTheme: () => void;
  onOpenFormulaModal: () => void;
  onOpenToolkit: (tab?: 'calc' | 'scratchpad') => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeRoute,
  onNavigate,
  modules,
  getMasteryPercent,
  packetCompletedCount,
  dark,
  onToggleTheme,
  onOpenFormulaModal,
  onOpenToolkit,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const pdfUrl = `${import.meta.env.BASE_URL}AP-Calculus-Semester-1-Review-Packet.pdf`;

  const go = (route: RouteId) => {
    onNavigate(route);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => go('overview')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-700 font-serif text-lg font-bold text-white shadow-xs dark:bg-blue-600">
            ∫
          </div>
          <div>
            <div className="font-serif text-sm font-bold leading-tight text-slate-900 dark:text-white">
              AP Calculus AB
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Semester 1 Final Guide
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => go('overview')}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
              activeRoute === 'overview'
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
            }`}
          >
            <Compass className="h-4 w-4" />
            Study Dashboard
          </button>

          <button
            type="button"
            onClick={() => go('computer-only')}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
              activeRoute === 'computer-only'
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'border border-cyan-300/80 bg-cyan-50/70 text-cyan-950 hover:bg-cyan-100/80 dark:border-cyan-800/70 dark:bg-cyan-950/35 dark:text-cyan-200 dark:hover:bg-cyan-950/55'
            }`}
          >
            <span className="flex items-center gap-2">
              <Laptop className="h-4 w-4 shrink-0" />
              Computer-Only Mode
            </span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                activeRoute === 'computer-only'
                  ? 'bg-white/20 text-white'
                  : 'bg-cyan-200/80 text-cyan-900 dark:bg-cyan-900/60 dark:text-cyan-200'
              }`}
            >
              No Paper
            </span>
          </button>

          <button
            type="button"
            onClick={() => go('unit-5-prep')}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
              activeRoute === 'unit-5-prep'
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'border border-amber-300/80 bg-amber-50/70 text-amber-950 hover:bg-amber-100/80 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0" />
              Unit 5 Test Prep
            </span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                activeRoute === 'unit-5-prep'
                  ? 'bg-white/20 text-white'
                  : 'bg-amber-200/80 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200'
              }`}
            >
              Ch. 5
            </span>
          </button>
        </div>

        {/* 6 Modules */}
        <div>
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Curriculum Modules
          </div>
          <div className="space-y-1">
            {modules.map((mod) => {
              const pct = getMasteryPercent(mod.id);
              const active = activeRoute === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => go(mod.id)}
                  className={`group flex w-full flex-col gap-1.5 rounded-xl px-3 py-2 text-left transition ${
                    active
                      ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">
                      <span
                        className={`mr-1.5 font-mono text-xs ${
                          active ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        0{mod.number}
                      </span>
                      {mod.shortTitle}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[11px] tabular-nums ${
                        active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div
                    className={`h-1 w-full overflow-hidden rounded-full ${
                      active ? 'bg-white/25' : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        active ? 'bg-white' : 'bg-navy-600 dark:bg-blue-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Practice & Reference */}
        <div>
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Review &amp; Exam Prep
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => go('review-packet')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeRoute === 'review-packet'
                  ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <FileText className="h-4 w-4" />
                Review Packet (29)
              </span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  activeRoute === 'review-packet'
                    ? 'text-blue-100'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {packetCompletedCount}/29
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('formula-sheet')}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeRoute === 'formula-sheet'
                  ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <FunctionSquare className="h-4 w-4" />
              Formula Sheet
            </button>

            <button
              type="button"
              onClick={() => go('final-exam')}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeRoute === 'final-exam'
                  ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <Award className="h-4 w-4" />
              Final Exam Mode
            </button>
          </div>
        </div>
      </nav>

      {/* Footer PDF download */}
      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <a
          href={pdfUrl}
          download="AP-Calculus-Semester-1-Review-Packet.pdf"
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-navy-300 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-blue-500/60"
        >
          <Download className="h-3.5 w-3.5" />
          Download Packet PDF
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop + Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 print:hidden dark:border-slate-800 dark:bg-slate-900 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-h-screen flex-col lg:pl-72 print:pl-0">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200/90 bg-white/85 px-4 backdrop-blur-md sm:px-6 print:hidden dark:border-slate-800/90 dark:bg-slate-950/85">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <BookOpen className="h-4 w-4 text-navy-700 dark:text-blue-400" />
              <span className="hidden sm:inline">AP Calculus AB — Semester 1 Interactive Study Suite</span>
              <span className="sm:hidden font-semibold text-slate-800 dark:text-slate-200">AP Calc AB</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenToolkit('calc')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300 bg-cyan-50/70 px-3 py-1.5 text-xs font-semibold text-cyan-900 transition hover:bg-cyan-100 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200 dark:hover:bg-cyan-950"
              title="Open built-in Electronic Calculator & Digital Scratchpad"
            >
              <Calculator className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Calc &amp; Pad</span>
              <span className="sm:hidden">Calc</span>
            </button>
            <button
              type="button"
              onClick={onOpenFormulaModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-navy-300 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/60"
            >
              <FunctionSquare className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Quick Formulas</span>
              <span className="sm:hidden">Formulas</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-navy-300 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/60"
              aria-label="Toggle dark mode"
              title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};
