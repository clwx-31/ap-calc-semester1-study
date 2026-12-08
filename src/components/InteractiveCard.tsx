import React from 'react';
import { RotateCcw, Sliders } from 'lucide-react';

interface InteractiveCardProps {
  badge?: string;
  title: string;
  subtitle?: string;
  onReset?: () => void;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  badge = 'Interactive Lab',
  title,
  subtitle,
  onReset,
  headerRight,
  children,
}) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-700/10 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-navy-700 dark:bg-blue-500/15 dark:text-blue-300">
              <Sliders className="h-3 w-3" />
              {badge}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {headerRight}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-navy-300 hover:text-navy-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
};
