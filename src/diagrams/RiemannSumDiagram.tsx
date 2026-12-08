import React, { useMemo, useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

type Method = 'left' | 'right' | 'midpoint' | 'trapezoid';

interface IntegralPreset {
  id: string;
  label: string;
  latex: string;
  a: number;
  b: number;
  yDomain: [number, number];
  f: (x: number) => number;
  exactIntegral: number;
  exactLatex: string;
}

// Packet #28 geometric g(x): (0,4)->(2,0), lower semicircle center (4,0) r=2 on [2,6], (6,0)->(7,1)
const packet28G = (x: number) => {
  if (x <= 2) return 4 - 2 * x;
  if (x <= 6) return -Math.sqrt(Math.max(0, 4 - (x - 4) * (x - 4)));
  return x - 6;
};

const PRESETS: IntegralPreset[] = [
  {
    id: 'quad',
    label: 'f(x) = x² on [0, 3]',
    latex: '$\\int_0^3 x^2\\,dx$',
    a: 0,
    b: 3,
    yDomain: [-0.8, 9.8],
    f: (x) => x * x,
    exactIntegral: 9,
    exactLatex: '$9$',
  },
  {
    id: 'signed',
    label: 'Signed Area: 4 − x² on [0, 3]',
    latex: '$\\int_0^3 (4-x^2)\\,dx$',
    a: 0,
    b: 3,
    yDomain: [-5.5, 4.8],
    f: (x) => 4 - x * x,
    exactIntegral: 3,
    exactLatex: '$3$',
  },
  {
    id: 'sine',
    label: 'Trig: sin(x) + 1.5 on [0, 2π]',
    latex: '$\\int_0^{2\\pi} (\\sin x + 1.5)\\,dx$',
    a: 0,
    b: 2 * Math.PI,
    yDomain: [-0.4, 3],
    f: (x) => Math.sin(x) + 1.5,
    exactIntegral: 3 * Math.PI,
    exactLatex: '$3\\pi \\approx 9.425$',
  },
  {
    id: 'packet28',
    label: 'Packet #28: Geometric g(x) on [0, 7]',
    latex: '$\\int_0^7 g(x)\\,dx$',
    a: 0,
    b: 7,
    yDomain: [-2.6, 4.6],
    f: packet28G,
    exactIntegral: 4.5 - 2 * Math.PI,
    exactLatex: '$4.5 - 2\\pi \\approx -1.783$',
  },
];

const W = 620;
const H = 330;
const PAD = { left: 46, right: 24, top: 20, bottom: 36 };

export const RiemannSumDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState('quad');
  const [method, setMethod] = useState<Method>('left');
  const [n, setN] = useState<number>(6);
  const [showAvgBar, setShowAvgBar] = useState<boolean>(false);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const { a, b, yDomain, f, exactIntegral } = preset;
  const [yMin, yMax] = yDomain;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (x: number) => PAD.left + ((x - a) / (b - a)) * plotW;
  const toY = (y: number) => PAD.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const dx = (b - a) / n;

  const { shapes, approxSum } = useMemo(() => {
    let sum = 0;
    const list: { x0: number; x1: number; y0: number; y1: number; signedVal: number }[] = [];
    for (let i = 0; i < n; i++) {
      const x0 = a + i * dx;
      const x1 = x0 + dx;
      if (method === 'trapezoid') {
        const y0 = f(x0);
        const y1 = f(x1);
        const area = 0.5 * (y0 + y1) * dx;
        sum += area;
        list.push({ x0, x1, y0, y1, signedVal: area });
      } else {
        const sampleX = method === 'left' ? x0 : method === 'right' ? x1 : 0.5 * (x0 + x1);
        const yVal = f(sampleX);
        const area = yVal * dx;
        sum += area;
        list.push({ x0, x1, y0: yVal, y1: yVal, signedVal: area });
      }
    }
    return { shapes: list, approxSum: sum };
  }, [preset, method, n]);

  const curveD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = a + (i / 200) * (b - a);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset]);

  const avgValue = exactIntegral / (b - a);
  const absError = Math.abs(approxSum - exactIntegral);

  return (
    <InteractiveCard
      badge="Interactive Diagram 6A • Packet #28 & #29"
      title="Interactive Riemann Sum & Definite Integral Explorer"
      subtitle="Switch between Left, Right, Midpoint, and Trapezoidal approximations and increase n up to 100 to watch the signed sum converge to the exact integral."
      onReset={() => {
        setPresetId('quad');
        setMethod('left');
        setN(6);
        setShowAvgBar(false);
      }}
    >
      {/* Preset selector */}
      <div className="mb-3 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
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

      {/* Method selector */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
          {(['left', 'right', 'midpoint', 'trapezoid'] as Method[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                method === m
                  ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={showAvgBar}
            onChange={(e) => setShowAvgBar(e.target.checked)}
            className="h-4 w-4 rounded accent-violet-600"
          />
          Show Average Value line <MathText text="$f_{\text{avg}}$" />
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              <defs>
                <clipPath id="riemann-clip">
                  <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {/* Zero axis */}
              <line
                x1={PAD.left}
                y1={toY(0)}
                x2={W - PAD.right}
                y2={toY(0)}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.5}
              />
              <line
                x1={PAD.left}
                y1={PAD.top}
                x2={PAD.left}
                y2={H - PAD.bottom}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth={1.2}
              />

              <g clipPath="url(#riemann-clip)">
                {/* Rectangles / Trapezoids */}
                {shapes.map((s, idx) => {
                  const pos = s.signedVal >= 0;
                  const fill = pos ? '#10b981' : '#f43f5e';
                  const stroke = pos ? '#047857' : '#be123c';
                  const yZero = toY(0);
                  const pts = `${toX(s.x0).toFixed(1)},${yZero.toFixed(1)} ${toX(s.x0).toFixed(1)},${toY(s.y0).toFixed(1)} ${toX(s.x1).toFixed(1)},${toY(s.y1).toFixed(1)} ${toX(s.x1).toFixed(1)},${yZero.toFixed(1)}`;
                  return (
                    <polygon
                      key={idx}
                      points={pts}
                      fill={fill}
                      fillOpacity={0.28}
                      stroke={stroke}
                      strokeWidth={n > 50 ? 0.5 : 1.2}
                    />
                  );
                })}

                {/* Average value dashed bar */}
                {showAvgBar && (
                  <>
                    <line
                      x1={PAD.left}
                      y1={toY(avgValue)}
                      x2={W - PAD.right}
                      y2={toY(avgValue)}
                      stroke="#7c3aed"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                    />
                    <text
                      x={W - PAD.right - 8}
                      y={toY(avgValue) - 6}
                      textAnchor="end"
                      fill="#7c3aed"
                      className="font-mono text-[11px] font-bold"
                    >
                      f_avg = {avgValue.toFixed(3)}
                    </text>
                  </>
                )}

                {/* Function Curve */}
                <path d={curveD} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={2.8} />
              </g>

              {/* Axis labels */}
              <text x={toX(a)} y={H - 12} textAnchor="middle" className="fill-slate-500 font-mono text-[11px]">
                a={a.toFixed(1)}
              </text>
              <text x={toX(b)} y={H - 12} textAnchor="middle" className="fill-slate-500 font-mono text-[11px]">
                b={b.toFixed(2)}
              </text>
            </svg>
          </div>
          <div className="mt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/70" /> Positive area (+ above x-axis)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500/70" /> Negative area (− below x-axis)
            </span>
          </div>
        </div>

        {/* Slider & Metrics */}
        <div className="space-y-4 lg:col-span-4">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Subintervals n</span>
              <span className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
                n = {n}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={100}
              step={1}
              value={n}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-full"
            />
            <div className="flex flex-wrap gap-1.5">
              {[4, 6, 12, 25, 50, 100].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setN(v)}
                  className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  n={v}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Width <MathText text={`$\\Delta x = \\frac{b-a}{n} = ${dx.toFixed(4)}$`} />
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Target Integral</span>
              <MathText text={preset.latex} />
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
              <span className="capitalize">{method} Sum</span>
              <span className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
                {approxSum.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Exact Value</span>
              <span className="font-mono text-sm font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {exactIntegral.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Absolute Error</span>
              <span className="font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                {absError.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
              <span>Average Value</span>
              <span className="font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
                {avgValue.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
};
