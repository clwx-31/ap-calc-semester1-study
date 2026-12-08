import React, { useMemo, useRef, useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

interface Preset {
  id: string;
  label: string;
  formula: string;
  f: (x: number) => number;
  df: (x: number) => number;
  xDomain: [number, number];
  yDomain: [number, number];
  defaultA: number;
  defaultH: number;
  aRange: [number, number];
  hRange: [number, number];
  unit?: string;
}

const PRESETS: Preset[] = [
  {
    id: 'quadratic',
    label: 'Parabola  f(x) = x²',
    formula: '$f(x) = x^2$',
    f: (x) => x * x,
    df: (x) => 2 * x,
    xDomain: [-1.5, 4.5],
    yDomain: [-1, 17],
    defaultA: 1,
    defaultH: 2,
    aRange: [-1, 3],
    hRange: [-2, 2.5],
  },
  {
    id: 'lunar',
    label: 'Packet #2: Lunar Projectile',
    formula: '$h(t) = 58t - 0.83t^2$',
    f: (t) => 58 * t - 0.83 * t * t,
    df: (t) => 58 - 1.66 * t,
    xDomain: [0, 3.2],
    yDomain: [0, 185],
    defaultA: 1,
    defaultH: 1,
    aRange: [0.3, 2],
    hRange: [-0.8, 1.5],
    unit: 'm/s',
  },
  {
    id: 'inv-sqrt',
    label: 'Packet #8a: y = 1/√x',
    formula: '$f(x) = \\frac{1}{\\sqrt{x}}$',
    f: (x) => 1 / Math.sqrt(Math.max(0.05, x)),
    df: (x) => -0.5 * Math.pow(Math.max(0.05, x), -1.5),
    xDomain: [0.2, 5],
    yDomain: [0, 2.5],
    defaultA: 1,
    defaultH: 2,
    aRange: [0.4, 3.5],
    hRange: [-0.6, 2.5],
  },
  {
    id: 'sine',
    label: 'Sine Wave  f(x) = 2sin(x)',
    formula: '$f(x) = 2\\sin(x)$',
    f: (x) => 2 * Math.sin(x),
    df: (x) => 2 * Math.cos(x),
    xDomain: [-1, 6.5],
    yDomain: [-2.6, 2.6],
    defaultA: 0.8,
    defaultH: 1.8,
    aRange: [0, 5],
    hRange: [-1.5, 2.5],
  },
];

const W = 620;
const H = 340;
const PAD = { left: 48, right: 24, top: 20, bottom: 38 };

export const SecantTangentDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('quadratic');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const [a, setA] = useState<number>(preset.defaultA);
  const [h, setH] = useState<number>(preset.defaultH);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [dragging, setDragging] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const selectPreset = (id: string) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setA(next.defaultA);
    setH(next.defaultH);
  };

  const reset = () => {
    setA(preset.defaultA);
    setH(preset.defaultH);
    setShowTangent(true);
  };

  const [xMin, xMax] = preset.xDomain;
  const [yMin, yMax] = preset.yDomain;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (x: number) => PAD.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => PAD.top + ((yMax - y) / (yMax - yMin)) * plotH;
  const fromSvgX = (sx: number) => xMin + ((sx - PAD.left) / plotW) * (xMax - xMin);

  const safeH = Math.abs(h) < 0.0005 ? (h >= 0 ? 0.0005 : -0.0005) : h;
  const qx = Math.min(xMax - 0.05, Math.max(xMin + 0.05, a + safeH));
  const effH = qx - a;
  const fa = preset.f(a);
  const fq = preset.f(qx);
  const secantSlope = Math.abs(effH) < 1e-6 ? preset.df(a) : (fq - fa) / effH;
  const tangentSlope = preset.df(a);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = preset.f(x);
      if (Number.isFinite(y)) {
        pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`);
      }
    }
    return pts.join(' ');
  }, [preset, xMin, xMax, yMin, yMax]);

  const makeLineCoords = (slope: number) => {
    const yAtMin = fa + slope * (xMin - a);
    const yAtMax = fa + slope * (xMax - a);
    return { x1: toX(xMin), y1: toY(yAtMin), x2: toX(xMax), y2: toY(yAtMax) };
  };

  const secLine = makeLineCoords(secantSlope);
  const tanLine = makeLineCoords(tangentSlope);

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const worldX = fromSvgX(sx);
    const nextH = Math.max(preset.hRange[0], Math.min(preset.hRange[1], worldX - a));
    setH(Number(nextH.toFixed(3)));
  };

  const xTicks = useMemo(() => {
    const step = (xMax - xMin) / 5;
    return Array.from({ length: 6 }, (_, i) => Number((xMin + i * step).toFixed(1)));
  }, [xMin, xMax]);

  const yTicks = useMemo(() => {
    const step = (yMax - yMin) / 4;
    return Array.from({ length: 5 }, (_, i) => Number((yMin + i * step).toFixed(1)));
  }, [yMin, yMax]);

  return (
    <InteractiveCard
      badge="Interactive Diagram 1A"
      title="Secant-to-Tangent Explorer"
      subtitle="Drag the orange point Q directly on the graph (or slide h toward 0) to watch the average rate of change converge to the instantaneous derivative."
      onReset={reset}
    >
      {/* Preset buttons */}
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
        {/* SVG Canvas */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto w-full select-none touch-none"
              onPointerMove={handlePointer}
              onPointerUp={() => setDragging(false)}
              onPointerLeave={() => setDragging(false)}
            >
              <defs>
                <clipPath id="secant-plot-clip">
                  <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {/* Grid */}
              {xTicks.map((t) => (
                <g key={`x-${t}`}>
                  <line
                    x1={toX(t)}
                    y1={PAD.top}
                    x2={toX(t)}
                    y2={H - PAD.bottom}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth={1}
                  />
                  <text
                    x={toX(t)}
                    y={H - PAD.bottom + 18}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                  >
                    {t}
                  </text>
                </g>
              ))}
              {yTicks.map((t) => (
                <g key={`y-${t}`}>
                  <line
                    x1={PAD.left}
                    y1={toY(t)}
                    x2={W - PAD.right}
                    y2={toY(t)}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth={1}
                  />
                  <text
                    x={PAD.left - 8}
                    y={toY(t) + 4}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                  >
                    {t}
                  </text>
                </g>
              ))}

              {/* Axes */}
              {xMin <= 0 && xMax >= 0 && (
                <line
                  x1={toX(0)}
                  y1={PAD.top}
                  x2={toX(0)}
                  y2={H - PAD.bottom}
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth={1.5}
                />
              )}
              {yMin <= 0 && yMax >= 0 && (
                <line
                  x1={PAD.left}
                  y1={toY(0)}
                  x2={W - PAD.right}
                  y2={toY(0)}
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth={1.5}
                />
              )}

              <g clipPath="url(#secant-plot-clip)">
                {/* Delta x / Delta y slope triangle */}
                <path
                  d={`M ${toX(a)} ${toY(fa)} L ${toX(qx)} ${toY(fa)} L ${toX(qx)} ${toY(fq)}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  opacity={0.75}
                />

                {/* Tangent line */}
                {showTangent && (
                  <line
                    x1={tanLine.x1}
                    y1={tanLine.y1}
                    x2={tanLine.x2}
                    y2={tanLine.y2}
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                )}

                {/* Secant line */}
                <line
                  x1={secLine.x1}
                  y1={secLine.y1}
                  x2={secLine.x2}
                  y2={secLine.y2}
                  stroke="#f97316"
                  strokeWidth={2.4}
                />

                {/* Function Curve */}
                <path
                  d={curvePath}
                  fill="none"
                  className="stroke-navy-700 dark:stroke-blue-400"
                  strokeWidth={3}
                />

                {/* Point P(a, f(a)) */}
                <circle
                  cx={toX(a)}
                  cy={toY(fa)}
                  r={6}
                  className="fill-navy-700 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                  strokeWidth={2}
                />
                <text
                  x={toX(a) - 10}
                  y={toY(fa) - 12}
                  className="fill-navy-800 text-xs font-bold dark:fill-blue-200"
                >
                  P
                </text>

                {/* Draggable Point Q(a+h, f(a+h)) */}
                <circle
                  cx={toX(qx)}
                  cy={toY(fq)}
                  r={11}
                  fill="#f97316"
                  fillOpacity={0.2}
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragging(true);
                  }}
                />
                <circle
                  cx={toX(qx)}
                  cy={toY(fq)}
                  r={6.5}
                  fill="#f97316"
                  stroke="#ffffff"
                  strokeWidth={2}
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragging(true);
                  }}
                />
                <text
                  x={toX(qx) + 10}
                  y={toY(fq) - 10}
                  fill="#ea580c"
                  className="text-xs font-bold"
                >
                  Q (drag)
                </text>
              </g>
            </svg>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> Secant Line (Avg Rate)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Tangent Line (Instantaneous)
              </span>
            </div>
            <MathText text={preset.formula} />
          </div>
        </div>

        {/* Controls & Live Readout */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Base point a</span>
                <span className="font-mono tabular-nums text-navy-700 dark:text-blue-300">
                  {a.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={preset.aRange[0]}
                max={preset.aRange[1]}
                step={0.05}
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Step size h = Δx</span>
                <span className="font-mono tabular-nums text-orange-600 dark:text-orange-400">
                  {effH.toFixed(3)}
                </span>
              </div>
              <input
                type="range"
                min={preset.hRange[0]}
                max={preset.hRange[1]}
                step={0.005}
                value={h}
                onChange={(e) => setH(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[1, 0.5, 0.1, 0.01, 0.001].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setH(val)}
                    className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 transition hover:border-orange-400 hover:text-orange-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    h={val}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showTangent}
                onChange={(e) => setShowTangent(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-600"
              />
              Show true tangent line at P
            </label>
          </div>

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Secant Slope <MathText text="$\frac{f(a+h)-f(a)}{h}$" />
              </span>
              <span className="font-mono text-base font-bold tabular-nums text-orange-600 dark:text-orange-400">
                {secantSlope.toFixed(3)} {preset.unit ?? ''}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Tangent Slope <MathText text="$f'(a)$" />
              </span>
              <span className="font-mono text-base font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {tangentSlope.toFixed(3)} {preset.unit ?? ''}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Error |m_sec − f′(a)|</span>
              <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                {Math.abs(secantSlope - tangentSlope).toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
};
