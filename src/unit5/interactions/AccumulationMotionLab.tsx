import React, { useMemo, useState } from 'react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathText } from '../../components/MathText';

interface MotionCase {
  id: string;
  label: string;
  vLatex: string;
  tMax: number;
  s0: number;
  v: (t: number) => number;
  /** Exact signed integral ∫_0^t v(u) du */
  disp: (t: number) => number;
  /** Exact total distance ∫_0^t |v(u)| du */
  dist: (t: number) => number;
  vDomain: [number, number];
  sDomain: [number, number];
  /** True reversal times inside (0, tMax) */
  reversalTimes: number[];
  /** Candidate clickable points for student reversal check */
  candidateTimes: number[];
  candidateExplanations: Record<number, string>;
  extraTrapNote?: string;
}

const CASES: MotionCase[] = [
  {
    id: 'anchor5',
    label: 'Anchor Ex 5: v(t) = 10 − 2t, s(0) = −3',
    vLatex: '$v(t) = 10 - 2t$ m/s, $s(0) = -3$ m on $[0, 7]$',
    tMax: 7,
    s0: -3,
    v: (t) => 10 - 2 * t,
    disp: (t) => 10 * t - t * t,
    dist: (t) => (t <= 5 ? 10 * t - t * t : 25 + (t - 5) * (t - 5)),
    vDomain: [-5, 11],
    sDomain: [-5, 25],
    reversalTimes: [5],
    candidateTimes: [2, 5, 7],
    candidateExplanations: {
      2: 'At $t = 2$, $v(2) = 6 > 0$—that is just a regular interior point, NOT a zero of velocity!',
      5: 'Correct! Solve $10 - 2t = 0 \\implies t = 5$. Velocity switches from $+$ (before 5) to $-$ (after 5), so the object reverses direction and reaches max position $s(5) = 22\\text{ m}$!',
      7: 'At $t = 7$, $v(7) = -4 < 0$ (still moving backward at the endpoint).',
    },
  },
  {
    id: 'non-reverse',
    label: 'No Reversal Root: v(t) = (t − 2)², s(0) = 1',
    vLatex: '$v(t) = (t - 2)^2$ m/s, $s(0) = 1$ m on $[0, 4]$',
    tMax: 4,
    s0: 1,
    v: (t) => (t - 2) * (t - 2),
    disp: (t) => (Math.pow(t - 2, 3) + 8) / 3,
    dist: (t) => (Math.pow(t - 2, 3) + 8) / 3,
    vDomain: [-1, 5],
    sDomain: [0, 7],
    reversalTimes: [],
    candidateTimes: [1, 2, 3],
    candidateExplanations: {
      1: 'At $t = 1$, $v(1) = 1 > 0$ (moving forward).',
      2: 'Watch closely! $v(2) = 0$, BUT $v(t) = (t-2)^2 > 0$ on BOTH sides of $t = 2$. The particle pauses instantaneously and keeps moving forward — NO reversal!',
      3: 'At $t = 3$, $v(3) = 1 > 0$ (moving forward).',
    },
  },
  {
    id: 'anchor11',
    label: 'Anchor Ex 11: Speed-Table Zero-Crossing Trap',
    vLatex: '$v(t) = 2 - 2t$ m/s, $s(0) = 0$ m on $[0, 2]$',
    tMax: 2,
    s0: 0,
    v: (t) => 2 - 2 * t,
    disp: (t) => 2 * t - t * t,
    dist: (t) => (t <= 1 ? 2 * t - t * t : 1 + (t - 1) * (t - 1)),
    vDomain: [-2.5, 2.5],
    sDomain: [-0.5, 1.5],
    reversalTimes: [1],
    candidateTimes: [0.5, 1, 1.5],
    candidateExplanations: {
      0.5: 'At $t = 0.5$, $v(0.5) = +1 > 0$.',
      1: 'Correct! $2 - 2t = 0 \\implies t = 1$ splits $[0, 2]$ into two triangles of area $1$ m each (exact distance $2\\text{ m}$, NOT the naive speed trapezoid $4\\text{ m}$!).',
      1.5: 'At $t = 1.5$, $v(1.5) = -1 < 0$.',
    },
    extraTrapNote:
      'Naive speed trapezoid using only $|v(0)|=2$ and $|v(2)|=2$ gives $\\frac{2+2}{2}(2) = 4\\text{ m}$—DOUBLE the true $2\\text{ m}$ distance because it misses the zero crossing at $t = 1$!',
  },
];

const W = 580;
const H_CHART = 175;
const PAD = { left: 52, right: 20, top: 16, bottom: 26 };

export const AccumulationMotionLab: React.FC = () => {
  const [caseId, setCaseId] = useState('anchor5');
  const mc = CASES.find((c) => c.id === caseId) ?? CASES[0];
  const [tMarker, setTMarker] = useState(7);
  const [showPosNeg, setShowPosNeg] = useState(true);
  const [showPositionGraph, setShowPositionGraph] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);

  const selectCase = (id: string) => {
    const next = CASES.find((c) => c.id === id) ?? CASES[0];
    setCaseId(id);
    setTMarker(next.tMax);
    setSelectedCandidate(null);
  };

  const plotW = W - PAD.left - PAD.right;
  const toX = (t: number) => PAD.left + (t / mc.tMax) * plotW;
  const toYv = (y: number) =>
    PAD.top + ((mc.vDomain[1] - y) / (mc.vDomain[1] - mc.vDomain[0])) * (H_CHART - PAD.top - PAD.bottom);
  const toYs = (y: number) =>
    PAD.top + ((mc.sDomain[1] - y) / (mc.sDomain[1] - mc.sDomain[0])) * (H_CHART - PAD.top - PAD.bottom);

  const curDisp = mc.disp(tMarker);
  const curDist = mc.dist(tMarker);
  const curPos = mc.s0 + curDisp;
  const posContrib = (curDist + curDisp) / 2;
  const negContribMag = (curDist - curDisp) / 2;

  const { vPath, sPath, posPoly, negPoly } = useMemo(() => {
    const vp: string[] = [];
    const sp: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const ti = (i / 140) * mc.tMax;
      vp.push(`${i === 0 ? 'M' : 'L'} ${toX(ti).toFixed(1)} ${toYv(mc.v(ti)).toFixed(1)}`);
      sp.push(`${i === 0 ? 'M' : 'L'} ${toX(ti).toFixed(1)} ${toYs(mc.s0 + mc.disp(ti)).toFixed(1)}`);
    }

    // Build positive and negative fill polygons up to tMarker
    const y0 = toYv(0);
    const pPts: string[] = [];
    const nPts: string[] = [];
    const steps = 100;
    for (let i = 0; i <= steps; i++) {
      const ti = (i / steps) * tMarker;
      const vi = mc.v(ti);
      pPts.push(`${toX(ti).toFixed(1)},${toYv(Math.max(0, vi)).toFixed(1)}`);
      nPts.push(`${toX(ti).toFixed(1)},${toYv(Math.min(0, vi)).toFixed(1)}`);
    }
    const posFill =
      tMarker > 0
        ? `${toX(0).toFixed(1)},${y0.toFixed(1)} ${pPts.join(' ')} ${toX(tMarker).toFixed(1)},${y0.toFixed(1)}`
        : '';
    const negFill =
      tMarker > 0
        ? `${toX(0).toFixed(1)},${y0.toFixed(1)} ${nPts.join(' ')} ${toX(tMarker).toFixed(1)},${y0.toFixed(1)}`
        : '';

    return { vPath: vp.join(' '), sPath: sp.join(' '), posPoly: posFill, negPoly: negFill };
  }, [mc, tMarker]);

  return (
    <InteractiveCard
      badge="Interaction 2 • Section 5.3 Deep Dive"
      title="Signed Accumulation & Motion Explorer"
      subtitle="Scrub time t to watch signed velocity area accumulate into position s(t) = s(0) + ∫₀ᵗ v(u) du, and test suspected reversal points."
      onReset={() => selectCase('anchor5')}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => selectCase(c.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              c.id === caseId
                ? 'border-navy-700 bg-navy-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-navy-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Controls & Toggles */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40">
        <div className="flex flex-1 items-center gap-3 min-w-[220px]">
          <span className="font-mono font-bold text-navy-700 dark:text-blue-400">
            t = {tMarker.toFixed(2)} s
          </span>
          <input
            type="range"
            min={0}
            max={mc.tMax}
            step={0.05}
            value={tMarker}
            onChange={(e) => setTMarker(parseFloat(e.target.value))}
            className="flex-1"
            aria-label="Time marker"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="flex cursor-pointer items-center gap-1.5 font-medium">
            <input
              type="checkbox"
              checked={showPosNeg}
              onChange={(e) => setShowPosNeg(e.target.checked)}
              className="h-4 w-4 accent-emerald-600"
            />
            Shade + / − area
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 font-medium">
            <input
              type="checkbox"
              checked={showPositionGraph}
              onChange={(e) => setShowPositionGraph(e.target.checked)}
              className="h-4 w-4 accent-navy-700"
            />
            Show Position s(t) graph
          </label>
        </div>
      </div>

      {/* Live Metrics Grid */}
      <div className="mb-4 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-5">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-emerald-700 dark:text-emerald-400">+ Forward Area</div>
          <div className="font-mono text-sm font-bold tabular-nums">+{posContrib.toFixed(2)} m</div>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-2.5 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-rose-700 dark:text-rose-400">− Backward Mag</div>
          <div className="font-mono text-sm font-bold tabular-nums">{negContribMag.toFixed(2)} m</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-slate-500">Displacement</div>
          <div className="font-mono text-sm font-bold tabular-nums text-navy-700 dark:text-blue-400">
            {curDisp.toFixed(2)} m
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-slate-500">Total Distance</div>
          <div className="font-mono text-sm font-bold tabular-nums text-amber-600 dark:text-amber-400">
            {curDist.toFixed(2)} m
          </div>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-2.5 dark:border-blue-900/50 dark:bg-blue-950/30">
          <div className="text-blue-700 dark:text-blue-300">Position s(t)</div>
          <div className="font-mono text-sm font-bold tabular-nums">
            {curPos.toFixed(2)} m <span className="text-[10px] font-normal">(s₀={mc.s0})</span>
          </div>
        </div>
      </div>

      {/* Synchronized Velocity + Position SVGs */}
      <div className="space-y-3">
        {/* Velocity Graph */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
            <span className="font-bold text-navy-700 dark:text-blue-300">
              Vertical Axis: Velocity v(t) [m/s]
            </span>
            <MathText text={mc.vLatex} />
          </div>
          <svg viewBox={`0 0 ${W} ${H_CHART}`} className="h-auto w-full select-none">
            <line
              x1={PAD.left}
              y1={toYv(0)}
              x2={W - PAD.right}
              y2={toYv(0)}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth={1.4}
            />
            <line
              x1={PAD.left}
              y1={PAD.top}
              x2={PAD.left}
              y2={H_CHART - PAD.bottom}
              className="stroke-slate-300 dark:stroke-slate-700"
            />
            {showPosNeg && posPoly && <polygon points={posPoly} fill="#10b981" fillOpacity={0.28} />}
            {showPosNeg && negPoly && <polygon points={negPoly} fill="#f43f5e" fillOpacity={0.28} />}
            <path d={vPath} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={2.8} />
            <line
              x1={toX(tMarker)}
              y1={PAD.top}
              x2={toX(tMarker)}
              y2={H_CHART - PAD.bottom}
              stroke="#f97316"
              strokeDasharray="4 3"
              strokeWidth={1.5}
            />
            <circle cx={toX(tMarker)} cy={toYv(mc.v(tMarker))} r={5.5} fill="#f97316" stroke="#ffffff" strokeWidth={2} />
            <text x={PAD.left - 8} y={toYv(0) + 4} textAnchor="end" className="fill-slate-500 font-mono text-[10px]">
              0
            </text>
            <text x={toX(mc.tMax)} y={H_CHART - 8} textAnchor="end" className="fill-slate-500 font-mono text-[10px]">
              t = {mc.tMax} s
            </text>
          </svg>
        </div>

        {/* Position Graph */}
        {showPositionGraph && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                Vertical Axis: Position s(t) = s(0) + ∫₀ᵗ v(u) du [meters]
              </span>
              <span className="font-mono text-xs text-slate-500">
                s({tMarker.toFixed(1)}) = {mc.s0} + ({curDisp.toFixed(2)}) = {curPos.toFixed(2)} m
              </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H_CHART}`} className="h-auto w-full select-none">
              <line
                x1={PAD.left}
                y1={toYs(0)}
                x2={W - PAD.right}
                y2={toYs(0)}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth={1.2}
              />
              <line
                x1={PAD.left}
                y1={PAD.top}
                x2={PAD.left}
                y2={H_CHART - PAD.bottom}
                className="stroke-slate-300 dark:stroke-slate-700"
              />
              <path d={sPath} fill="none" stroke="#10b981" strokeWidth={2.8} />
              <line
                x1={toX(tMarker)}
                y1={PAD.top}
                x2={toX(tMarker)}
                y2={H_CHART - PAD.bottom}
                stroke="#f97316"
                strokeDasharray="4 3"
                strokeWidth={1.5}
              />
              <circle cx={toX(0)} cy={toYs(mc.s0)} r={4.5} fill="#2563eb" stroke="#ffffff" strokeWidth={1.5} />
              <circle cx={toX(tMarker)} cy={toYs(curPos)} r={5.5} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
            </svg>
          </div>
        )}
      </div>

      {/* Interactive Reversal Point Check */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
        <div className="font-bold text-slate-800 dark:text-slate-200">
          Reversal Point Check: Click a time to test whether the object genuinely reverses direction there:
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {mc.candidateTimes.map((ct) => (
            <button
              key={ct}
              type="button"
              onClick={() => {
                setSelectedCandidate(ct);
                setTMarker(ct);
              }}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                selectedCandidate === ct
                  ? mc.reversalTimes.includes(ct)
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Test t = {ct} s
            </button>
          ))}
        </div>
        {selectedCandidate !== null && (
          <div className="mt-2.5 leading-relaxed text-slate-700 dark:text-slate-300">
            <MathText text={mc.candidateExplanations[selectedCandidate]} />
          </div>
        )}
        {mc.extraTrapNote && (
          <div className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-rose-900 dark:border-rose-800/50 dark:bg-rose-950/30 dark:text-rose-200">
            <MathText text={mc.extraTrapNote} />
          </div>
        )}
      </div>
    </InteractiveCard>
  );
};
