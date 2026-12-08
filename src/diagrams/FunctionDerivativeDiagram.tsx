import React, { useMemo, useRef, useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

interface FuncPreset {
  id: string;
  label: string;
  fLatex: string;
  dfLatex: string;
  xDomain: [number, number];
  yDomain: [number, number];
  dyDomain: [number, number];
  f: (x: number) => number;
  df: (x: number) => number | null;
  cornerAt?: number;
  cornerNote?: string;
}

const PRESETS: FuncPreset[] = [
  {
    id: 'cubic',
    label: 'Cubic  x³ − 3x + 1',
    fLatex: '$f(x) = x^3 - 3x + 1$',
    dfLatex: "$f'(x) = 3x^2 - 3$",
    xDomain: [-2.6, 2.6],
    yDomain: [-5, 7],
    dyDomain: [-5, 14],
    f: (x) => x * x * x - 3 * x + 1,
    df: (x) => 3 * x * x - 3,
  },
  {
    id: 'sine',
    label: 'Trig  sin(x)',
    fLatex: '$f(x) = \\sin(x)$',
    dfLatex: "$f'(x) = \\cos(x)$",
    xDomain: [-Math.PI, 2 * Math.PI],
    yDomain: [-1.6, 1.6],
    dyDomain: [-1.6, 1.6],
    f: (x) => Math.sin(x),
    df: (x) => Math.cos(x),
  },
  {
    id: 'rational',
    label: 'Packet #17a: x²/(x+1)',
    fLatex: '$f(x) = \\frac{x^2}{x+1}$',
    dfLatex: "$f'(x) = \\frac{x^2+2x}{(x+1)^2}$",
    xDomain: [-0.5, 4.5],
    yDomain: [-0.5, 4.2],
    dyDomain: [-2, 1.5],
    f: (x) => (x * x) / (x + 1),
    df: (x) => (x * x + 2 * x) / Math.pow(x + 1, 2),
  },
  {
    id: 'corner',
    label: 'Packet #12: Corner at x=1',
    fLatex: '$f(x) = \\begin{cases}2-x & x\\le 1\\\\x^2-2x+2 & x>1\\end{cases}$',
    dfLatex: "$f'(x) = \\begin{cases}-1 & x<1\\\\2x-2 & x>1\\end{cases}$",
    xDomain: [-1.5, 3.5],
    yDomain: [-0.5, 5.5],
    dyDomain: [-2, 5.5],
    f: (x) => (x <= 1 ? 2 - x : x * x - 2 * x + 2),
    df: (x) => (Math.abs(x - 1) < 0.04 ? null : x < 1 ? -1 : 2 * x - 2),
    cornerAt: 1,
    cornerNote: "Continuous at x = 1, but f'₋(1) = -1 ≠ f'₊(1) = 0 → Not differentiable!",
  },
];

const W = 620;
const H_TOP = 210;
const H_BOT = 185;
const PAD = { left: 46, right: 20, top: 18, bottom: 26 };

export const FunctionDerivativeDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState('cubic');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [hoverX, setHoverX] = useState(0.6);
  const topSvgRef = useRef<SVGSVGElement>(null);

  const [xMin, xMax] = preset.xDomain;
  const plotW = W - PAD.left - PAD.right;

  const toX = (x: number) => PAD.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toYTop = (y: number) =>
    PAD.top +
    ((preset.yDomain[1] - y) / (preset.yDomain[1] - preset.yDomain[0])) *
      (H_TOP - PAD.top - PAD.bottom);
  const toYBot = (y: number) =>
    PAD.top +
    ((preset.dyDomain[1] - y) / (preset.dyDomain[1] - preset.dyDomain[0])) *
      (H_BOT - PAD.top - PAD.bottom);

  const fPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const x = xMin + (i / 180) * (xMax - xMin);
      const y = preset.f(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toYTop(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset]);

  const dfPaths = useMemo(() => {
    const segs: string[] = [];
    let current: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const x = xMin + (i / 180) * (xMax - xMin);
      const dy = preset.df(x);
      if (dy === null || !Number.isFinite(dy)) {
        if (current.length > 1) segs.push(current.join(' '));
        current = [];
      } else {
        current.push(`${current.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toYBot(dy).toFixed(1)}`);
      }
    }
    if (current.length > 1) segs.push(current.join(' '));
    return segs;
  }, [preset]);

  const handleMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const wx = xMin + ((sx - PAD.left) / plotW) * (xMax - xMin);
    const clamped = Math.max(xMin + 0.05, Math.min(xMax - 0.05, wx));
    setHoverX(Number(clamped.toFixed(2)));
  };

  const curY = preset.f(hoverX);
  const curSlope = preset.df(hoverX);
  const span = (xMax - xMin) * 0.22;

  return (
    <InteractiveCard
      badge="Interactive Diagram 2A"
      title="Live Function & Derivative Plotter"
      subtitle="Hover or drag across either graph to sweep the tangent line along f(x) while a synchronized dot traces f′(x) below."
      onReset={() => {
        setPresetId('cubic');
        setHoverX(0.6);
      }}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setHoverX(p.cornerAt ?? (p.xDomain[0] + p.xDomain[1]) / 2);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              p.id === presetId
                ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Live readout strip */}
      <div className="mb-3 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-800/50">
        <div>
          <span className="text-slate-500 dark:text-slate-400">x = </span>
          <span className="font-mono font-bold tabular-nums">{hoverX.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">f(x) = </span>
          <span className="font-mono font-bold tabular-nums text-navy-700 dark:text-blue-400">
            {curY.toFixed(3)}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">f′(x) = </span>
          {curSlope === null ? (
            <span className="font-mono font-bold text-rose-600 dark:text-rose-400">DNE (Corner)</span>
          ) : (
            <span
              className={`font-mono font-bold tabular-nums ${
                curSlope > 0.02
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : curSlope < -0.02
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {curSlope.toFixed(3)}
            </span>
          )}
        </div>
      </div>

      {preset.cornerNote && (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2 text-xs font-medium text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          {preset.cornerNote}
        </div>
      )}

      {/* Top SVG: f(x) */}
      <div className="space-y-2">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
            <span className="font-semibold text-navy-700 dark:text-blue-300">Function f(x)</span>
            <MathText text={preset.fLatex} />
          </div>
          <svg
            ref={topSvgRef}
            viewBox={`0 0 ${W} ${H_TOP}`}
            className="h-auto w-full cursor-crosshair select-none touch-none"
            onPointerMove={handleMove}
            onPointerDown={handleMove}
          >
            <defs>
              <clipPath id="fd-top-clip">
                <rect x={PAD.left} y={PAD.top} width={plotW} height={H_TOP - PAD.top - PAD.bottom} />
              </clipPath>
            </defs>
            <line
              x1={PAD.left}
              y1={toYTop(0)}
              x2={W - PAD.right}
              y2={toYTop(0)}
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth={1.2}
            />
            {xMin <= 0 && xMax >= 0 && (
              <line
                x1={toX(0)}
                y1={PAD.top}
                x2={toX(0)}
                y2={H_TOP - PAD.bottom}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth={1.2}
              />
            )}
            {/* Sync vertical guide */}
            <line
              x1={toX(hoverX)}
              y1={PAD.top}
              x2={toX(hoverX)}
              y2={H_TOP - PAD.bottom}
              className="stroke-slate-400/70"
              strokeDasharray="4 4"
            />
            <g clipPath="url(#fd-top-clip)">
              <path d={fPath} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={2.8} />
              {curSlope !== null && (
                <line
                  x1={toX(hoverX - span)}
                  y1={toYTop(curY - curSlope * span)}
                  x2={toX(hoverX + span)}
                  y2={toYTop(curY + curSlope * span)}
                  stroke={curSlope >= 0 ? '#10b981' : '#f43f5e'}
                  strokeWidth={2.4}
                />
              )}
              <circle
                cx={toX(hoverX)}
                cy={toYTop(curY)}
                r={5.5}
                fill={curSlope === null ? '#f59e0b' : curSlope >= 0 ? '#10b981' : '#f43f5e'}
                stroke="#ffffff"
                strokeWidth={2}
              />
            </g>
          </svg>
        </div>

        {/* Bottom SVG: f'(x) */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">Derivative f′(x) (Slope Graph)</span>
            <MathText text={preset.dfLatex} />
          </div>
          <svg
            viewBox={`0 0 ${W} ${H_BOT}`}
            className="h-auto w-full cursor-crosshair select-none touch-none"
            onPointerMove={handleMove}
            onPointerDown={handleMove}
          >
            <defs>
              <clipPath id="fd-bot-clip">
                <rect x={PAD.left} y={PAD.top} width={plotW} height={H_BOT - PAD.top - PAD.bottom} />
              </clipPath>
            </defs>
            {/* Zero line highlighted */}
            <line
              x1={PAD.left}
              y1={toYBot(0)}
              x2={W - PAD.right}
              y2={toYBot(0)}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth={1.4}
            />
            {xMin <= 0 && xMax >= 0 && (
              <line
                x1={toX(0)}
                y1={PAD.top}
                x2={toX(0)}
                y2={H_BOT - PAD.bottom}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth={1.2}
              />
            )}
            <line
              x1={toX(hoverX)}
              y1={PAD.top}
              x2={toX(hoverX)}
              y2={H_BOT - PAD.bottom}
              className="stroke-slate-400/70"
              strokeDasharray="4 4"
            />
            <g clipPath="url(#fd-bot-clip)">
              {dfPaths.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="#10b981" strokeWidth={2.6} />
              ))}
              {preset.cornerAt !== undefined && (
                <>
                  <circle
                    cx={toX(preset.cornerAt)}
                    cy={toYBot(-1)}
                    r={4.5}
                    className="fill-white dark:fill-slate-950"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                  <circle
                    cx={toX(preset.cornerAt)}
                    cy={toYBot(0)}
                    r={4.5}
                    className="fill-white dark:fill-slate-950"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </>
              )}
              {curSlope !== null && (
                <circle
                  cx={toX(hoverX)}
                  cy={toYBot(curSlope)}
                  r={5.5}
                  fill={curSlope >= 0 ? '#10b981' : '#f43f5e'}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              )}
            </g>
          </svg>
        </div>
      </div>

      {/* Slider fallback for precise scrubbing */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scrub x:</span>
        <input
          type="range"
          min={xMin + 0.05}
          max={xMax - 0.05}
          step={0.02}
          value={hoverX}
          onChange={(e) => setHoverX(parseFloat(e.target.value))}
          className="flex-1"
        />
      </div>
    </InteractiveCard>
  );
};
