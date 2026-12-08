import React, { useMemo, useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

interface MvtPreset {
  id: string;
  label: string;
  formula: string;
  xDomain: [number, number];
  yDomain: [number, number];
  defaultA: number;
  defaultB: number;
  f: (x: number) => number;
  df: (x: number) => number;
}

const PRESETS: MvtPreset[] = [
  {
    id: 'packet23',
    label: 'Packet #23: x³ + x − 1 on [0, 2]',
    formula: '$f(x) = x^3 + x - 1$',
    xDomain: [-0.8, 2.6],
    yDomain: [-3, 12],
    defaultA: 0,
    defaultB: 2,
    f: (x) => x ** 3 + x - 1,
    df: (x) => 3 * x * x + 1,
  },
  {
    id: 'cubic2',
    label: 'Two c-values: x³ − 3x + 1',
    formula: '$f(x) = x^3 - 3x + 1$',
    xDomain: [-2.4, 2.4],
    yDomain: [-4.5, 5.5],
    defaultA: -1.8,
    defaultB: 1.8,
    f: (x) => x ** 3 - 3 * x + 1,
    df: (x) => 3 * x * x - 3,
  },
  {
    id: 'sine',
    label: 'Trig: 2sin(x)',
    formula: '$f(x) = 2\\sin(x)$',
    xDomain: [-0.5, 6.6],
    yDomain: [-2.6, 2.6],
    defaultA: 0.2,
    defaultB: 5.5,
    f: (x) => 2 * Math.sin(x),
    df: (x) => 2 * Math.cos(x),
  },
];

// Numerically find all roots of df(x) - targetSlope = 0 inside (a, b) via sign-change bisection
function findMvtPoints(
  df: (x: number) => number,
  targetSlope: number,
  a: number,
  b: number,
): number[] {
  const roots: number[] = [];
  const samples = 400;
  const g = (x: number) => df(x) - targetSlope;
  let prevX = a + 1e-4;
  let prevG = g(prevX);

  for (let i = 1; i <= samples; i++) {
    const x = a + (i / samples) * (b - a);
    const gx = g(x);
    if (prevG * gx <= 0) {
      let lo = prevX;
      let hi = x;
      let glo = prevG;
      for (let iter = 0; iter < 30; iter++) {
        const mid = 0.5 * (lo + hi);
        const gmid = g(mid);
        if (glo * gmid <= 0) {
          hi = mid;
        } else {
          lo = mid;
          glo = gmid;
        }
      }
      const root = 0.5 * (lo + hi);
      if (root > a + 0.01 && root < b - 0.01) {
        if (roots.every((r) => Math.abs(r - root) > 0.04)) {
          roots.push(root);
        }
      }
    }
    prevX = x;
    prevG = gx;
  }
  return roots;
}

const W = 600;
const H = 320;
const PAD = { left: 46, right: 24, top: 18, bottom: 34 };

export const MvtExplorerDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState('packet23');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [a, setA] = useState(preset.defaultA);
  const [b, setB] = useState(preset.defaultB);

  const selectPreset = (id: string) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setA(next.defaultA);
    setB(next.defaultB);
  };

  const [xMin, xMax] = preset.xDomain;
  const [yMin, yMax] = preset.yDomain;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (x: number) => PAD.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => PAD.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const fa = preset.f(a);
  const fb = preset.f(b);
  const secSlope = Math.abs(b - a) < 0.05 ? preset.df(a) : (fb - fa) / (b - a);
  const cPoints = useMemo(() => findMvtPoints(preset.df, secSlope, Math.min(a, b), Math.max(a, b)), [preset, secSlope, a, b]);

  const curveD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const x = xMin + (i / 160) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(preset.f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset]);

  const tanSpan = (xMax - xMin) * 0.24;

  return (
    <InteractiveCard
      badge="Interactive Diagram 4B • Packet #23"
      title="Mean Value Theorem Geometric Explorer"
      subtitle="Move endpoints a and b to tilt the secant line. Every parallel tangent line f′(c) = [f(b)−f(a)]/(b−a) inside (a, b) highlights automatically."
      onReset={() => {
        setA(preset.defaultA);
        setB(preset.defaultB);
      }}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(p.id)}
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

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              <defs>
                <clipPath id="mvt-clip">
                  <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {/* Shaded interval [a, b] */}
              <rect
                x={toX(Math.min(a, b))}
                y={PAD.top}
                width={Math.abs(toX(b) - toX(a))}
                height={plotH}
                fill="#3b82f6"
                fillOpacity={0.07}
              />

              {/* Axes */}
              {yMin <= 0 && yMax >= 0 && (
                <line
                  x1={PAD.left}
                  y1={toY(0)}
                  x2={W - PAD.right}
                  y2={toY(0)}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={1.3}
                />
              )}
              {xMin <= 0 && xMax >= 0 && (
                <line
                  x1={toX(0)}
                  y1={PAD.top}
                  x2={toX(0)}
                  y2={H - PAD.bottom}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={1.3}
                />
              )}

              <g clipPath="url(#mvt-clip)">
                {/* Function curve */}
                <path d={curveD} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={3} />

                {/* Secant line between (a, f(a)) and (b, f(b)) */}
                <line
                  x1={toX(a)}
                  y1={toY(fa)}
                  x2={toX(b)}
                  y2={toY(fb)}
                  stroke="#f97316"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                />

                {/* Parallel tangent lines at each c */}
                {cPoints.map((c, idx) => {
                  const fc = preset.f(c);
                  return (
                    <g key={idx}>
                      <line
                        x1={toX(c)}
                        y1={toY(fc)}
                        x2={toX(c)}
                        y2={H - PAD.bottom}
                        stroke="#10b981"
                        strokeDasharray="3 3"
                        opacity={0.7}
                      />
                      <line
                        x1={toX(c - tanSpan)}
                        y1={toY(fc - secSlope * tanSpan)}
                        x2={toX(c + tanSpan)}
                        y2={toY(fc + secSlope * tanSpan)}
                        stroke="#10b981"
                        strokeWidth={2.6}
                      />
                      <circle cx={toX(c)} cy={toY(fc)} r={6} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
                      <text
                        x={toX(c)}
                        y={toY(fc) - 12}
                        textAnchor="middle"
                        fill="#059669"
                        className="font-mono text-xs font-bold dark:fill-emerald-400"
                      >
                        c{cPoints.length > 1 ? idx + 1 : ''} = {c.toFixed(3)}
                      </text>
                    </g>
                  );
                })}

                {/* Endpoints a and b */}
                <circle cx={toX(a)} cy={toY(fa)} r={5.5} fill="#f97316" stroke="#ffffff" strokeWidth={2} />
                <circle cx={toX(b)} cy={toY(fb)} r={5.5} fill="#f97316" stroke="#ffffff" strokeWidth={2} />
              </g>

              <text x={toX(a)} y={H - 12} textAnchor="middle" className="fill-orange-600 font-mono text-[11px] font-bold">
                a={a.toFixed(2)}
              </text>
              <text x={toX(b)} y={H - 12} textAnchor="middle" className="fill-orange-600 font-mono text-[11px] font-bold">
                b={b.toFixed(2)}
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold">
                <span>Left endpoint a</span>
                <span className="font-mono tabular-nums">{a.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={xMin + 0.1}
                max={b - 0.3}
                step={0.05}
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold">
                <span>Right endpoint b</span>
                <span className="font-mono tabular-nums">{b.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={a + 0.3}
                max={xMax - 0.1}
                step={0.05}
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div>
              <MathText text={preset.formula} />
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
              <span>Secant Slope (Avg Rate)</span>
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                {secSlope.toFixed(3)}
              </span>
            </div>
            <div>
              <div className="mb-1 text-slate-500 dark:text-slate-400">
                Guaranteed MVT point(s) in (a, b):
              </div>
              {cPoints.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {cPoints.map((c, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-emerald-100 px-2.5 py-1 font-mono font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                    >
                      c = {c.toFixed(3)}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-slate-400">Widen interval [a, b]</span>
              )}
            </div>
            {presetId === 'packet23' && Math.abs(a) < 0.05 && Math.abs(b - 2) < 0.05 && (
              <div className="rounded-lg bg-emerald-50/70 p-2 text-[11px] text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                <MathText text="Exact Packet #23 solution: $3c^2+1 = 5 \implies c = \frac{2\sqrt{3}}{3} \approx 1.155$." />
              </div>
            )}
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
};
