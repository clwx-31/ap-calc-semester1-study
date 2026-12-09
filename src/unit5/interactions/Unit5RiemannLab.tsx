import React, { useMemo, useState } from 'react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathText } from '../../components/MathText';
import {
  computeTableRiemann,
  computeUniformRiemann,
  type RiemannMethod,
  type TablePoint,
} from '../mathEngine';

interface RiemannPreset {
  id: string;
  label: string;
  kind: 'formula' | 'table';
  formulaLatex: string;
  interval: [number, number];
  yDomain: [number, number];
  f?: (x: number) => number;
  points?: TablePoint[];
  exact?: number;
  exactLabel: string;
  units?: string;
  overUnderNote: string;
  midpointUnavailableReason?: string;
}

const PRESETS: RiemannPreset[] = [
  {
    id: 'inc-pos',
    label: '1. Positive Increasing (x² on [0,4])',
    kind: 'formula',
    formulaLatex: '$f(x) = x^2$ on $[0, 4]$ (Anchor Ex 2)',
    interval: [0, 4],
    yDomain: [-1, 17],
    f: (x) => x * x,
    exact: 64 / 3,
    exactLabel: '$\\frac{64}{3} \\approx 21.333$',
    overUnderNote:
      'Increasing & Concave Up on $[0, 4]$: guaranteed $L_n \\le M_n \\le \\int_0^4 x^2\\,dx \\le T_n \\le R_n$.',
  },
  {
    id: 'dec-pos',
    label: '2. Decreasing Concave-Down (9−x²)',
    kind: 'formula',
    formulaLatex: '$f(x) = 9 - x^2$ on $[0, 3]$',
    interval: [0, 3],
    yDomain: [-1, 10],
    f: (x) => 9 - x * x,
    exact: 18,
    exactLabel: '$18$',
    overUnderNote:
      'Decreasing & Concave Down on $[0, 3]$: guaranteed $R_n \\le T_n \\le \\int_0^3 (9-x^2)\\,dx \\le M_n \\le L_n$.',
  },
  {
    id: 'neg-below',
    label: '3. Below x-Axis (−x² on [0,4])',
    kind: 'formula',
    formulaLatex: '$f(x) = -x^2$ on $[0, 4]$ (Anchor Ex 2)',
    interval: [0, 4],
    yDomain: [-17, 1.5],
    f: (x) => -(x * x),
    exact: -64 / 3,
    exactLabel: '$-\\frac{64}{3} \\approx -21.333$',
    overUnderNote:
      'Decreasing & Concave Down (below axis!): $T_4 = -22 < -21.333 < -21 = M_4$. "Over" still means greater on the number line!',
  },
  {
    id: 'sign-change',
    label: '4. Sign-Changing (x²−4 on [0,3])',
    kind: 'formula',
    formulaLatex: '$f(x) = x^2 - 4$ on $[0, 3]$',
    interval: [0, 3],
    yDomain: [-5, 6],
    f: (x) => x * x - 4,
    exact: -3,
    exactLabel: '$-3$',
    overUnderNote:
      'Crosses zero at $x = 2$, but STILL increasing & concave up everywhere on $[0, 3]$: $L_n \\le M_n \\le -3 \\le T_n \\le R_n$!',
  },
  {
    id: 'nonuniform-table',
    label: '5. Nonuniform Rate Table (Anchor Ex 1)',
    kind: 'table',
    formulaLatex: 'Rate $r(t)$ gal/min at $t = 0, 1, 3, 6$ (widths $1, 2, 3$)',
    interval: [0, 6],
    yDomain: [0, 6.2],
    points: [
      { x: 0, y: 2 },
      { x: 1, y: 4 },
      { x: 3, y: 3 },
      { x: 6, y: 5 },
    ],
    exactLabel: 'Not determined (22 gal if piecewise linear)',
    units: 'gal',
    overUnderNote:
      'Table goes $2 \\to 4 \\to 3 \\to 5$ (non-monotonic): NO global over/under conclusion is justified from this table alone!',
    midpointUnavailableReason:
      'Midpoint requires $r(0.5), r(2), r(4.5)$, which are NOT in the table. We never fabricate missing data!',
  },
  {
    id: 'missing-mid-table',
    label: '6. Missing-Midpoint Velocity Table',
    kind: 'table',
    formulaLatex: 'Velocity $v(t)$ m/s at $t = 0, 2, 5, 9$ (widths $2, 3, 4$)',
    interval: [0, 9],
    yDomain: [0, 9.5],
    points: [
      { x: 0, y: 3 },
      { x: 2, y: 5 },
      { x: 5, y: 8 },
      { x: 9, y: 6 },
    ],
    exactLabel: 'Not determined from 4 discrete readings',
    units: 'm',
    overUnderNote:
      'Because spacing is unequal ($2, 3, 4$) and readings are discrete, compute each subinterval separately; midpoint inputs ($1, 3.5, 7$) are missing.',
    midpointUnavailableReason:
      'Midpoint sum is NOT determined from this table alone because $v(1)$, $v(3.5)$, and $v(7)$ are not recorded.',
  },
];

const W = 600;
const H = 290;
const PAD = { left: 48, right: 20, top: 18, bottom: 34 };

export const Unit5RiemannLab: React.FC = () => {
  const [presetId, setPresetId] = useState('inc-pos');
  const [method, setMethod] = useState<RiemannMethod>('left');
  const [n, setN] = useState(4);
  const [showLabels, setShowLabels] = useState(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [a, b] = preset.interval;
  const [yMin, yMax] = preset.yDomain;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (x: number) => PAD.left + ((x - a) / (b - a)) * plotW;
  const toY = (y: number) => PAD.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const result = useMemo(() => {
    if (preset.kind === 'formula' && preset.f) {
      return computeUniformRiemann(preset.f, a, b, n, method);
    }
    if (preset.kind === 'table' && preset.points) {
      return computeTableRiemann(preset.points, method);
    }
    return null;
  }, [preset, n, method]);

  const curvePath = useMemo(() => {
    if (preset.kind === 'formula' && preset.f) {
      const pts: string[] = [];
      for (let i = 0; i <= 140; i++) {
        const x = a + (i / 140) * (b - a);
        pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(preset.f(x)).toFixed(1)}`);
      }
      return pts.join(' ');
    }
    if (preset.points) {
      return preset.points
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`)
        .join(' ');
    }
    return '';
  }, [preset]);

  const signedError =
    result && preset.exact !== undefined ? result.total - preset.exact : null;

  return (
    <InteractiveCard
      badge="Interaction 1 • Sections 5.1, 5.2, 7.5"
      title="Riemann Sums & Nonuniform Table Lab"
      subtitle="Compare Left, Right, Midpoint, and Trapezoid on formulas and unequally spaced tables—with synchronized term-by-term math."
      onReset={() => {
        setPresetId('inc-pos');
        setMethod('left');
        setN(4);
        setShowLabels(true);
      }}
    >
      {/* Preset Buttons */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              p.id === presetId
                ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Method + n + Labels controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
          {(['left', 'right', 'midpoint', 'trapezoid'] as RiemannMethod[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                method === m
                  ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {preset.kind === 'formula' ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">n = {n}</span>
              <input
                type="range"
                min={2}
                max={12}
                step={1}
                value={n}
                onChange={(e) => setN(parseInt(e.target.value, 10))}
                className="w-28"
                aria-label="Number of subintervals"
              />
              <span className="font-mono text-slate-500">Δx = {((b - a) / n).toFixed(2)}</span>
            </div>
          ) : (
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
              Fixed 3 table subintervals (no fabricated samples)
            </span>
          )}

          <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              className="h-4 w-4 accent-navy-700"
            />
            Show labels
          </label>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* SVG Plot */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
              <MathText text={preset.formulaLatex} />
              <span className="font-mono text-slate-500">
                [{a}, {b}]
              </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              <defs>
                <clipPath id="u5-riemann-clip">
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

              <g clipPath="url(#u5-riemann-clip)">
                {/* Shapes */}
                {result?.terms.map((term, idx) => {
                  const pos = term.contribution >= 0;
                  const fill = pos ? '#10b981' : '#f43f5e';
                  const stroke = pos ? '#047857' : '#be123c';
                  const y0Px = toY(0);
                  const pts = `${toX(term.x0).toFixed(1)},${y0Px.toFixed(1)} ${toX(term.x0).toFixed(1)},${toY(term.y0).toFixed(1)} ${toX(term.x1).toFixed(1)},${toY(term.y1).toFixed(1)} ${toX(term.x1).toFixed(1)},${y0Px.toFixed(1)}`;
                  const midX = toX(0.5 * (term.x0 + term.x1));
                  return (
                    <g key={idx}>
                      <polygon
                        points={pts}
                        fill={fill}
                        fillOpacity={0.28}
                        stroke={stroke}
                        strokeWidth={1.5}
                      />
                      {term.sampleX !== null && (
                        <circle
                          cx={toX(term.sampleX)}
                          cy={toY(term.height)}
                          r={3.5}
                          fill={stroke}
                        />
                      )}
                      {showLabels && result.terms.length <= 8 && (
                        <text
                          x={midX}
                          y={pos ? Math.min(y0Px - 6, toY(term.height) + 14) : Math.max(y0Px + 14, toY(term.height) - 6)}
                          textAnchor="middle"
                          className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-100"
                        >
                          {term.contribution >= 0 ? '+' : ''}
                          {term.contribution.toFixed(1)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Curve / piecewise segments */}
                <path
                  d={curvePath}
                  fill="none"
                  className="stroke-navy-700 dark:stroke-blue-400"
                  strokeWidth={2.5}
                  strokeDasharray={preset.kind === 'table' ? '5 4' : undefined}
                />

                {/* Table data dots */}
                {preset.points?.map((p, i) => (
                  <circle
                    key={i}
                    cx={toX(p.x)}
                    cy={toY(p.y)}
                    r={5}
                    className="fill-navy-700 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                    strokeWidth={2}
                  />
                ))}
              </g>

              {/* Partition x-labels */}
              {result?.terms.map((term, i) => (
                <text
                  key={`xt-${i}`}
                  x={toX(term.x0)}
                  y={H - 12}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  {Number(term.x0.toFixed(2))}
                </text>
              ))}
              <text x={toX(b)} y={H - 12} textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">
                {b}
              </text>
            </svg>
          </div>
          <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
            <MathText text={preset.overUnderNote} />
          </div>
        </div>

        {/* Term-by-Term Calculation Panel */}
        <div className="space-y-3 lg:col-span-5">
          {result ? (
            <>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Term-by-Term Calculation ({method})
                </div>
                <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1 font-mono text-[11px] tabular-nums">
                  {result.terms.map((term, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-none dark:border-slate-800"
                    >
                      <span className="text-slate-500">
                        [{term.x0.toFixed(2)}, {term.x1.toFixed(2)}] (w={term.width.toFixed(2)})
                      </span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {term.height.toFixed(2)} × {term.width.toFixed(2)} ={' '}
                        <span className={term.contribution >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                          {term.contribution.toFixed(2)}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex justify-between">
                  <span className="font-semibold capitalize">{method} Estimate</span>
                  <span className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
                    {result.total.toFixed(3)} {preset.units ?? ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Exact / Reference</span>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    <MathText text={preset.exactLabel} />
                  </span>
                </div>
                {signedError !== null && (
                  <div className="flex justify-between border-t border-slate-200 pt-2 dark:border-slate-700">
                    <span>Signed Error (Est − Exact)</span>
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        signedError > 0.001
                          ? 'text-amber-600 dark:text-amber-400'
                          : signedError < -0.001
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-emerald-600'
                      }`}
                    >
                      {signedError >= 0 ? '+' : ''}
                      {signedError.toFixed(3)} ({signedError > 0.001 ? 'Over' : signedError < -0.001 ? 'Under' : 'Exact'})
                    </span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
              <div className="mb-1 font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                Midpoint Not Determined From This Table
              </div>
              <MathText text={preset.midpointUnavailableReason ?? 'Missing midpoint samples.'} />
            </div>
          )}
        </div>
      </div>
    </InteractiveCard>
  );
};
