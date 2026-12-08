import React, { useRef, useState } from 'react';
import { InteractiveCard } from '../components/InteractiveCard';
import { MathText } from '../components/MathText';

type TabId = 'shadow' | 'ships' | 'sphere';

export const RelatedRatesDiagram: React.FC = () => {
  const [tab, setTab] = useState<TabId>('shadow');

  // Tab 1: Walking Shadow (Packet #20)
  const [personX, setPersonX] = useState<number>(40); // distance from 15-ft pole (ft)
  const [walkSpeed, setWalkSpeed] = useState<number>(5); // dx/dt (ft/s)
  const [dragShadow, setDragShadow] = useState(false);
  const shadowSvgRef = useRef<SVGSVGElement>(null);

  const poleH = 15;
  const personH = 6;
  // Similar triangles: s / 6 = (x + s) / 15 => 15s = 6x + 6s => 9s = 6x => s = (2/3)x
  const shadowLen = (personH / (poleH - personH)) * personX;
  const dsdt = (personH / (poleH - personH)) * walkSpeed; // 10/3 ft/s
  const tipSpeed = walkSpeed + dsdt; // 25/3 ft/s

  // Tab 2: Two Ships (Packet #21)
  const [hours, setHours] = useState<number>(4); // hours after noon (4 = 4:00 PM)
  const shipAX = 150 - 35 * hours; // horizontal separation (km); west of origin is positive
  const shipBY = 25 * hours; // north distance (km)
  const distD = Math.sqrt(shipAX * shipAX + shipBY * shipBY);
  const dDdt = distD > 0.001 ? (shipAX * -35 + shipBY * 25) / distD : 0;

  // Tab 3: Melting Sphere (Packet #19)
  const [diameter, setDiameter] = useState<number>(10); // cm
  const [dSdt, setDSdt] = useState<number>(-1); // cm^2/min
  const surfaceArea = Math.PI * diameter * diameter;
  const volume = (Math.PI / 6) * Math.pow(diameter, 3);
  const sphereDDdt = dSdt / (2 * Math.PI * diameter);
  const dVdt = (Math.PI / 2) * diameter * diameter * sphereDDdt;

  const formatClock = (h: number) => {
    const totalMin = Math.round(h * 60);
    const hr = Math.floor(totalMin / 60);
    const min = totalMin % 60;
    const displayHr = hr === 0 ? 12 : hr;
    return `${displayHr}:${min.toString().padStart(2, '0')} PM`;
  };

  const handleShadowPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragShadow || !shadowSvgRef.current) return;
    const rect = shadowSvgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 580;
    const xFt = ((sx - 60) / 480) * 110;
    setPersonX(Math.max(5, Math.min(62, Number(xFt.toFixed(1)))));
  };

  const resetTab = () => {
    if (tab === 'shadow') {
      setPersonX(40);
      setWalkSpeed(5);
    } else if (tab === 'ships') {
      setHours(4);
    } else {
      setDiameter(10);
      setDSdt(-1);
    }
  };

  return (
    <InteractiveCard
      badge="Interactive Diagram 3B • Packets #19–#21"
      title="Related Rates Visualizers"
      subtitle="Explore the three classic Semester 1 related rates geometries with live differential readouts."
      onReset={resetTab}
    >
      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'shadow' as TabId, label: '1. Walking Shadow (Packet #20)' },
          { id: 'ships' as TabId, label: '2. Two Moving Ships (Packet #21)' },
          { id: 'sphere' as TabId, label: '3. Melting Sphere (Packet #19)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: WALKING SHADOW */}
      {tab === 'shadow' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
              <svg
                ref={shadowSvgRef}
                viewBox="0 0 580 250"
                className="h-auto w-full select-none touch-none"
                onPointerMove={handleShadowPointer}
                onPointerUp={() => setDragShadow(false)}
                onPointerLeave={() => setDragShadow(false)}
              >
                {/* Ground */}
                <line x1={30} y1={210} x2={555} y2={210} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth={2.5} />

                {/* Scale: x=0 at 60px, max=110ft at 540px => 480/110 px/ft; height: 15ft = 150px => 10px/ft */}
                {(() => {
                  const poleX = 60;
                  const groundY = 210;
                  const pxPerFt = 480 / 110;
                  const pX = poleX + personX * pxPerFt;
                  const tipX = poleX + (personX + shadowLen) * pxPerFt;
                  const lightY = groundY - poleH * 10;
                  const headY = groundY - personH * 10;

                  return (
                    <>
                      {/* Light beam triangle fill */}
                      <polygon
                        points={`${poleX},${lightY} ${tipX},${groundY} ${poleX},${groundY}`}
                        fill="#fbbf24"
                        fillOpacity={0.14}
                      />
                      {/* Shadow highlight on ground */}
                      <line x1={pX} y1={groundY} x2={tipX} y2={groundY} stroke="#1e293b" strokeWidth={6} strokeLinecap="round" className="dark:stroke-amber-400" />
                      {/* Light ray */}
                      <line
                        x1={poleX}
                        y1={lightY}
                        x2={tipX}
                        y2={groundY}
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                      />
                      {/* Streetlight pole */}
                      <line x1={poleX} y1={groundY} x2={poleX} y2={lightY} stroke="#334155" strokeWidth={5} className="dark:stroke-slate-400" />
                      <circle cx={poleX} cy={lightY} r={8} fill="#fbbf24" stroke="#d97706" strokeWidth={2} />
                      <text x={poleX - 8} y={groundY - 75} textAnchor="end" className="fill-slate-600 font-mono text-[11px] font-bold dark:fill-slate-300">
                        15 ft
                      </text>

                      {/* Person (draggable) */}
                      <g
                        className="cursor-ew-resize"
                        onPointerDown={(e) => {
                          e.currentTarget.setPointerCapture(e.pointerId);
                          setDragShadow(true);
                        }}
                      >
                        <rect x={pX - 14} y={headY - 12} width={28} height={groundY - headY + 12} fill="transparent" />
                        <line x1={pX} y1={groundY} x2={pX} y2={headY + 10} stroke="#2563eb" strokeWidth={4} strokeLinecap="round" />
                        <circle cx={pX} cy={headY + 5} r={6} fill="#2563eb" />
                        <text x={pX} y={headY - 8} textAnchor="middle" className="fill-blue-600 text-[11px] font-bold dark:fill-blue-400">
                          6 ft (drag)
                        </text>
                      </g>

                      {/* Dimension labels */}
                      <text x={(poleX + pX) / 2} y={232} textAnchor="middle" className="fill-slate-600 font-mono text-[11px] dark:fill-slate-300">
                        x = {personX.toFixed(1)} ft
                      </text>
                      <text x={(pX + tipX) / 2} y={232} textAnchor="middle" className="fill-amber-700 font-mono text-[11px] font-bold dark:fill-amber-400">
                        s = {shadowLen.toFixed(1)} ft
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-4">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span>Distance from pole x</span>
                  <span className="font-mono tabular-nums">{personX.toFixed(1)} ft</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={62}
                  step={0.5}
                  value={personX}
                  onChange={(e) => setPersonX(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span>Walking speed dx/dt</span>
                  <span className="font-mono tabular-nums">{walkSpeed.toFixed(1)} ft/s</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={walkSpeed}
                  onChange={(e) => setWalkSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
            <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="text-slate-500 dark:text-slate-400">
                Similar triangles: <MathText text="$\frac{s}{6}=\frac{x+s}{15} \implies s=\frac{2}{3}x$" />
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
                <span>Shadow growth rate ds/dt</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {dsdt.toFixed(3)} ft/s
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shadow tip speed d(x+s)/dt</span>
                <span className="font-mono font-bold text-navy-700 dark:text-blue-400">
                  {tipSpeed.toFixed(3)} ft/s
                </span>
              </div>
              <p className="pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Notice ds/dt is constant regardless of x! At dx/dt = 5 ft/s, ds/dt = 10/3 ≈ 3.333 ft/s.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TWO SHIPS */}
      {tab === 'ships' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
              <svg viewBox="0 0 580 270" className="h-auto w-full select-none">
                {(() => {
                  // Origin (Ship B at noon) at (420, 220), scale: 2.2 px/km
                  const ox = 420;
                  const oy = 220;
                  const scale = 1.9;
                  const ax = ox - shipAX * scale; // Ship A moves east toward (and past) origin
                  const by = oy - shipBY * scale; // Ship B moves north

                  return (
                    <>
                      {/* Compass grid */}
                      <line x1={40} y1={oy} x2={540} y2={oy} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
                      <line x1={ox} y1={20} x2={ox} y2={250} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />

                      {/* Right triangle */}
                      <polygon
                        points={`${ax},${oy} ${ox},${oy} ${ox},${by}`}
                        fill="#3b82f6"
                        fillOpacity={0.12}
                      />
                      <line x1={ax} y1={oy} x2={ox} y2={oy} stroke="#2563eb" strokeWidth={3} />
                      <line x1={ox} y1={oy} x2={ox} y2={by} stroke="#10b981" strokeWidth={3} />
                      <line x1={ax} y1={oy} x2={ox} y2={by} stroke="#f97316" strokeWidth={3} />

                      {/* Ship A */}
                      <circle cx={ax} cy={oy} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
                      <text x={ax} y={oy + 22} textAnchor="middle" className="fill-blue-600 text-xs font-bold dark:fill-blue-400">
                        Ship A
                      </text>

                      {/* Ship B */}
                      <circle cx={ox} cy={by} r={7} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
                      <text x={ox + 14} y={by + 4} className="fill-emerald-600 text-xs font-bold dark:fill-emerald-400">
                        Ship B
                      </text>

                      {/* Labels */}
                      <text x={(ax + ox) / 2} y={oy - 8} textAnchor="middle" className="fill-blue-700 font-mono text-[11px] font-bold dark:fill-blue-300">
                        x = {Math.abs(shipAX).toFixed(1)} km
                      </text>
                      <text x={ox + 12} y={(oy + by) / 2} className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-300">
                        y = {shipBY.toFixed(1)} km
                      </text>
                      <text x={(ax + ox) / 2 - 22} y={(oy + by) / 2 - 8} className="fill-orange-600 font-mono text-xs font-bold dark:fill-orange-400">
                        D = {distD.toFixed(1)} km
                      </text>

                      {/* Noon start marker */}
                      <circle cx={ox - 150 * scale} cy={oy} r={4} className="fill-slate-400" />
                      <text x={ox - 150 * scale} y={oy - 10} textAnchor="middle" className="fill-slate-400 text-[10px]">
                        Noon A (150km W)
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>Time of Day</span>
                <span className="font-mono text-navy-700 dark:text-blue-400">
                  {formatClock(hours)} (t = {hours.toFixed(2)} hr)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={0.05}
                value={hours}
                onChange={(e) => setHours(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex flex-wrap gap-1.5">
                {[0, 2, 4, 5].map((hVal) => (
                  <button
                    key={hVal}
                    type="button"
                    onClick={() => setHours(hVal)}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-600 hover:border-navy-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {formatClock(hVal)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
              <MathText text="$D^2 = x^2 + y^2 \implies \frac{dD}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{D}$" />
              <div className="flex justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
                <span>Distance D(t)</span>
                <span className="font-mono font-bold tabular-nums">{distD.toFixed(2)} km</span>
              </div>
              <div className="flex justify-between">
                <span>Rate dD/dt</span>
                <span
                  className={`font-mono text-sm font-bold tabular-nums ${
                    dDdt >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {dDdt >= 0 ? '+' : ''}
                  {dDdt.toFixed(2)} km/h
                </span>
              </div>
              <p className="pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <MathText text="At 4:00 PM ($t=4$): $x=10$, $y=100$, $D=\sqrt{10100}\approx 100.50\text{ km}$, and $\frac{dD}{dt} \approx +21.39\text{ km/h}$." />
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MELTING SPHERE */}
      {tab === 'sphere' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex items-center justify-center lg:col-span-7">
            <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
              <svg viewBox="0 0 460 250" className="h-auto w-full select-none">
                <defs>
                  <radialGradient id="snowballGrad" cx="38%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#eff6ff" />
                    <stop offset="55%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#1e40af" />
                  </radialGradient>
                </defs>
                {(() => {
                  const rPx = Math.max(18, diameter * 5.2);
                  const cx = 230;
                  const cy = 125;
                  return (
                    <>
                      <circle cx={cx} cy={cy} r={rPx} fill="url(#snowballGrad)" stroke="#1d4ed8" strokeWidth={2} />
                      {/* Equator ellipse */}
                      <ellipse
                        cx={cx}
                        cy={cy}
                        rx={rPx}
                        ry={rPx * 0.28}
                        fill="none"
                        stroke="#ffffff"
                        strokeOpacity={0.65}
                        strokeDasharray="4 4"
                        strokeWidth={1.5}
                      />
                      {/* Diameter line */}
                      <line
                        x1={cx - rPx}
                        y1={cy}
                        x2={cx + rPx}
                        y2={cy}
                        stroke="#0f172a"
                        strokeWidth={2}
                      />
                      <circle cx={cx - rPx} cy={cy} r={3.5} fill="#0f172a" />
                      <circle cx={cx + rPx} cy={cy} r={3.5} fill="#0f172a" />
                      <rect x={cx - 46} y={cy - 26} width={92} height={20} rx={6} fill="#0f172a" fillOpacity={0.8} />
                      <text x={cx} y={cy - 12} textAnchor="middle" fill="#ffffff" className="font-mono text-xs font-bold">
                        D = {diameter.toFixed(1)} cm
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span>Diameter D (cm)</span>
                  <span className="font-mono tabular-nums">{diameter.toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={20}
                  step={0.5}
                  value={diameter}
                  onChange={(e) => setDiameter(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span>Surface Area Rate dS/dt</span>
                  <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                    {dSdt.toFixed(1)} cm²/min
                  </span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={-0.5}
                  step={0.5}
                  value={dSdt}
                  onChange={(e) => setDSdt(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
              <MathText text="$S = \pi D^2 \implies \frac{dS}{dt} = 2\pi D \frac{dD}{dt}$" />
              <div className="flex justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
                <span>Surface Area S</span>
                <span className="font-mono font-bold tabular-nums">{surfaceArea.toFixed(1)} cm²</span>
              </div>
              <div className="flex justify-between">
                <span>Volume V</span>
                <span className="font-mono font-bold tabular-nums">{volume.toFixed(1)} cm³</span>
              </div>
              <div className="flex justify-between">
                <span>Diameter Rate dD/dt</span>
                <span className="font-mono font-bold tabular-nums text-rose-600 dark:text-rose-400">
                  {sphereDDdt.toFixed(4)} cm/min
                </span>
              </div>
              <div className="flex justify-between">
                <span>Volume Rate dV/dt</span>
                <span className="font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {dVdt.toFixed(2)} cm³/min
                </span>
              </div>
              <p className="pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <MathText text="At $D=10$ and $\frac{dS}{dt}=-1$: $\frac{dD}{dt} = \frac{-1}{20\pi} \approx -0.0159\text{ cm/min}$." />
              </p>
            </div>
          </div>
        </div>
      )}
    </InteractiveCard>
  );
};
