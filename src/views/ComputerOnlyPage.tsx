import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Laptop,
  PenTool,
  RotateCcw,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId } from '../types/study';
import { ELECTRONIC_DRILLS } from '../data/electronicDrills';
import { ElectronicUnitSection } from '../components/ElectronicUnitSection';

interface ComputerOnlyPageProps {
  modules: ModuleMeta[];
  completedIds: string[];
  onCompleteDrill: (id: string) => void;
  onResetElectronic: () => void;
  getUnitCount: (id: ModuleId) => { done: number; total: number };
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
  onNavigate: (route: RouteId) => void;
}

export const ComputerOnlyPage: React.FC<ComputerOnlyPageProps> = ({
  modules,
  completedIds,
  onCompleteDrill,
  onResetElectronic,
  getUnitCount,
  onOpenToolkit,
  onNavigate,
}) => {
  const [selectedUnit, setSelectedUnit] = useState<ModuleId>('module-1');

  const totalDrills = ELECTRONIC_DRILLS.length;
  const totalDone = ELECTRONIC_DRILLS.filter((d) => completedIds.includes(d.id)).length;
  const overallPct = totalDrills > 0 ? Math.round((totalDone / totalDrills) * 100) : 0;

  const activeModule = modules.find((m) => m.id === selectedUnit) ?? modules[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-cyan-300/70 bg-gradient-to-br from-slate-900 via-navy-800 to-cyan-950 p-6 text-white shadow-md sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold tracking-wide text-cyan-200">
              <Laptop className="h-3.5 w-3.5" />
              ALL-ELECTRONIC FINAL EXAM STUDIO
            </span>
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              Computer-Only Study Mode (No Paper, No Handheld Calc)
            </h1>
            <p className="text-sm leading-relaxed text-slate-200">
              Review all 6 Semester 1 units entirely on your computer. Every exercise below uses
              tap-to-classify grids, interactive step builders, and rapid conceptual checks—paired
              with a built-in calculus calculator (scientific + f′(a) + definite integrals) and
              digital whiteboard scratchpad.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenToolkit('calc')}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs transition hover:bg-cyan-300"
              >
                <Calculator className="h-4 w-4" />
                Open Built-In Calculus Calculator
              </button>
              <button
                type="button"
                onClick={() => onOpenToolkit('scratchpad')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <PenTool className="h-4 w-4" />
                Open Digital Scratchpad
              </button>
            </div>
          </div>

          <div className="min-w-[210px] rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
              Electronic Mastery
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums">{overallPct}%</span>
              <span className="font-mono text-xs text-slate-200">
                ({totalDone}/{totalDrills} drills)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            {totalDone > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all Computer-Only drill checkmarks?')) {
                    onResetElectronic();
                  }
                }}
                className="mt-3 inline-flex items-center gap-1 text-[11px] text-cyan-200 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Reset Electronic Progress
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 6-Unit Electronic Switcher Grid */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            Choose Any Unit’s Electronic Section
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            5 computer-only drills per unit
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const { done, total } = getUnitCount(mod.id);
            const active = selectedUnit === mod.id;
            const complete = done === total && total > 0;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedUnit(mod.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-cyan-600 bg-cyan-50/70 shadow-xs dark:border-cyan-500 dark:bg-cyan-950/35'
                    : 'border-slate-200 bg-white hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400">
                    UNIT 0{mod.number}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                    {complete && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                    {done}/{total}
                  </span>
                </div>
                <div className="mt-1 font-serif text-sm font-bold text-slate-900 dark:text-white">
                  {mod.shortTitle}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-cyan-600 transition-all duration-300 dark:bg-cyan-400"
                    style={{ width: `${total > 0 ? Math.round((done / total) * 100) : 0}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Unit's Full Electronic Section */}
      <ElectronicUnitSection
        moduleId={activeModule.id}
        unitLabel={`Unit ${activeModule.number}: ${activeModule.shortTitle}`}
        completedIds={completedIds}
        onCompleteDrill={onCompleteDrill}
        onOpenToolkit={onOpenToolkit}
      />

      {/* Footer Shortcut to Full Module with Interactive Visual Lab */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="text-slate-600 dark:text-slate-300">
          Want the full interactive 60fps SVG diagrams and worked examples for{' '}
          <strong>Unit {activeModule.number}</strong> too?
        </span>
        <button
          type="button"
          onClick={() => onNavigate(activeModule.id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-navy-700 px-4 py-2 font-semibold text-white hover:bg-navy-600 dark:bg-blue-600"
        >
          Open Full Unit {activeModule.number} Page
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
