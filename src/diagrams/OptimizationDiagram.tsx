import React, { useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

type OptTab = 'box' | 'poster';

export const OptimizationDiagram: React.FC = () => {
  const [tab, setTab] = useState<OptTab>('box');

  // Tab 1: Open-Top Box (Packet #25) — V = 32,000 cm^3, square base x by x, height h = 32000/x^2
  // Surface area S(x) = x^2 + 4xh = x^2 + 128000/x, min at x = 40, h = 20, S = 4800 cm^2
  const [boxX, setBoxX] = useState<number>(28);
  const boxH = 32000 / (boxX * boxX);
  const boxS = boxX * boxX + 128000 / boxX;
  const boxSPrime = 2 * boxX - 128000 / (boxX * boxX);
  const boxOptX = 40;
  const boxOptS = 4800;

  // Tab 2: Printed Poster (Packet #26) — Total area xy = 180, margins 1in sides/bottom, 2in top
  // Printed area A(w) = (w - 2)(180/w - 3) = 186 - 3w - 360/w, max at w = 2*sqrt(30) ≈ 10.954, h = 3*sqrt(30) ≈ 16.432
  const [posterW, setPosterW] = useState<number>(15);
  const posterH = 180 / posterW;
  const printArea = (posterW - 2) * (posterH - 3);
  const printPrime = -3 + 360 / (posterW * posterW);
  const posterOptW = 2 * Math.sqrt(30);
  const posterOptArea = (posterOptW - 2) * (180 / posterOptW - 3);

  // Objective Curve helper
  const renderObjectivePlot = (
    xMin: number,
    xMax: number,
    yMin: number,
    yMax: number,
    fn: (x: number) => number,
    curX: number,
    optX: number,
    optLabel: string,
    yAxisLabel: string,
  ) => {
    const pw = 320;
    const ph = 220;
    const pad = { l: 46, r: 16, t: 16, b: 30 };
    const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (pw - pad.l - pad.r);
    const toY = (y: number) => pad.t + ((yMax - y) / (yMax - yMin)) * (ph - pad.t - pad.b);

    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const x = xMin + (i / 120) * (xMax - xMin);
      const y = fn(x);
      if (y >= yMin - 500 && y <= yMax + 500) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      }
    }
    const pathD = pts.join(' ');

    const curY = fn(curX);
    const optY = fn(optX);

    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mb-1 flex items-center justify-between px-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span>{yAxisLabel}</span>
          <span className="font-mono text-emerald-600 dark:text-emerald-400">{optLabel}</span>
        </div>
        <svg viewBox={`0 0 ${pw} ${ph}`} className="h-auto w-full select-none">
          <defs>
            <clipPath id={`opt-clip-${tab}`}>
              <rect x={pad.l} y={pad.t} width={pw - pad.l - pad.r} height={ph - pad.t - pad.b} />
            </clipPath>
          </defs>
          <line x1={pad.l} y1={ph - pad.b} x2={pw - pad.r} y2={ph - pad.b} className="stroke-slate-300 dark:stroke-slate-700" />
          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={ph - pad.b} className="stroke-slate-300 dark:stroke-slate-700" />
          <g clipPath={`url(#opt-clip-${tab})`}>
            <path d={pathD} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={2.6} />
            {/* Optimal point */}
            <line x1={toX(optX)} y1={toY(optY)} x2={toX(optX)} y2={ph - pad.b} stroke="#10b981" strokeDasharray="4 3" />
            <circle cx={toX(optX)} cy={toY(optY)} r={5.5} fill="#10b981" stroke="#ffffff" strokeWidth={1.8} />
            {/* Current point */}
            <circle cx={toX(curX)} cy={toY(curY)} r={6} fill="#f97316" stroke="#ffffff" strokeWidth={2} />
          </g>
          <text x={toX(optX)} y={ph - 10} textAnchor="middle" className="fill-emerald-600 font-mono text-[10px] font-bold">
            opt={optX.toFixed(1)}
          </text>
          <text x={toX(curX)} y={pad.t + 10} textAnchor="middle" className="fill-orange-600 font-mono text-[10px] font-bold">
            now={curX.toFixed(1)}
          </text>
        </svg>
      </div>
    );
  };

  return (
    <InteractiveCard
      badge="Interactive Diagram 5A • Packets #25 & #26"
      title="Open-Top Box & Printed Poster Optimizer"
      subtitle="Slide the primary dimension to resize the geometry in real time and locate the exact optimum where the derivative equals zero."
      onReset={() => {
        if (tab === 'box') setBoxX(28);
        else setPosterW(15);
      }}
    >
      <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setTab('box')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
            tab === 'box'
              ? 'bg-navy-700 text-white dark:bg-blue-600'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          1. Open-Top Box (Minimize Surface Area)
        </button>
        <button
          type="button"
          onClick={() => setTab('poster')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
            tab === 'poster'
              ? 'bg-navy-700 text-white dark:bg-blue-600'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          2. Printed Poster (Maximize Print Area)
        </button>
      </div>

      {tab === 'box' ? (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Isometric 3D Box SVG */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Isometric Open-Top Box (Fixed V = 32,000 cm³)
              </div>
              <svg viewBox="0 0 300 220" className="h-auto w-full max-w-[300px] select-none">
                {(() => {
                  // Isometric projection scaled cleanly
                  const s = Math.min(72, Math.max(24, boxX * 1.15));
                  const hPx = Math.min(110, Math.max(12, boxH * 1.55));
                  const cx = 150;
                  const baseY = 188;
                  const dx = s * 0.86;
                  const dy = s * 0.42;

                  // Bottom diamond: Front(cx, baseY), Right(cx+dx, baseY-dy), Back(cx, baseY-2dy), Left(cx-dx, baseY-dy)
                  const bF = [cx, baseY];
                  const bR = [cx + dx, baseY - dy];
                  const bB = [cx, baseY - 2 * dy];
                  const bL = [cx - dx, baseY - dy];

                  const tF = [bF[0], bF[1] - hPx];
                  const tR = [bR[0], bR[1] - hPx];
                  const tB = [bB[0], bB[1] - hPx];
                  const tL = [bL[0], bL[1] - hPx];

                  const pts = (arr: number[][]) => arr.map((p) => p.join(',')).join(' ');

                  return (
                    <>
                      {/* Interior back walls (open top!) */}
                      <polygon points={pts([bB, bL, tL, tB])} fill="#94a3b8" fillOpacity={0.35} stroke="#475569" strokeWidth={1.2} />
                      <polygon points={pts([bB, bR, tR, tB])} fill="#cbd5e1" fillOpacity={0.35} stroke="#475569" strokeWidth={1.2} />
                      {/* Bottom interior */}
                      <polygon points={pts([bF, bR, bB, bL])} fill="#64748b" fillOpacity={0.25} stroke="#475569" strokeWidth={1} />
                      {/* Front-left wall */}
                      <polygon points={pts([bF, bL, tL, tF])} fill="#3b82f6" fillOpacity={0.45} stroke="#1d4ed8" strokeWidth={1.8} />
                      {/* Front-right wall */}
                      <polygon points={pts([bF, bR, tR, tF])} fill="#1e40af" fillOpacity={0.5} stroke="#1d4ed8" strokeWidth={1.8} />
                      {/* Labels */}
                      <text x={cx - dx * 0.55 - 8} y={baseY - dy * 0.35 + 14} textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold dark:fill-slate-200">
                        x={boxX.toFixed(0)}
                      </text>
                      <text x={cx + dx + 22} y={baseY - dy - hPx / 2} textAnchor="middle" className="fill-blue-700 font-mono text-[11px] font-bold dark:fill-blue-300">
                        h={boxH.toFixed(1)}
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>

            {renderObjectivePlot(
              18,
              75,
              4200,
              9500,
              (x) => x * x + 128000 / x,
              boxX,
              boxOptX,
              `Min S = ${boxOptS} cm²`,
              'Surface Area S(x) = x² + 128,000/x',
            )}
          </div>

          {/* Slider & Readouts */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span>Base side length x: <span className="font-mono text-orange-600 dark:text-orange-400">{boxX.toFixed(1)} cm</span></span>
              <button
                type="button"
                onClick={() => setBoxX(boxOptX)}
                className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Snap to Optimum (x = 40 cm)
              </button>
            </div>
            <input
              type="range"
              min={18}
              max={75}
              step={0.5}
              value={boxX}
              onChange={(e) => setBoxX(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Height h</div>
                <div className="font-mono text-sm font-bold tabular-nums">{boxH.toFixed(2)} cm</div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Surface Area S(x)</div>
                <div className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
                  {boxS.toFixed(1)} cm²
                </div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Derivative S′(x)</div>
                <div className="font-mono text-sm font-bold tabular-nums">
                  {boxSPrime.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Optimal Box</div>
                <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  40 × 40 × 20
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* 2D Poster with Margins */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Scaled Poster (Total Area = 180 in²)
              </div>
              <svg viewBox="0 0 300 220" className="h-auto w-full max-w-[300px] select-none">
                {(() => {
                  const scale = 6.6;
                  const wPx = Math.min(240, posterW * scale);
                  const hPx = Math.min(180, posterH * scale);
                  const x0 = (300 - wPx) / 2;
                  const y0 = (220 - hPx) / 2;
                  const mSide = 1 * scale;
                  const mTop = 2 * scale;
                  const mBot = 1 * scale;
                  const innerW = Math.max(0, wPx - 2 * mSide);
                  const innerH = Math.max(0, hPx - mTop - mBot);

                  return (
                    <>
                      {/* Outer poster */}
                      <rect
                        x={x0}
                        y={y0}
                        width={wPx}
                        height={hPx}
                        rx={3}
                        className="fill-amber-100 stroke-amber-600 dark:fill-amber-900/30 dark:stroke-amber-500"
                        strokeWidth={2}
                      />
                      {/* Printed region */}
                      <rect
                        x={x0 + mSide}
                        y={y0 + mTop}
                        width={innerW}
                        height={innerH}
                        rx={2}
                        className="fill-navy-700/15 stroke-navy-700 dark:fill-blue-500/25 dark:stroke-blue-400"
                        strokeWidth={1.8}
                      />
                      <text
                        x={150}
                        y={y0 + mTop + innerH / 2 + 4}
                        textAnchor="middle"
                        className="fill-navy-800 font-mono text-[11px] font-bold dark:fill-blue-200"
                      >
                        Print: {printArea.toFixed(1)} in²
                      </text>
                      <text x={150} y={y0 - 6} textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-semibold dark:fill-slate-300">
                        w = {posterW.toFixed(2)} in (2&quot; top margin)
                      </text>
                      <text x={x0 + wPx + 6} y={112} className="fill-slate-600 font-mono text-[10px] font-semibold dark:fill-slate-300">
                        h={posterH.toFixed(1)}&quot;
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>

            {renderObjectivePlot(
              5,
              26,
              50,
              130,
              (w) => (w - 2) * (180 / w - 3),
              posterW,
              posterOptW,
              `Max A = ${posterOptArea.toFixed(2)} in²`,
              'Printed Area A(w) = (w−2)(180/w − 3)',
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span>Poster width w: <span className="font-mono text-orange-600 dark:text-orange-400">{posterW.toFixed(2)} in</span></span>
              <button
                type="button"
                onClick={() => setPosterW(Number(posterOptW.toFixed(2)))}
                className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Snap to Optimum (w ≈ 10.95 in)
              </button>
            </div>
            <input
              type="range"
              min={5}
              max={26}
              step={0.1}
              value={posterW}
              onChange={(e) => setPosterW(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Poster Height h</div>
                <div className="font-mono text-sm font-bold tabular-nums">{posterH.toFixed(2)} in</div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Printed Area A(w)</div>
                <div className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
                  {printArea.toFixed(2)} in²
                </div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Derivative A′(w)</div>
                <div className="font-mono text-sm font-bold tabular-nums">{printPrime.toFixed(2)}</div>
              </div>
              <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                <div className="text-slate-500">Optimal Poster</div>
                <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <MathText text="$2\sqrt{30} \times 3\sqrt{30}$" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </InteractiveCard>
  );
};
