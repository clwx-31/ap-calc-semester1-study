import React, { useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

interface CurvePreset {
  id: string;
  label: string;
  fLatex: string;
  dfLatex: string;
  ddfLatex: string;
  xDomain: [number, number];
  yDom: [number, number];
  dyDom: [number, number];
  ddyDom: [number, number];
  f: (x: number) => number;
  df: (x: number) => number;
  ddf: (x: number) => number;
  criticalPts: number[];
  inflectionPts: number[];
}

const PRESETS: CurvePreset[] = [
  {
    id: 'packet22',
    label: 'Packet #22: x³ − 3x + 1',
    fLatex: '$f(x) = x^3 - 3x + 1$',
    dfLatex: "$f'(x) = 3x^2 - 3$",
    ddfLatex: "$f''(x) = 6x$",
    xDomain: [-2.4, 2.6],
    yDom: [-5, 11],
    dyDom: [-4.5, 16],
    ddyDom: [-16, 16],
    f: (x) => x ** 3 - 3 * x + 1,
    df: (x) => 3 * x * x - 3,
    ddf: (x) => 6 * x,
    criticalPts: [-1, 1],
    inflectionPts: [0],
  },
  {
    id: 'quartic',
    label: 'Quartic: ¼x⁴ − x³ + 2',
    fLatex: '$f(x) = \\frac{1}{4}x^4 - x^3 + 2$',
    dfLatex: "$f'(x) = x^3 - 3x^2$",
    ddfLatex: "$f''(x) = 3x^2 - 6x$",
    xDomain: [-1.4, 4.2],
    yDom: [-6, 8],
    dyDom: [-6, 16],
    ddyDom: [-5, 22],
    f: (x) => 0.25 * x ** 4 - x ** 3 + 2,
    df: (x) => x ** 3 - 3 * x * x,
    ddf: (x) => 3 * x * x - 6 * x,
    criticalPts: [0, 3],
    inflectionPts: [0, 2],
  },
  {
    id: 'trig',
    label: 'Wave: sin(x) + 0.5cos(2x)',
    fLatex: '$f(x) = \\sin(x) + 0.5\\cos(2x)$',
    dfLatex: "$f'(x) = \\cos(x) - \\sin(2x)$",
    ddfLatex: "$f''(x) = -\\sin(x) - 2\\cos(2x)$",
    xDomain: [0, 2 * Math.PI],
    yDom: [-1.8, 1.8],
    dyDom: [-2.4, 2.4],
    ddyDom: [-3.4, 3.4],
    f: (x) => Math.sin(x) + 0.5 * Math.cos(2 * x),
    df: (x) => Math.cos(x) - Math.sin(2 * x),
    ddf: (x) => -Math.sin(x) - 2 * Math.cos(2 * x),
    criticalPts: [0.524, 1.571, 2.618, 4.712],
    inflectionPts: [0.955, 2.186, 3.871, 5.553],
  },
];

const W = 620;
const H_PANEL = 148;
const PAD = { left: 44, right: 20, top: 14, bottom: 22 };

export const TripleLinkedDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState('packet22');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [xCur, setXCur] = useState(0.5);

  const [xMin, xMax] = preset.xDomain;
  const plotW = W - PAD.left - PAD.right;
  const toX = (x: number) => PAD.left + ((x - xMin) / (xMax - xMin)) * plotW;

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const wx = xMin + ((sx - PAD.left) / plotW) * (xMax - xMin);
    setXCur(Math.max(xMin, Math.min(xMax, Number(wx.toFixed(2)))));
  };

  const fv = preset.f(xCur);
  const dfv = preset.df(xCur);
  const ddfv = preset.ddf(xCur);

  const incDecLabel = dfv > 0.04 ? 'Increasing' : dfv < -0.04 ? 'Decreasing' : 'Critical Point (f′ ≈ 0)';
  const concLabel = ddfv > 0.04 ? 'Concave Up (∪)' : ddfv < -0.04 ? 'Concave Down (∩)' : 'Inflection Candidate (f″ ≈ 0)';

  const renderPanel = (
    title: string,
    latex: string,
    fn: (x: number) => number,
    yDom: [number, number],
    stroke: string,
    val: number,
    shadeMode?: 'slope' | 'concavity',
  ) => {
    const toY = (y: number) =>
      PAD.top + ((yDom[1] - y) / (yDom[1] - yDom[0])) * (H_PANEL - PAD.top - PAD.bottom);

    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const x = xMin + (i / 160) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
    }
    const pathD = pts.join(' ');

    // Build colored vertical sign-region bands for f' or f''
    const signBands: { x1: number; x2: number; pos: boolean }[] = [];
    if (shadeMode) {
      const steps = 80;
      let startX = xMin;
      let prevPos = fn(xMin) >= 0;
      for (let i = 1; i <= steps; i++) {
        const x = xMin + (i / steps) * (xMax - xMin);
        const pos = fn(x) >= 0;
        if (pos !== prevPos || i === steps) {
          signBands.push({ x1: startX, x2: x, pos: prevPos });
          startX = x;
          prevPos = pos;
        }
      }
    }

    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="font-bold" style={{ color: stroke }}>
              {title}
            </span>
            <MathText text={latex} />
          </div>
          <span className="font-mono font-bold tabular-nums" style={{ color: stroke }}>
            {val.toFixed(2)}
          </span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H_PANEL}`}
          className="h-auto w-full cursor-crosshair select-none touch-none"
          onPointerMove={handlePointer}
          onPointerDown={handlePointer}
        >
          <defs>
            <clipPath id={`clip-${title.replace(/[^a-z0-9]/gi, '')}`}>
              <rect x={PAD.left} y={PAD.top} width={plotW} height={H_PANEL - PAD.top - PAD.bottom} />
            </clipPath>
          </defs>

          {/* Sign-chart shading */}
          {signBands.map((b, i) => (
            <rect
              key={i}
              x={toX(b.x1)}
              y={PAD.top}
              width={Math.max(0, toX(b.x2) - toX(b.x1))}
              height={H_PANEL - PAD.top - PAD.bottom}
              fill={
                shadeMode === 'slope'
                  ? b.pos
                    ? '#10b981'
                    : '#f43f5e'
                  : b.pos
                    ? '#3b82f6'
                    : '#f59e0b'
              }
              fillOpacity={0.09}
            />
          ))}

          {/* Axes */}
          <line
            x1={PAD.left}
            y1={toY(0)}
            x2={W - PAD.right}
            y2={toY(0)}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.3}
          />
          {xMin <= 0 && xMax >= 0 && (
            <line
              x1={toX(0)}
              y1={PAD.top}
              x2={toX(0)}
              y2={H_PANEL - PAD.bottom}
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth={1.1}
            />
          )}

          {/* Vertical hover guide */}
          <line
            x1={toX(xCur)}
            y1={PAD.top}
            x2={toX(xCur)}
            y2={H_PANEL - PAD.bottom}
            className="stroke-slate-500"
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />

          <g clipPath={`url(#clip-${title.replace(/[^a-z0-9]/gi, '')})`}>
            <path d={pathD} fill="none" stroke={stroke} strokeWidth={2.5} />
            <circle cx={toX(xCur)} cy={toY(val)} r={5} fill={stroke} stroke="#ffffff" strokeWidth={1.8} />
          </g>
        </svg>
      </div>
    );
  };

  return (
    <InteractiveCard
      badge="Interactive Diagram 4A"
      title="f, f′, and f″ Triple-Linked Visualizer"
      subtitle="Hover or drag across any panel to see how signs of f′ (increasing/decreasing) and f″ (concavity) govern the shape of f."
      onReset={() => {
        setPresetId('packet22');
        setXCur(0.5);
      }}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setXCur(Number(((p.xDomain[0] + p.xDomain[1]) / 2).toFixed(2)));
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

      {/* Live Sign-Chart Summary */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/50">
        <span className="font-mono font-bold">x = {xCur.toFixed(2)}</span>
        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${
              dfv > 0.04
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                : dfv < -0.04
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
            }`}
          >
            f′: {incDecLabel}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${
              ddfv > 0.04
                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300'
                : ddfv < -0.04
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                  : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
            }`}
          >
            f″: {concLabel}
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {renderPanel('f(x) — Original', preset.fLatex, preset.f, preset.yDom, '#1e4b82', fv)}
        {renderPanel("f′(x) — Slope / Sign Chart", preset.dfLatex, preset.df, preset.dyDom, '#10b981', dfv, 'slope')}
        {renderPanel("f″(x) — Concavity Sign Chart", preset.ddfLatex, preset.ddf, preset.ddyDom, '#3b82f6', ddfv, 'concavity')}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scrub x:</span>
        <input
          type="range"
          min={xMin}
          max={xMax}
          step={0.02}
          value={xCur}
          onChange={(e) => setXCur(parseFloat(e.target.value))}
          className="flex-1"
        />
      </div>
    </InteractiveCard>
  );
};
