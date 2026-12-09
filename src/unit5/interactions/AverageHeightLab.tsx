import React, { useMemo, useState } from 'react';
import { InteractiveCard } from '../../components/InteractiveCard';
import { MathText } from '../../components/MathText';

interface AvgPreset {
  id: string;
  label: string;
  formulaLatex: string;
  a: number;
  b: number;
  yDom: [number, number];
  f: (x: number) => number;
  exactIntegral: number;
  exactAvg: number;
  exactAvgLatex: string;
  aroc: number;
  endpointMean: number;
  signNote: string;
}

const PRESETS: AvgPreset[] = [
  {
    id: 'anchor10',
    label: 'Anchor Ex 10: x² + 1 on [1, 3]',
    formulaLatex: '$f(x) = x^2 + 1$ on $[1, 3]$',
    a: 1,
    b: 3,
    yDom: [0, 11],
    f: (x) => x * x + 1,
    exactIntegral: 32 / 3,
    exactAvg: 16 / 3,
    exactAvgLatex: '$\\frac{16}{3} \\approx 5.333$',
    aroc: 4,
    endpointMean: 6,
    signNote:
      'Nonnegative curve: the green rectangle of width $2$ and height $16/3$ has the EXACT same area ($32/3$) as the region under $f$. Notice $f_{\\text{avg}} = 5.333 < 6$ (endpoint mean) and $\\neq 4$ (AROC)!',
  },
  {
    id: 'sign-change',
    label: 'Sign-Changing: 4 − x² on [0, 3]',
    formulaLatex: '$f(x) = 4 - x^2$ on $[0, 3]$',
    a: 0,
    b: 3,
    yDom: [-5.5, 4.8],
    f: (x) => 4 - x * x,
    exactIntegral: 3,
    exactAvg: 1,
    exactAvgLatex: '$1$',
    aroc: -3,
    endpointMean: -0.5,
    signNote:
      'Sign-changing curve: positive area ($16/3$) minus below-axis area ($7/3$) $= +3$ net signed accumulation. Dividing by width $3$ gives $f_{\\text{avg}} = +1$!',
  },
  {
    id: 'anchor3',
    label: 'Anchor Ex 3: Triangle + Lower Semicircle',
    formulaLatex: 'Triangle $(+6)$ + Lower Semicircle $(-2\\pi)$ on $[0, 8]$',
    a: 0,
    b: 8,
    yDom: [-2.6, 3.6],
    f: (x) => {
      if (x <= 2) return 1.5 * x;
      if (x <= 4) return 3 - 1.5 * (x - 2);
      return -Math.sqrt(Math.max(0, 4 - (x - 6) * (x - 6)));
    },
    exactIntegral: 6 - 2 * Math.PI,
    exactAvg: (6 - 2 * Math.PI) / 8,
    exactAvgLatex: '$\\frac{6 - 2\\pi}{8} \\approx -0.035$',
    aroc: 0,
    endpointMean: 0,
    signNote:
      'Slightly negative average! Because the lower semicircle ($2\\pi \\approx 6.283$) barely exceeds the triangle ($6$), the signed integral is $-0.283$ and $f_{\\text{avg}} \\approx -0.035$.',
  },
];

const W = 580;
const H = 280;
const PAD = { left: 46, right: 20, top: 18, bottom: 32 };

export const AverageHeightLab: React.FC = () => {
  const [presetId, setPresetId] = useState('anchor10');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [guessH, setGuessH] = useState(6);
  const [revealed, setRevealed] = useState(false);

  const selectPreset = (id: string) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setGuessH(Number(((next.yDom[0] + next.yDom[1]) / 2).toFixed(1)));
    setRevealed(false);
  };

  const { a, b, yDom, f } = preset;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const toX = (x: number) => PAD.left + ((x - a) / (b - a)) * plotW;
  const toY = (y: number) => PAD.top + ((yDom[1] - y) / (yDom[1] - yDom[0])) * plotH;

  const { curveD, posPoly, negPoly } = useMemo(() => {
    const pts: string[] = [];
    const pPts: string[] = [];
    const nPts: string[] = [];
    for (let i = 0; i <= 150; i++) {
      const x = a + (i / 150) * (b - a);
      const y = f(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      pPts.push(`${toX(x).toFixed(1)},${toY(Math.max(0, y)).toFixed(1)}`);
      nPts.push(`${toX(x).toFixed(1)},${toY(Math.min(0, y)).toFixed(1)}`);
    }
    const y0 = toY(0);
    return {
      curveD: pts.join(' '),
      posPoly: `${toX(a).toFixed(1)},${y0.toFixed(1)} ${pPts.join(' ')} ${toX(b).toFixed(1)},${y0.toFixed(1)}`,
      negPoly: `${toX(a).toFixed(1)},${y0.toFixed(1)} ${nPts.join(' ')} ${toX(b).toFixed(1)},${y0.toFixed(1)}`,
    };
  }, [preset]);

  const guessArea = guessH * (b - a);
  const rectYTop = (val: number) => (val >= 0 ? toY(val) : toY(0));
  const rectHeight = (val: number) => Math.abs(toY(val) - toY(0));

  return (
    <InteractiveCard
      badge="Interaction 5 • Section 5.4 Average Value"
      title="Average-Height Rectangle Explorer"
      subtitle="Slide the orange bar to estimate the average height f_avg on [a, b], then reveal the exact equal-signed-area rectangle."
      onReset={() => selectPreset(presetId)}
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
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-1.5 text-xs dark:border-slate-800">
              <MathText text={preset.formulaLatex} />
              <span className="font-mono text-slate-500">width b − a = {b - a}</span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
              {/* Zero line */}
              <line
                x1={PAD.left}
                y1={toY(0)}
                x2={W - PAD.right}
                y2={toY(0)}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.4}
              />
              {/* Signed area under curve */}
              <polygon points={posPoly} fill="#3b82f6" fillOpacity={0.18} />
              <polygon points={negPoly} fill="#f43f5e" fillOpacity={0.22} />

              {/* User's proposed rectangle */}
              <rect
                x={toX(a)}
                y={rectYTop(guessH)}
                width={toX(b) - toX(a)}
                height={rectHeight(guessH)}
                fill="#f97316"
                fillOpacity={0.15}
                stroke="#f97316"
                strokeDasharray="6 4"
                strokeWidth={2}
              />

              {/* True average rectangle when revealed */}
              {revealed && (
                <>
                  <rect
                    x={toX(a)}
                    y={rectYTop(preset.exactAvg)}
                    width={toX(b) - toX(a)}
                    height={rectHeight(preset.exactAvg)}
                    fill="#10b981"
                    fillOpacity={0.16}
                    stroke="#059669"
                    strokeWidth={2.4}
                  />
                  <text
                    x={W - PAD.right - 8}
                    y={toY(preset.exactAvg) - 6}
                    textAnchor="end"
                    fill="#059669"
                    className="font-mono text-[11px] font-bold"
                  >
                    True f_avg = {preset.exactAvg.toFixed(3)}
                  </text>
                </>
              )}

              {/* Function curve */}
              <path d={curveD} fill="none" className="stroke-navy-700 dark:stroke-blue-400" strokeWidth={2.8} />

              <text x={toX(a)} y={H - 10} textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">
                a={a}
              </text>
              <text x={toX(b)} y={H - 10} textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">
                b={b}
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-orange-600 dark:text-orange-400">Your Proposed Height</span>
              <span className="font-mono font-bold tabular-nums">{guessH.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={yDom[0] + 0.3}
              max={yDom[1] - 0.3}
              step={0.1}
              value={guessH}
              onChange={(e) => setGuessH(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Your rectangle signed area</span>
              <span className="font-mono font-semibold tabular-nums">
                {guessH.toFixed(2)} × {b - a} = {guessArea.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full rounded-lg bg-navy-700 py-2 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {revealed ? 'Exact Average Revealed Below' : 'Check & Reveal True f_avg'}
            </button>
          </div>

          {revealed && (
            <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/30">
              <div className="flex justify-between">
                <span>Signed Integral</span>
                <span className="font-mono font-bold tabular-nums">{preset.exactIntegral.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span>True Average Value</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  <MathText text={preset.exactAvgLatex} />
                </span>
              </div>
              <div className="flex justify-between border-t border-emerald-200/70 pt-1.5 text-[11px] dark:border-emerald-800/50">
                <span>Compare: Endpoint Mean / AROC</span>
                <span className="font-mono">
                  {preset.endpointMean.toFixed(2)} / {preset.aroc.toFixed(2)}
                </span>
              </div>
              <p className="pt-1 leading-relaxed text-emerald-950 dark:text-emerald-100">
                <MathText text={preset.signNote} />
              </p>
            </div>
          )}
        </div>
      </div>
    </InteractiveCard>
  );
};
