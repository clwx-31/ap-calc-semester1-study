import React, { useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

const W = 580;
const H = 310;
const PAD = { left: 46, right: 24, top: 20, bottom: 34 };
const X_MIN = -3;
const X_MAX = 5;
const Y_MIN = -2;
const Y_MAX = 8;

const toX = (x: number) => PAD.left + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - PAD.left - PAD.right);
const toY = (y: number) => PAD.top + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * (H - PAD.top - PAD.bottom);

export const PiecewiseContinuityDiagram: React.FC = () => {
  // Transition occurs at c = 2
  const c = 2;
  const [leftShift, setLeftShift] = useState<number>(0); // left piece: x^2 + leftShift -> at c=2, value is 4 + leftShift
  const [rightShift, setRightShift] = useState<number>(0); // right piece: (8 - x) + rightShift -> at c=2, value is 6 + rightShift
  const [pointVal, setPointVal] = useState<number>(4); // f(2)
  const [pointDefined, setPointDefined] = useState<boolean>(true);

  const leftLimit = 4 + leftShift;
  const rightLimit = 6 + rightShift;

  const eps = 0.05;
  const limitExists = Math.abs(leftLimit - rightLimit) < eps;
  const leftCont = pointDefined && Math.abs(leftLimit - pointVal) < eps;
  const rightCont = pointDefined && Math.abs(rightLimit - pointVal) < eps;
  const isContinuous = limitExists && leftCont && rightCont;

  let classification = 'Jump Discontinuity';
  let badgeClass = 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300';
  if (isContinuous) {
    classification = 'Continuous at x = 2';
    badgeClass = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
  } else if (limitExists) {
    classification = 'Removable Discontinuity (Hole)';
    badgeClass = 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
  }

  const applyPreset = (name: 'packet6' | 'removable' | 'continuous' | 'left-cont') => {
    if (name === 'packet6') {
      setLeftShift(0);
      setRightShift(0);
      setPointVal(4);
      setPointDefined(true);
    } else if (name === 'removable') {
      setLeftShift(0);
      setRightShift(-2);
      setPointVal(6);
      setPointDefined(true);
    } else if (name === 'continuous') {
      setLeftShift(0);
      setRightShift(-2);
      setPointVal(4);
      setPointDefined(true);
    } else {
      setLeftShift(-1);
      setRightShift(0);
      setPointVal(3);
      setPointDefined(true);
    }
  };

  // Build paths
  const leftPath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -1.5 + (i / 80) * (c - -1.5);
      const y = x * x + leftShift;
      if (y >= Y_MIN - 2 && y <= Y_MAX + 2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  })();

  const rightPath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const x = c + (i / 60) * (X_MAX - c);
      const y = 8 - x + rightShift;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  return (
    <InteractiveCard
      badge="Interactive Diagram 1B"
      title="Piecewise Limit & Continuity Sandbox"
      subtitle="Shift the left branch, right branch, and isolated point f(2) to test all 3 parts of the continuity definition in real time."
      onReset={() => applyPreset('packet6')}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => applyPreset('packet6')}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Packet #6 (Jump at x=2)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('removable')}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Removable Hole
        </button>
        <button
          type="button"
          onClick={() => applyPreset('continuous')}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Make Continuous
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              <defs>
                <clipPath id="pw-clip">
                  <rect
                    x={PAD.left}
                    y={PAD.top}
                    width={W - PAD.left - PAD.right}
                    height={H - PAD.top - PAD.bottom}
                  />
                </clipPath>
              </defs>

              {[-2, -1, 0, 1, 2, 3, 4, 5].map((x) => (
                <g key={`gx-${x}`}>
                  <line
                    x1={toX(x)}
                    y1={PAD.top}
                    x2={toX(x)}
                    y2={H - PAD.bottom}
                    className={
                      x === c
                        ? 'stroke-amber-400/70 dark:stroke-amber-500/50'
                        : 'stroke-slate-200 dark:stroke-slate-800'
                    }
                    strokeDasharray={x === c ? '5 4' : undefined}
                    strokeWidth={x === c ? 1.5 : 1}
                  />
                  <text
                    x={toX(x)}
                    y={H - PAD.bottom + 16}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                  >
                    {x}
                  </text>
                </g>
              ))}

              {[-2, 0, 2, 4, 6, 8].map((y) => (
                <g key={`gy-${y}`}>
                  <line
                    x1={PAD.left}
                    y1={toY(y)}
                    x2={W - PAD.right}
                    y2={toY(y)}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth={1}
                  />
                  <text
                    x={PAD.left - 8}
                    y={toY(y) + 4}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                  >
                    {y}
                  </text>
                </g>
              ))}

              <line
                x1={toX(0)}
                y1={PAD.top}
                x2={toX(0)}
                y2={H - PAD.bottom}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.5}
              />
              <line
                x1={PAD.left}
                y1={toY(0)}
                x2={W - PAD.right}
                y2={toY(0)}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.5}
              />

              <g clipPath="url(#pw-clip)">
                {/* Left branch */}
                <path d={leftPath} fill="none" stroke="#2563eb" strokeWidth={3} />
                {/* Right branch */}
                <path d={rightPath} fill="none" stroke="#7c3aed" strokeWidth={3} />

                {/* Open circles at endpoints */}
                <circle
                  cx={toX(c)}
                  cy={toY(leftLimit)}
                  r={5.5}
                  className="fill-white dark:fill-slate-950"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                />
                <circle
                  cx={toX(c)}
                  cy={toY(rightLimit)}
                  r={5.5}
                  className="fill-white dark:fill-slate-950"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                />

                {/* Solid point f(2) */}
                {pointDefined && (
                  <circle
                    cx={toX(c)}
                    cy={toY(pointVal)}
                    r={6}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                )}
              </g>
            </svg>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeClass}`}>
              {classification}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Left-continuous: {leftCont ? 'Yes' : 'No'}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Right-continuous: {rightCont ? 'Yes' : 'No'}
            </span>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="space-y-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold">
                <span className="text-blue-600 dark:text-blue-400">Left Branch Shift (x &lt; 2)</span>
                <span className="font-mono tabular-nums">L⁻ = {leftLimit.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={leftShift}
                onChange={(e) => setLeftShift(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold">
                <span className="text-violet-600 dark:text-violet-400">Right Branch Shift (x &gt; 2)</span>
                <span className="font-mono tabular-nums">L⁺ = {rightLimit.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-4}
                max={1.5}
                step={0.5}
                value={rightShift}
                onChange={(e) => setRightShift(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold">
                <span className="text-emerald-600 dark:text-emerald-400">Point Value f(2)</span>
                <span className="font-mono tabular-nums">
                  {pointDefined ? pointVal.toFixed(1) : 'Undefined'}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={7.5}
                step={0.5}
                value={pointVal}
                disabled={!pointDefined}
                onChange={(e) => setPointVal(parseFloat(e.target.value))}
                className="w-full disabled:opacity-40"
              />
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={pointDefined}
                  onChange={(e) => setPointDefined(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                Define f(2) (uncheck to create an empty hole)
              </label>
            </div>
          </div>

          {/* 3-Part Continuity Checklist */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              3-Part Continuity Test at x = 2
            </div>
            <ul className="space-y-2">
              <li className="flex items-center justify-between">
                <span>
                  1. <MathText text="$f(2)$ exists" />
                </span>
                <span className={`font-mono font-bold ${pointDefined ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {pointDefined ? `✓ ${pointVal.toFixed(1)}` : '✗ Undefined'}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>
                  2. <MathText text="$\lim_{x\to 2} f(x)$ exists ($L^- = L^+$)" />
                </span>
                <span className={`font-mono font-bold ${limitExists ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {limitExists ? `✓ ${leftLimit.toFixed(1)}` : `✗ ${leftLimit.toFixed(1)} ≠ ${rightLimit.toFixed(1)}`}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>
                  3. <MathText text="$\lim_{x\to 2} f(x) = f(2)$" />
                </span>
                <span className={`font-mono font-bold ${isContinuous ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {isContinuous ? '✓ Match' : '✗ Mismatch'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
};
