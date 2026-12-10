import React, { useEffect, useRef, useState } from 'react';
import {
  Calculator,
  Eraser,
  Grid3X3,
  PenTool,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  evaluateMathExpr,
  numericalDerivative,
  numericalIntegral,
} from '../utils/calcEval';

interface ElectronicToolkitProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: 'calc' | 'scratchpad';
}

const NOTES_STORAGE_KEY = 'ap-calc-electronic-notes-v1';

const QUICK_KEYS = [
  '7', '8', '9', '/', 'sqrt(',
  '4', '5', '6', '*', '^2',
  '1', '2', '3', '-', 'pi',
  '0', '.', '(', ')', '+',
  'sin(', 'cos(', 'ln(', 'e^(', 'abs(',
];

const INK_COLORS = [
  { id: 'blue', hex: '#2563eb', label: 'Blue' },
  { id: 'emerald', hex: '#059669', label: 'Green' },
  { id: 'rose', hex: '#e11d48', label: 'Red' },
  { id: 'slate', hex: '#0f172a', label: 'Ink' },
];

export const ElectronicToolkit: React.FC<ElectronicToolkitProps> = ({
  open,
  onClose,
  defaultTab = 'calc',
}) => {
  const [tab, setTab] = useState<'calc' | 'scratchpad'>(defaultTab);
  const [calcMode, setCalcMode] = useState<'basic' | 'deriv' | 'integral'>('basic');

  useEffect(() => {
    if (open) setTab(defaultTab);
  }, [defaultTab, open]);

  // Basic calc
  const [expr, setExpr] = useState('(10/3) * 5');
  const [history, setHistory] = useState<{ expr: string; ans: string }[]>([]);

  // Derivative calc
  const [derivExpr, setDerivExpr] = useState('x^3 - 3x + 1');
  const [derivAt, setDerivAt] = useState('2');

  // Integral calc
  const [intExpr, setIntExpr] = useState('x^2 + 1');
  const [intA, setIntA] = useState('1');
  const [intB, setIntB] = useState('3');

  // Scratchpad canvas + typed notes
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [ink, setInk] = useState('#2563eb');
  const [showGrid, setShowGrid] = useState(true);
  const [notes, setNotes] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTES_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, notes);
    } catch {
      // ignore
    }
  }, [notes]);

  const basicResult = evaluateMathExpr(expr);
  const derivResult = (() => {
    const a = evaluateMathExpr(derivAt);
    if (a === null) return null;
    return numericalDerivative(derivExpr, a);
  })();
  const intResult = (() => {
    const a = evaluateMathExpr(intA);
    const b = evaluateMathExpr(intB);
    if (a === null || b === null) return null;
    return numericalIntegral(intExpr, a, b);
  })();

  const saveToHistory = () => {
    if (basicResult === null) return;
    setHistory((prev) => [{ expr, ans: Number(basicResult.toFixed(6)).toString() }, ...prev.slice(0, 6)]);
  };

  // Canvas drawing handlers
  const getCanvasPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCanvasPt(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPt(e);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 18;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6;
    }
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div>
            <h2 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              Electronic Calc &amp; Scratchpad
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              No handheld calculator or paper needed
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close electronic toolkit"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Tab Switcher */}
        <div className="grid grid-cols-2 gap-1.5 border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950/60">
          <button
            type="button"
            onClick={() => setTab('calc')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
              tab === 'calc'
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            Calculus Calculator
          </button>
          <button
            type="button"
            onClick={() => setTab('scratchpad')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
              tab === 'scratchpad'
                ? 'bg-navy-700 text-white shadow-xs dark:bg-blue-600'
                : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <PenTool className="h-3.5 w-3.5" />
            Digital Scratchpad
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4">
          {tab === 'calc' ? (
            <div className="space-y-4">
              {/* Submode pills */}
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-slate-800 dark:bg-slate-800">
                {[
                  { id: 'basic' as const, label: 'Scientific' },
                  { id: 'deriv' as const, label: "f'(a) Slope" },
                  { id: 'integral' as const, label: '∫ f(x) dx' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCalcMode(m.id)}
                    className={`rounded-lg py-1.5 font-semibold transition ${
                      calcMode === m.id
                        ? 'bg-white text-navy-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {calcMode === 'basic' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950/70">
                    <input
                      type="text"
                      value={expr}
                      onChange={(e) => setExpr(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveToHistory();
                      }}
                      placeholder="e.g. 2*sqrt(3)/3 or sin(pi/4)"
                      className="w-full bg-transparent font-mono text-sm text-slate-900 focus:outline-none dark:text-white"
                    />
                    <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 dark:border-slate-800">
                      <span className="text-[11px] font-medium text-slate-500">Live Result (radians)</span>
                      <span className="font-mono text-lg font-bold tabular-nums text-navy-700 dark:text-blue-400">
                        {basicResult !== null ? Number(basicResult.toFixed(6)) : '—'}
                      </span>
                    </div>
                  </div>

                  {/* Keypad */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {QUICK_KEYS.map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setExpr((prev) => prev + k)}
                        className="rounded-lg border border-slate-200 bg-white py-2 font-mono text-xs font-semibold text-slate-800 transition hover:border-navy-400 hover:bg-navy-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={saveToHistory}
                      className="flex-1 rounded-xl bg-navy-700 py-2 text-xs font-semibold text-white hover:bg-navy-600 dark:bg-blue-600"
                    >
                      Save to History (=)
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpr('')}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    >
                      Clear
                    </button>
                  </div>

                  {history.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        Recent Calculations
                      </div>
                      {history.map((h, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setExpr(h.expr)}
                          className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-800/40"
                        >
                          <span className="truncate text-slate-600 dark:text-slate-300">{h.expr}</span>
                          <span className="font-bold text-navy-700 dark:text-blue-400">= {h.ans}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {calcMode === 'deriv' && (
                <div className="space-y-3 text-xs">
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                    <label className="block font-semibold text-slate-700 dark:text-slate-200">
                      Function f(x)
                    </label>
                    <input
                      type="text"
                      value={derivExpr}
                      onChange={(e) => setDerivExpr(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    />
                    <label className="block pt-1 font-semibold text-slate-700 dark:text-slate-200">
                      Evaluate at x = a
                    </label>
                    <input
                      type="text"
                      value={derivAt}
                      onChange={(e) => setDerivAt(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-700 dark:text-slate-200">f(a)</span>
                      <span className="font-mono text-sm font-bold tabular-nums">
                        {derivResult ? derivResult.fa.toFixed(5) : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-700 dark:text-slate-200">Derivative f′(a)</span>
                      <span className="font-mono text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                        {derivResult ? derivResult.dfa.toFixed(5) : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {calcMode === 'integral' && (
                <div className="space-y-3 text-xs">
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                    <label className="block font-semibold text-slate-700 dark:text-slate-200">
                      Integrand f(x)
                    </label>
                    <input
                      type="text"
                      value={intExpr}
                      onChange={(e) => setIntExpr(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    />
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <label className="block font-semibold text-slate-700 dark:text-slate-200">
                          Lower limit a
                        </label>
                        <input
                          type="text"
                          value={intA}
                          onChange={(e) => setIntA(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 dark:text-slate-200">
                          Upper limit b
                        </label>
                        <input
                          type="text"
                          value={intB}
                          onChange={(e) => setIntB(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        Definite Integral ∫ f(x) dx
                      </span>
                      <span className="font-mono text-base font-bold tabular-nums text-navy-700 dark:text-blue-300">
                        {intResult ? intResult.integral.toFixed(5) : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        Average Value f_avg
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                        {intResult && intResult.avgValue !== null
                          ? intResult.avgValue.toFixed(5)
                          : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Drawing toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTool('pen')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      tool === 'pen'
                        ? 'border-navy-700 bg-navy-700 text-white dark:bg-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <PenTool className="inline h-3.5 w-3.5 mr-1" />
                    Pen
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('eraser')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      tool === 'eraser'
                        ? 'border-navy-700 bg-navy-700 text-white dark:bg-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Eraser className="inline h-3.5 w-3.5 mr-1" />
                    Erase
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGrid((g) => !g)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      showGrid
                        ? 'border-blue-400 bg-blue-50 text-navy-700 dark:bg-blue-950/50 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                    title="Toggle graph grid"
                  >
                    <Grid3X3 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {INK_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setTool('pen');
                        setInk(c.hex);
                      }}
                      className={`h-6 w-6 rounded-full border-2 ${
                        ink === c.hex && tool === 'pen'
                          ? 'scale-110 border-amber-400'
                          : 'border-white shadow-xs'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      aria-label={c.label}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="ml-1 rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-rose-600 dark:border-slate-700"
                    title="Clear drawing"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Canvas whiteboard */}
              <div
                className="overflow-hidden rounded-xl border border-slate-300 bg-white dark:border-slate-700"
                style={
                  showGrid
                    ? {
                        backgroundImage:
                          'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }
                    : undefined
                }
              >
                <canvas
                  ref={canvasRef}
                  width={380}
                  height={260}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="block h-[260px] w-full cursor-crosshair touch-none"
                />
              </div>

              {/* Typed Scratch Notes */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    Typed Scratch Notes (Auto-Saved)
                  </span>
                  {notes && (
                    <button
                      type="button"
                      onClick={() => setNotes('')}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-rose-600"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Clear notes
                    </button>
                  )}
                </div>
                <textarea
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Type sign charts, steps, or intermediate numbers here..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-navy-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
