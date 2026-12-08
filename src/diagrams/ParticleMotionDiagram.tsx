import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

// Packet #18: s(t) = t^3 - 12t^2 + 36t, v(t) = 3t^2 - 24t + 36 = 3(t-2)(t-6), a(t) = 6t - 24
const sFn = (t: number) => t * t * t - 12 * t * t + 36 * t;
const vFn = (t: number) => 3 * t * t - 24 * t + 36;
const aFn = (t: number) => 6 * t - 24;

const T_MIN = 0;
const T_MAX = 7.2;

export const ParticleMotionDiagram: React.FC = () => {
  const [t, setT] = useState<number>(3);
  const [playing, setPlaying] = useState<boolean>(false);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastRef.current !== null) {
        const dt = (now - lastRef.current) / 1000;
        setT((prev) => {
          const next = prev + dt * 0.9;
          return next > T_MAX ? 0 : next;
        });
      }
      lastRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  const pos = sFn(t);
  const vel = vFn(t);
  const acc = aFn(t);

  const eps = 0.25;
  let motionState: 'Speeding Up' | 'Slowing Down' | 'Instantaneously at Rest' | 'Zero Acceleration' =
    'Slowing Down';
  let stateColor = 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
  if (Math.abs(vel) < eps) {
    motionState = 'Instantaneously at Rest';
    stateColor = 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200';
  } else if (Math.abs(acc) < eps) {
    motionState = 'Zero Acceleration';
    stateColor = 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
  } else if (vel * acc > 0) {
    motionState = 'Speeding Up';
    stateColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
  } else {
    motionState = 'Slowing Down';
    stateColor = 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300';
  }

  // Horizontal track mapping: s ranges from 0 to ~40 for t in [0, 7.2]
  const trackMin = -2;
  const trackMax = 45;
  const trackW = 580;
  const toTrackX = (s: number) => 35 + ((s - trackMin) / (trackMax - trackMin)) * (trackW - 70);

  // Small synchronized charts helper
  const makeMiniChart = (
    fn: (x: number) => number,
    yMin: number,
    yMax: number,
    color: string,
    label: string,
    val: number,
    unit: string,
  ) => {
    const cw = 200;
    const ch = 120;
    const pad = 22;
    const cx = (time: number) => pad + ((time - T_MIN) / (T_MAX - T_MIN)) * (cw - pad * 1.5);
    const cy = (y: number) => 14 + ((yMax - y) / (yMax - yMin)) * (ch - 32);

    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const ti = T_MIN + (i / 100) * (T_MAX - T_MIN);
      pts.push(`${i === 0 ? 'M' : 'L'} ${cx(ti).toFixed(1)} ${cy(fn(ti)).toFixed(1)}`);
    }
    const d = pts.join(' ');

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">{label}</span>
          <span className="font-mono font-bold tabular-nums" style={{ color }}>
            {val.toFixed(2)} {unit}
          </span>
        </div>
        <svg viewBox={`0 0 ${cw} ${ch}`} className="h-auto w-full select-none">
          {/* zero line */}
          <line
            x1={pad}
            y1={cy(0)}
            x2={cw - 8}
            y2={cy(0)}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />
          {/* critical time markers t=2,4,6 */}
          {[2, 4, 6].map((ct) => (
            <line
              key={ct}
              x1={cx(ct)}
              y1={12}
              x2={cx(ct)}
              y2={ch - 18}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeDasharray="3 3"
            />
          ))}
          <path d={d} fill="none" stroke={color} strokeWidth={2.4} />
          <line
            x1={cx(t)}
            y1={12}
            x2={cx(t)}
            y2={ch - 18}
            className="stroke-slate-400"
            strokeDasharray="3 3"
          />
          <circle cx={cx(t)} cy={cy(val)} r={4.5} fill={color} stroke="#ffffff" strokeWidth={1.5} />
          {[0, 2, 4, 6].map((ct) => (
            <text
              key={`lbl-${ct}`}
              x={cx(ct)}
              y={ch - 4}
              textAnchor="middle"
              className="fill-slate-400 font-mono text-[9px]"
            >
              {ct}
            </text>
          ))}
        </svg>
      </div>
    );
  };

  // Vector arrow scaling on track
  const velArrowLen = Math.max(-65, Math.min(65, vel * 2.1));
  const accArrowLen = Math.max(-65, Math.min(65, acc * 2.5));

  return (
    <InteractiveCard
      badge="Interactive Diagram 3A • Packet #18"
      title="Particle Motion Simulator"
      subtitle="Watch a particle move along a horizontal line under s(t) = t³ − 12t² + 36t while s(t), v(t), and a(t) update at 60fps."
      onReset={() => {
        setPlaying(false);
        setT(3);
      }}
    >
      {/* Top status bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play Motion'}
          </button>
          {[0, 2, 3, 4, 6].map((snap) => (
            <button
              key={snap}
              type="button"
              onClick={() => {
                setPlaying(false);
                setT(snap);
              }}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-600 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              t={snap}
            </button>
          ))}
        </div>
        <span className={`rounded-full px-3.5 py-1 text-xs font-bold ${stateColor}`}>
          {motionState} (v {vel >= 0 ? '≥' : '<'} 0, a {acc >= 0 ? '≥' : '<'} 0)
        </span>
      </div>

      {/* Horizontal Number-Line Track */}
      <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Horizontal Position Track (meters)</span>
          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
            t = {t.toFixed(2)} s • s(t) = {pos.toFixed(2)} m
          </span>
        </div>
        <svg viewBox={`0 0 ${trackW} 96`} className="h-auto w-full select-none">
          {/* Main rail */}
          <line
            x1={25}
            y1={56}
            x2={trackW - 25}
            y2={56}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={4}
            strokeLinecap="round"
          />
          {[0, 8, 16, 24, 32, 40].map((m) => (
            <g key={m}>
              <line
                x1={toTrackX(m)}
                y1={48}
                x2={toTrackX(m)}
                y2={64}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth={1.5}
              />
              <text
                x={toTrackX(m)}
                y={82}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
              >
                {m}m
              </text>
            </g>
          ))}

          {/* Turning points markers s(2)=32, s(6)=0 */}
          <circle cx={toTrackX(32)} cy={56} r={3.5} fill="#f59e0b" />
          <text x={toTrackX(32)} y={94} textAnchor="middle" className="fill-amber-600 text-[9px] font-semibold">
            Turn (t=2)
          </text>

          {/* Velocity arrow (emerald) */}
          {Math.abs(velArrowLen) > 4 && (
            <g>
              <line
                x1={toTrackX(pos)}
                y1={32}
                x2={toTrackX(pos) + velArrowLen}
                y2={32}
                stroke="#10b981"
                strokeWidth={3}
                strokeLinecap="round"
              />
              <text
                x={toTrackX(pos) + velArrowLen + (velArrowLen > 0 ? 6 : -14)}
                y={35}
                fill="#10b981"
                className="font-mono text-[10px] font-bold"
              >
                v
              </text>
            </g>
          )}

          {/* Acceleration arrow (rose) */}
          {Math.abs(accArrowLen) > 4 && (
            <g>
              <line
                x1={toTrackX(pos)}
                y1={18}
                x2={toTrackX(pos) + accArrowLen}
                y2={18}
                stroke="#f43f5e"
                strokeWidth={2.5}
                strokeLinecap="round"
              />
              <text
                x={toTrackX(pos) + accArrowLen + (accArrowLen > 0 ? 6 : -14)}
                y={21}
                fill="#f43f5e"
                className="font-mono text-[10px] font-bold"
              >
                a
              </text>
            </g>
          )}

          {/* Particle dot */}
          <circle
            cx={toTrackX(pos)}
            cy={56}
            r={10}
            className="fill-navy-700 stroke-white dark:fill-blue-500 dark:stroke-slate-900"
            strokeWidth={2.5}
          />
        </svg>
      </div>

      {/* Time Scrubber */}
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
          t = {t.toFixed(2)}s
        </span>
        <input
          type="range"
          min={T_MIN}
          max={T_MAX}
          step={0.02}
          value={t}
          onChange={(e) => {
            setPlaying(false);
            setT(parseFloat(e.target.value));
          }}
          className="flex-1"
        />
      </div>

      {/* Synchronized s(t), v(t), a(t) mini charts */}
      <div className="grid gap-3 sm:grid-cols-3">
        {makeMiniChart(sFn, -5, 45, '#2563eb', 'Position s(t)', pos, 'm')}
        {makeMiniChart(vFn, -18, 42, '#10b981', 'Velocity v(t)', vel, 'm/s')}
        {makeMiniChart(aFn, -28, 24, '#f43f5e', 'Acceleration a(t)', acc, 'm/s²')}
      </div>

      {/* Interval legend */}
      <div className="mt-4 grid gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/40">
        <div>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">Speeding Up ($v, a$ same sign): </span>
          <MathText text="$(2, 4) \cup (6, \infty)$" />
        </div>
        <div>
          <span className="font-semibold text-rose-700 dark:text-rose-400">Slowing Down ($v, a$ opposite signs): </span>
          <MathText text="$(0, 2) \cup (4, 6)$" />
        </div>
      </div>
    </InteractiveCard>
  );
};
