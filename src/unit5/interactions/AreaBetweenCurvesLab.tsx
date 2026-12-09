import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathText } from '../../components/MathText';

interface CurvePair {
  id: string;
  label: string;
  fName: string;
  gName: string;
  f: (x: number) => number;
  g: (x: number) => number;
  xDomain: [number, number];
  yDomain: [number, number];
  interval: [number, number];
  intersections: number[];
  subintervals: {
    range: [number, number];
    top: 'f' | 'g';
    area: number;
    areaLatex: string;
  }[];
  totalAreaLatex: string;
  note: string;
}

const PAIRS: CurvePair[] = [
  {
    id: 'anchor9a',
    label: 'Anchor Ex 9a: y = x + 2 and y = x²',
    fName: 'f(x) = x + 2',
    gName: 'g(x) = x²',
    f: (x) => x + 2,
    g: (x) => x * x,
    xDomain: [-1.5, 2.5],
    yDomain: [-0.5, 5],
    interval: [-1, 2],
    intersections: [-1, 2],
    subintervals: [{ range: [-1, 2], top: 'f', area: 4.5, areaLatex: '$\\frac{9}{2} = 4.5$' }],
    totalAreaLatex: '$\\frac{9}{2} = 4.5$',
    note: 'Intersections at $x = -1$ and $x = 2$. No interior crossings—$f(x)=x+2$ stays on top throughout $[-1, 2]$.',
  },
  {
    id: 'anchor9b',
    label: 'Anchor Ex 9b: Switching Order y = x and y = x² on [−1, 2]',
    fName: 'f(x) = x',
    gName: 'g(x) = x²',
    f: (x) => x,
    g: (x) => x * x,
    xDomain: [-1.3, 2.3],
    yDomain: [-1.4, 4.4],
    interval: [-1, 2],
    intersections: [0, 1],
    subintervals: [
      { range: [-1, 0], top: 'g', area: 5 / 6, areaLatex: '$\\frac{5}{6}$' },
      { range: [0, 1], top: 'f', area: 1 / 6, areaLatex: '$\\frac{1}{6}$' },
      { range: [1, 2], top: 'g', area: 5 / 6, areaLatex: '$\\frac{5}{6}$' },
    ],
    totalAreaLatex: '$\\frac{5}{6} + \\frac{1}{6} + \\frac{5}{6} = \\frac{11}{6} \\approx 1.833$',
    note: 'Curves cross at $x = 0$ and $x = 1$ inside $[-1, 2]$, so you MUST split into 3 subintervals and reverse the subtraction on $[0, 1]$!',
  },
  {
    id: 'below-axis',
    label: 'Both Below Axis: y = −1 and y = x² − 5 on [−2, 2]',
    fName: 'f(x) = −1',
    gName: 'g(x) = x² − 5',
    f: () => -1,
    g: (x) => x * x - 5,
    xDomain: [-2.5, 2.5],
    yDomain: [-5.6, 1],
    interval: [-2, 2],
    intersections: [-2, 2],
    subintervals: [{ range: [-2, 2], top: 'f', area: 32 / 3, areaLatex: '$\\frac{32}{3} \\approx 10.667$' }],
    totalAreaLatex: '$\\frac{32}{3} \\approx 10.667$',
    note: 'Even though both curves lie below the $x$-axis, Top minus Bottom $((-1) - (x^2 - 5) = 4 - x^2)$ is positive and gives exact geometric area!',
  },
];

const W = 580;
const H = 280;
const PAD = { left: 46, right: 20, top: 18, bottom: 32 };

export const AreaBetweenCurvesLab: React.FC = () => {
  const [pairId, setPairId] = useState('anchor9b');
  const pair = PAIRS.find((p) => p.id === pairId) ?? PAIRS[0];

  // User picks Top curve ('f' or 'g') for each subinterval
  const [userTops, setUserTops] = useState<Record<number, 'f' | 'g'>>({});
  const [checked, setChecked] = useState(false);

  const selectPair = (id: string) => {
    setPairId(id);
    setUserTops({});
    setChecked(false);
  };

  const [xMin, xMax] = pair.xDomain;
  const [yMin, yMax] = pair.yDomain;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const toX = (x: number) => PAD.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => PAD.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const { fPath, gPath, subPolys } = useMemo(() => {
    const fp: string[] = [];
    const gp: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      fp.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(pair.f(x)).toFixed(1)}`);
      gp.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(pair.g(x)).toFixed(1)}`);
    }

    const polys = pair.subintervals.map((sub) => {
      const [s0, s1] = sub.range;
      const topPts: string[] = [];
      const botPts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const x = s0 + (i / 40) * (s1 - s0);
        const yTop = sub.top === 'f' ? pair.f(x) : pair.g(x);
        const yBot = sub.top === 'f' ? pair.g(x) : pair.f(x);
        topPts.push(`${toX(x).toFixed(1)},${toY(yTop).toFixed(1)}`);
        botPts.unshift(`${toX(x).toFixed(1)},${toY(yBot).toFixed(1)}`);
      }
      return [...topPts, ...botPts].join(' ');
    });

    return { fPath: fp.join(' '), gPath: gp.join(' '), subPolys: polys };
  }, [pair]);

  const allPicked = pair.subintervals.every((_, i) => userTops[i] !== undefined);
  const allCorrect = pair.subintervals.every((sub, i) => userTops[i] === sub.top);

  return (
    <InteractiveCard
      badge="Interaction 6 • Section 5.4 Area Between Curves"
      title="Area Between Curves & Crossing-Split Explorer"
      subtitle="Inspect where two curves intersect, identify which curve is on top on EVERY subinterval, and verify the exact top-minus-bottom setup."
      onReset={() => selectPair(pairId)}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {PAIRS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPair(p.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              p.id === pairId
                ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* SVG */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> {pair.fName}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-violet-600 dark:text-violet-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> {pair.gName}
                </span>
              </div>
              <span className="font-mono text-slate-500">
                Intersections: x = {pair.intersections.join(', ')}
              </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              <defs>
                <clipPath id="area-curves-clip">
                  <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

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
                  strokeWidth={1.2}
                />
              )}

              <g clipPath="url(#area-curves-clip)">
                {/* Shaded regions */}
                {subPolys.map((pts, idx) => (
                  <polygon
                    key={idx}
                    points={pts}
                    fill={pair.subintervals[idx].top === 'f' ? '#3b82f6' : '#8b5cf6'}
                    fillOpacity={0.25}
                  />
                ))}

                {/* Split lines at intersections */}
                {pair.intersections.map((ix) => (
                  <line
                    key={`sp-${ix}`}
                    x1={toX(ix)}
                    y1={PAD.top}
                    x2={toX(ix)}
                    y2={H - PAD.bottom}
                    stroke="#f59e0b"
                    strokeDasharray="4 4"
                    strokeWidth={1.4}
                  />
                ))}

                <path d={fPath} fill="none" stroke="#2563eb" strokeWidth={2.8} />
                <path d={gPath} fill="none" stroke="#7c3aed" strokeWidth={2.8} />

                {/* Intersection dots */}
                {pair.intersections.map((ix) => (
                  <circle
                    key={`dot-${ix}`}
                    cx={toX(ix)}
                    cy={toY(pair.f(ix))}
                    r={5.5}
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                ))}
              </g>

              {pair.intersections.map((ix) => (
                <text
                  key={`xl-${ix}`}
                  x={toX(ix)}
                  y={H - 10}
                  textAnchor="middle"
                  className="fill-amber-700 font-mono text-[10px] font-bold dark:fill-amber-400"
                >
                  x={ix}
                </text>
              ))}
            </svg>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            <MathText text={pair.note} />
          </p>
        </div>

        {/* Interactive Top/Bottom Selector */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
            <div className="mb-2.5 font-bold text-slate-800 dark:text-slate-200">
              Choose the correct (Top − Bottom) integrand on each subinterval:
            </div>
            <div className="space-y-3">
              {pair.subintervals.map((sub, idx) => {
                const picked = userTops[idx];
                return (
                  <div key={idx} className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                    <div className="mb-2 flex items-center justify-between font-mono font-semibold">
                      <span>
                        Subinterval [{sub.range[0]}, {sub.range[1]}]
                      </span>
                      {checked && (
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Area = <MathText text={sub.areaLatex} />
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setUserTops((prev) => ({ ...prev, [idx]: 'f' }));
                          setChecked(false);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 font-semibold transition ${
                          picked === 'f'
                            ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200'
                            : 'border-slate-200 text-slate-600 hover:border-blue-300 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        f(x) − g(x)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserTops((prev) => ({ ...prev, [idx]: 'g' }));
                          setChecked(false);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 font-semibold transition ${
                          picked === 'g'
                            ? 'border-violet-600 bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-200'
                            : 'border-slate-200 text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        g(x) − f(x)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!allPicked}
              onClick={() => setChecked(true)}
              className="mt-3 w-full rounded-lg bg-navy-700 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 disabled:opacity-40 dark:bg-blue-600"
            >
              Verify Top − Bottom Setup
            </button>
          </div>

          {checked && (
            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                allCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-100'
              }`}
            >
              <div className="mb-1 flex items-center gap-1.5 font-bold">
                {allCorrect ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-600" />
                )}
                {allCorrect
                  ? 'Every subinterval is oriented Top − Bottom!'
                  : 'Check which curve lies higher at a test point inside each subinterval!'}
              </div>
              <div>
                Total Geometric Area: <MathText text={pair.totalAreaLatex} />
              </div>
            </div>
          )}
        </div>
      </div>
    </InteractiveCard>
  );
};
