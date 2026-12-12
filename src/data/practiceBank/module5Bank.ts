import type { PracticeBankProblem } from '../../types/study';
import { BankBuilder, fmtDec } from './helpers';

export function buildModule5Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-5', 'm5-b');

  // =========================================================================
  // TOPIC 1: Open-Top & Closed Boxes (20 problems)
  // =========================================================================
  {
    const topic = 'Open-Top & Closed Boxes';

    // 1.1 Packet #25 family: Open-top square-base box, fixed V => x = cbrt(2V), h = x/2 — 8 problems
    // Choose x0 even so V = x0^3 / 2 is an exact integer!
    const openBoxCases: [number, 'x' | 'h' | 'S'][] = [
      [40, 'x'],  // V = 32,000 (Packet #25 exact!) => x = 40
      [40, 'h'],  // h = 20
      [40, 'S'],  // S = 40^2 + 4(40)(20) = 4800
      [10, 'x'],  // V = 500 => x = 10
      [10, 'h'],  // h = 5
      [6, 'x'],   // V = 108 => x = 6
      [8, 'S'],   // V = 256 => x = 8, h = 4, S = 192
      [20, 'x'],  // V = 4000 => x = 20
    ];
    for (const [x0, ask] of openBoxCases) {
      const V = (x0 * x0 * x0) / 2;
      const h0 = x0 / 2;
      const S0 = 3 * x0 * x0;
      const ans = ask === 'x' ? x0 : ask === 'h' ? h0 : S0;
      const askText =
        ask === 'x'
          ? 'the optimal **base side length** $x$ (in cm)'
          : ask === 'h'
            ? 'the optimal **height** $h$ (in cm)'
            : 'the **minimum surface area** $S$ (in $\\text{cm}^2$)';
      b.num({
        topic,
        sourceRef: 'HH §4.3 • Packet #25',
        difficulty: ask === 'S' ? 'Standard' : 'Core',
        prompt: `An open-top box with a square base ($x \\times x$) must hold a volume of $${V.toLocaleString('en-US')}\\text{ cm}^3$. Find ${askText} that minimizes the total material (surface area).`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Substitute $h = \\frac{${V}}{x^2}$ into $S(x) = x^2 + 4xh = x^2 + \\frac{${4 * V}}{x}$ and set $S'(x) = 0$.`,
        explanation: `$S'(x) = 2x - \\frac{${4 * V}}{x^2} = 0 \\implies x^3 = ${2 * V} \\implies x = ${x0}\\text{ cm}$, $h = ${h0}\\text{ cm}$, and $S_{\\min} = ${x0}^2 + 4(${x0})(${h0}) = ${S0}\\text{ cm}^2$.`,
      });
    }

    // 1.2 Closed square-base box: V fixed => optimal is a cube x = h = cbrt(V) — 4 problems
    for (const x0 of [3, 4, 5, 10]) {
      const V = x0 * x0 * x0;
      const S0 = 6 * x0 * x0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Core',
        prompt: `A **closed** rectangular box with a square base must hold a volume of $${V}\\text{ m}^3$. Find the **minimum surface area** (in $\\text{m}^2$) of the box.`,
        answer: S0,
        display: `$${S0}\\text{ m}^2$`,
        hint: `Minimize $S(x) = 2x^2 + 4xh = 2x^2 + \\frac{${4 * V}}{x}$. (Hint: a closed box minimizes area when it is a cube!)`,
        explanation: `$S'(x) = 4x - \\frac{${4 * V}}{x^2} = 0 \\implies x^3 = ${V} \\implies x = h = ${x0}\\text{ m}$. Minimum surface area $= 6(${x0})^2 = ${S0}\\text{ m}^2$.`,
      });
    }

    // 1.3 Open box with different costs for base ($c_b) vs. sides ($c_s) — 4 problems
    // C(x) = c_b x^2 + 4 c_s (V / x) => C'(x) = 2 c_b x - 4 c_s V / x^2 = 0 => x^3 = (2 c_s V) / c_b
    const costBoxCases: [number, number, number][] = [
      [4, 2, 8],   // c_b=4, c_s=2, x0=2 => V = c_b x^3 / (2 c_s) = 4*8/4 = 8 -> x=2
      [6, 3, 27],  // x=3
      [8, 2, 64],  // x^3 = 4*64/8 = 32? Wait: let's compute V directly from x0!
      [10, 5, 125],
    ];
    for (const [cb, cs, x0] of [[4, 2, 2], [6, 3, 3], [8, 2, 4], [10, 5, 5]] as [number, number, number][]) {
      // x0^3 = 2 cs V / cb => V = cb * x0^3 / (2 * cs)
      const V = (cb * x0 * x0 * x0) / (2 * cs);
      const h0 = V / (x0 * x0);
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `An open-top square-base box must have volume $${V}\\text{ ft}^3$. Base material costs $\\$${cb}/\\text{ft}^2$ and side material costs $\\$${cs}/\\text{ft}^2$. Find the base side length $x$ (in ft) that minimizes total cost.`,
        answer: x0,
        display: `$x = ${x0}\\text{ ft}$`,
        hint: `Write $C(x) = ${cb}x^2 + ${4 * cs}xh = ${cb}x^2 + \\frac{${4 * cs * V}}{x}$ and solve $C'(x) = 0$.`,
        explanation: `$C'(x) = ${2 * cb}x - \\frac{${4 * cs * V}}{x^2} = 0 \\implies x^3 = ${x0 * x0 * x0} \\implies x = ${x0}\\text{ ft}$ (with $h = ${fmtDec(h0, 2)}\\text{ ft}$).`,
      });
    }
    void costBoxCases;

    // 1.4 Cut-corners square cardboard sheet (side L, cut x from each corner) => x = L/6 — 4 problems
    for (const L of [6, 12, 18, 24]) {
      const xOpt = L / 6;
      const maxV = xOpt * (L - 2 * xOpt) * (L - 2 * xOpt);
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Standard',
        prompt: `An open-top box is made by cutting equal $x \\times x$ squares from the four corners of a $${L}\\text{ in} \\times ${L}\\text{ in}$ cardboard square and folding up the sides. What cut size $x$ (in inches) maximizes the volume?`,
        answer: xOpt,
        display: `$x = ${xOpt}\\text{ in}$`,
        hint: `Maximize $V(x) = x(${L} - 2x)^2$ on $(0, ${L / 2})$.`,
        explanation: `$V'(x) = (${L} - 2x)^2 + x \\cdot 2(${L} - 2x)(-2) = (${L} - 2x)(${L} - 6x) = 0$. On $(0, ${L / 2})$, $x = \\frac{${L}}{6} = ${xOpt}\\text{ in}$ (yielding $V_{\\max} = ${maxV}\\text{ in}^3$).`,
      });
    }
  }

  // =========================================================================
  // TOPIC 2: Printed Posters, Pages & Margins (18 problems)
  // =========================================================================
  {
    const topic = 'Posters, Pages & Margins';

    // 2.1 Packet #26 family: Fixed total area A, side margins m_s (total 2m_s), top+bottom margins m_v
    // Printed area P(w) = (w - 2m_s)(A/w - m_v) => w = sqrt(2 m_s A / m_v) — 10 problems
    const posterCases: [number, number, number, 'w' | 'h'][] = [
      [180, 2, 3, 'w'],  // Packet #26 exact: w = sqrt(120) = 2 sqrt(30)
      [180, 2, 3, 'h'],  // Packet #26 exact: h = 3 sqrt(30)
      [200, 2, 4, 'w'],  // w = sqrt(100) = 10
      [200, 2, 4, 'h'],  // h = 20
      [300, 2, 6, 'w'],  // w = sqrt(100) = 10
      [288, 2, 4, 'w'],  // w = sqrt(144) = 12
      [288, 2, 4, 'h'],  // h = 24
      [150, 2, 3, 'w'],  // w = sqrt(100) = 10
      [432, 3, 4, 'w'],  // w = sqrt(324) = 18
      [432, 3, 4, 'h'],  // h = 24
    ];
    for (const [A, mx, my, ask] of posterCases) {
      const w2 = (mx * A) / my;
      const wOpt = Math.sqrt(w2);
      const hOpt = A / wOpt;
      const ans = ask === 'w' ? wOpt : hOpt;
      const sideM = mx / 2;
      b.num({
        topic,
        sourceRef: 'HH §4.3 • Packet #26',
        difficulty: Number.isInteger(wOpt) ? 'Standard' : 'Challenge',
        prompt: `A rectangular poster has a fixed total area of $${A}\\text{ in}^2$. The left and right margins are each $${sideM}\\text{ in}$ (total horizontal margin $${mx}\\text{ in}$), and the top and bottom margins total $${my}\\text{ in}$. Find the overall poster **${ask === 'w' ? 'width $w$' : 'height $h$'}** (in inches) that maximizes the printed area.`,
        answer: ans,
        display: `$${fmtDec(ans, 3)}\\text{ in}$`,
        tolerance: 0.03,
        hint: `Maximize $P(w) = (w - ${mx})\\left(\\frac{${A}}{w} - ${my}\\right)$ by setting $P'(w) = -${my} + \\frac{${mx * A}}{w^2} = 0$.`,
        explanation: `$P'(w) = -${my} + \\frac{${mx * A}}{w^2} = 0 \\implies w^2 = ${w2} \\implies w = ${fmtDec(wOpt, 3)}\\text{ in}$, $h = \\frac{${A}}{w} = ${fmtDec(hOpt, 3)}\\text{ in}$.`,
      });
    }

    // 2.2 Reverse poster problem: fixed PRINTED area P_0, minimize TOTAL paper area!
    // Total A(x) = (x + mx)(P0/x + my) => x = sqrt(mx * P0 / my), total width w = x + mx — 8 problems
    const revPoster: [number, number, number, 'w' | 'A'][] = [
      [50, 2, 4, 'w'],   // x = sqrt(25) = 5, w = 7, y = 10, h = 14, A = 98
      [50, 2, 4, 'A'],   // A = 98
      [72, 2, 4, 'w'],   // x = 6, w = 8, y = 12, h = 16, A = 128
      [72, 2, 4, 'A'],   // A = 128
      [96, 2, 3, 'w'],   // x = 8, w = 10, y = 12, h = 15, A = 150
      [96, 2, 3, 'A'],   // A = 150
      [24, 2, 3, 'w'],   // x = 4, w = 6, y = 6, h = 9, A = 54
      [24, 2, 3, 'A'],   // A = 54
    ];
    for (const [P0, mx, my, ask] of revPoster) {
      const xOpt = Math.sqrt((mx * P0) / my);
      const yOpt = P0 / xOpt;
      const wTot = xOpt + mx;
      const hTot = yOpt + my;
      const aTot = wTot * hTot;
      const ans = ask === 'w' ? wTot : aTot;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A page must contain $${P0}\\text{ in}^2$ of **printed** text, with total horizontal margins of $${mx}\\text{ in}$ and total vertical margins of $${my}\\text{ in}$. Find the ${ask === 'w' ? 'optimal overall **page width** (in inches)' : '**minimum total page area** (in $\\text{in}^2$)'}.`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: `Let $x, y$ be the printed dimensions ($xy = ${P0}$). Minimize total area $A(x) = (x + ${mx})\\left(\\frac{${P0}}{x} + ${my}\\right)$.`,
        explanation: `$A'(x) = ${my} - \\frac{${mx * P0}}{x^2} = 0 \\implies x = ${xOpt}$, $y = ${yOpt}$. Overall page is $${wTot} \\times ${hTot}$ with minimum total area $${aTot}\\text{ in}^2$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Fencing, Pens & Rectangular Enclosures (20 problems)
  // =========================================================================
  {
    const topic = 'Fencing & Enclosures';

    // 3.1 3-sided pen against a barn/river: 2x + y = P => x = P/4, y = P/2, max A = P^2/8 — 6 problems
    const barnCases: [number, 'A' | 'x'][] = [
      [200, 'A'],
      [400, 'A'],
      [120, 'x'],
      [320, 'A'],
      [600, 'x'],
      [80, 'A'],
    ];
    for (const [P, ask] of barnCases) {
      const xOpt = P / 4;
      const yOpt = P / 2;
      const aMax = xOpt * yOpt;
      const ans = ask === 'A' ? aMax : xOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
        prompt: `A farmer has $${P}\\text{ ft}$ of fencing to enclose a rectangular pasture bordering a straight river (no fence needed along the river). Find the ${ask === 'A' ? '**maximum enclosed area** (in $\\text{ft}^2$)' : 'length of each **perpendicular side $x$** (in ft) that maximizes area'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Constraint: $2x + y = ${P} \\implies y = ${P} - 2x$. Maximize $A(x) = x(${P} - 2x)$.`,
        explanation: `$A'(x) = ${P} - 4x = 0 \\implies x = ${xOpt}\\text{ ft}$, $y = ${yOpt}\\text{ ft}$, giving $A_{\\max} = ${aMax}\\text{ ft}^2$.`,
      });
    }

    // 3.2 Multi-stall pen with k internal dividers: (k+2)x + 2y = P => x = P/(2(k+2)), y = P/4, A = P^2/(8(k+2)) — 8 problems
    const stallCases: [number, number, 'A' | 'y'][] = [
      [2, 240, 'A'], // 3x + 2y = 240 => x=40, y=60, A=2400
      [2, 600, 'A'], // 3x + 2y = 600 => x=100, y=150, A=15000
      [3, 400, 'A'], // 4x + 2y = 400 => x=50, y=100, A=5000
      [3, 800, 'y'], // y = 200
      [4, 500, 'A'], // 5x + 2y = 500 => x=50, y=125, A=6250
      [2, 360, 'y'], // y = 90
      [3, 1200, 'A'], // x=150, y=300, A=45000
      [5, 600, 'A'], // 6x + 2y = 600 => x=50, y=150, A=7500
    ];
    for (const [pens, P, ask] of stallCases) {
      const dividers = pens + 1; // total parallel sides of length x
      const xOpt = P / (2 * dividers);
      const yOpt = P / 4;
      const aMax = xOpt * yOpt;
      const ans = ask === 'A' ? aMax : yOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rancher uses $${P}\\text{ ft}$ of fencing to build a rectangular corral divided into **${pens} equal parallel pens** (using ${pens - 1} interior fence${pens - 1 === 1 ? '' : 's'} parallel to the ends $x$). Find the ${ask === 'A' ? '**maximum total area** (in $\\text{ft}^2$)' : 'optimal **overall length $y$** (in ft)'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Constraint: $${dividers}x + 2y = ${P}$. Express $y$ in terms of $x$ and maximize $A = xy$.`,
        explanation: `$y = \\frac{${P} - ${dividers}x}{2} \\implies A(x) = \\frac{${P}}{2}x - \\frac{${dividers}}{2}x^2$. Setting $A'(x) = 0$ gives $x = ${xOpt}\\text{ ft}$, $y = ${yOpt}\\text{ ft}$, and $A_{\\max} = ${aMax}\\text{ ft}^2$.`,
      });
    }

    // 3.3 Fixed area, minimize fencing (3-sided against barn or 4-sided with different costs) — 6 problems
    // 3-sided: xy = A, F(x) = 2x + A/x => x = sqrt(A/2), F_min = 4x
    for (const x0 of [10, 15, 20, 25, 30, 50]) {
      const A = 2 * x0 * x0;
      const Fmin = 4 * x0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rectangular garden along a straight brick wall (3 fenced sides) must enclose an area of $${A}\\text{ ft}^2$. What is the **minimum total length of fencing** required (in ft)?`,
        answer: Fmin,
        display: `$${Fmin}\\text{ ft}$`,
        hint: `Minimize $F(x) = 2x + \\frac{${A}}{x}$ where $x$ is each side perpendicular to the wall.`,
        explanation: `$F'(x) = 2 - \\frac{${A}}{x^2} = 0 \\implies x^2 = ${A / 2} \\implies x = ${x0}\\text{ ft}$, $y = ${2 * x0}\\text{ ft}$, so $F_{\\min} = 2(${x0}) + ${2 * x0} = ${Fmin}\\text{ ft}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Cylinders, Cans & Packaging (16 problems)
  // =========================================================================
  {
    const topic = 'Cylinders & Packaging';

    // 4.1 Closed cylindrical can: V = pi r^2 h fixed, S = 2 pi r^2 + 2V/r => r = cbrt(V/(2pi)), h = 2r — 6 problems
    // Pick V = 2 pi r0^3 so r0 is an exact integer!
    for (const [r0, ask] of [[2, 'r'], [3, 'h'], [4, 'r'], [5, 'h'], [2, 'S'], [3, 'S']] as [number, 'r' | 'h' | 'S'][]) {
      const vCoeff = 2 * r0 * r0 * r0;
      const h0 = 2 * r0;
      const sCoeff = 6 * r0 * r0;
      const ans = ask === 'r' ? r0 : ask === 'h' ? h0 : sCoeff * Math.PI;
      const askTxt =
        ask === 'r'
          ? 'the optimal **radius $r$** (in cm)'
          : ask === 'h'
            ? 'the optimal **height $h$** (in cm)'
            : 'the **minimum surface area** (in $\\text{cm}^2$)';
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A closed cylindrical tin can must hold a volume of $${vCoeff}\\pi\\text{ cm}^3$. Find ${askTxt} that minimizes the total metal surface area $S = 2\\pi r^2 + 2\\pi rh$.`,
        answer: ans,
        display: ask === 'S' ? `$${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}$` : `$${ans}\\text{ cm}$`,
        tolerance: ask === 'S' ? 0.1 : 0.02,
        unitHint: ask === 'S' ? 'Accepts expressions like 24*pi or decimals' : 'Value in cm',
        hint: `Substitute $h = \\frac{${vCoeff}}{r^2}$ into $S(r) = 2\\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}$ and set $S'(r) = 0$. (Remember: optimal closed can has $h = 2r$!)`,
        explanation: `$S'(r) = 4\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies r^3 = ${r0 * r0 * r0} \\implies r = ${r0}\\text{ cm}$, $h = 2r = ${h0}\\text{ cm}$, $S_{\\min} = ${sCoeff}\\pi\\text{ cm}^2$.`,
      });
    }

    // 4.2 Open-top cylinder: V = pi r^2 h fixed, S = pi r^2 + 2V/r => r = cbrt(V/pi), h = r — 6 problems
    for (const [r0, ask] of [[2, 'r'], [3, 'r'], [4, 'h'], [5, 'r'], [6, 'h'], [3, 'S']] as [number, 'r' | 'h' | 'S'][]) {
      const vCoeff = r0 * r0 * r0;
      const sCoeff = 3 * r0 * r0;
      const ans = ask === 'S' ? sCoeff * Math.PI : r0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `An **open-top** cylindrical mug must hold a volume of $${vCoeff}\\pi\\text{ cm}^3$. Find ${ask === 'r' ? 'the optimal **radius $r$** (cm)' : ask === 'h' ? 'the optimal **height $h$** (cm)' : 'the **minimum surface area** ($\\text{cm}^2$)'} that minimizes material.`,
        answer: ans,
        display: ask === 'S' ? `$${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}$` : `$${ans}\\text{ cm}$`,
        tolerance: ask === 'S' ? 0.1 : 0.02,
        hint: `Minimize $S(r) = \\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}$. (Optimal open-top cylinder has $h = r$!)`,
        explanation: `$S'(r) = 2\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies r^3 = ${vCoeff} \\implies r = h = ${r0}\\text{ cm}$, $S_{\\min} = 3\\pi r^2 = ${sCoeff}\\pi\\text{ cm}^2$.`,
      });
    }

    // 4.3 Conceptual cylinder ratios — 4 problems
    const cylMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'For ANY closed cylindrical can of fixed volume $V$, what ratio $h/r$ minimizes total surface area?',
        c: '$h = 2r$ (height equals diameter)',
        d: ['$h = r$', '$h = \\pi r$', '$h = 4r$'],
        h: 'Solve $S\'(r) = 4\\pi r - \\frac{2V}{r^2} = 0$ and substitute $V = \\pi r^2 h$.',
        e: '$4\\pi r^3 = 2V = 2\\pi r^2 h \\implies h = 2r$.',
      },
      {
        p: 'For ANY open-top cylindrical cup of fixed volume $V$, what ratio $h/r$ minimizes total surface area?',
        c: '$h = r$ (height equals radius)',
        d: ['$h = 2r$', '$h = \\frac{1}{2}r$', '$h = \\pi r$'],
        h: 'Solve $S\'(r) = 2\\pi r - \\frac{2V}{r^2} = 0$ with $V = \\pi r^2 h$.',
        e: '$2\\pi r^3 = 2V = 2\\pi r^2 h \\implies h = r$.',
      },
      {
        p: 'A closed cylindrical can has fixed total surface area $S = 24\\pi$. What radius $r$ maximizes its volume?',
        c: '$r = 2$',
        d: ['$r = 4$', '$r = \\sqrt{6}$', '$r = 3$'],
        h: 'Solve $h = \\frac{12 - r^2}{r}$, then maximize $V(r) = \\pi(12r - r^3)$.',
        e: '$V\'(r) = \\pi(12 - 3r^2) = 0 \\implies r^2 = 4 \\implies r = 2$.',
      },
      {
        p: 'If the top and bottom of a closed cylindrical can cost **twice as much per $\\text{cm}^2$** as the curved side, how does the optimal height-to-radius ratio change?',
        c: '$h = 4r$ (the can becomes taller and skinnier to reduce expensive top/bottom area)',
        d: ['$h = r$ (shorter and wider)', '$h = 2r$ (unchanged)', '$h = 8r$'],
        h: 'Minimize $C(r) = 4\\pi r^2 + \\frac{2V}{r}$ and substitute $V = \\pi r^2 h$.',
        e: '$C\'(r) = 8\\pi r - \\frac{2V}{r^2} = 0 \\implies 8\\pi r^3 = 2\\pi r^2 h \\implies h = 4r$.',
      },
    ];
    for (const q of cylMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Inscribed Geometric Shapes (18 problems)
  // =========================================================================
  {
    const topic = 'Inscribed Geometric Shapes';

    // 5.1 Rectangle under parabola y = k - a x^2: A(x) = 2x(k - a x^2) => x = sqrt(k/(3a)) — 8 problems
    // Pick k = 3 a x0^2 so x0 is a clean integer!
    const parabRect: [number, number, 'x' | 'A'][] = [
      [1, 2, 'A'],  // y = 12 - x^2 => x=2, y=8, A = 32
      [1, 2, 'x'],  // x = 2
      [1, 3, 'A'],  // y = 27 - x^2 => x=3, y=18, A = 108
      [2, 2, 'A'],  // y = 24 - 2x^2 => x=2, y=16, A = 64
      [3, 1, 'A'],  // y = 9 - 3x^2 => x=1, y=6, A = 12
      [1, 4, 'A'],  // y = 48 - x^2 => x=4, y=32, A = 256
      [2, 3, 'x'],  // y = 54 - 2x^2 => x=3
      [1, 1, 'A'],  // y = 3 - x^2 => x=1, y=2, A = 4
    ];
    for (const [a, x0, ask] of parabRect) {
      const k = 3 * a * x0 * x0;
      const y0 = k - a * x0 * x0;
      const aMax = 2 * x0 * y0;
      const ans = ask === 'x' ? x0 : aMax;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rectangle sits with its base on the $x$-axis and its upper two corners on the parabola $y = ${k} - ${a === 1 ? '' : a}x^2$. Find the ${ask === 'x' ? 'optimal corner coordinate $x > 0$' : '**maximum possible area** of the rectangle'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Width is $2x$ and height is $y = ${k} - ${a === 1 ? '' : a}x^2$, so maximize $A(x) = 2x(${k} - ${a === 1 ? '' : a}x^2)$.`,
        explanation: `$A'(x) = ${2 * k} - ${6 * a}x^2 = 0 \\implies x^2 = ${x0 * x0} \\implies x = ${x0}$, $y = ${y0}$, so $A_{\\max} = 2(${x0})(${y0}) = ${aMax}$.`,
      });
    }

    // 5.2 Rectangle inscribed in upper semicircle y = sqrt(R^2 - x^2): A_max = R^2 — 5 problems
    for (const R of [2, 4, 5, 6, 10]) {
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `A rectangle has its base on the $x$-axis and its upper two vertices on the semicircle $y = \\sqrt{${R * R} - x^2}$. Find the **maximum area** of the rectangle.`,
        answer: R * R,
        display: `$${R * R}$`,
        hint: `Maximize $A(x) = 2x\\sqrt{${R * R} - x^2}$ (or maximize $[A(x)]^2 = 4x^2(${R * R} - x^2)$ for cleaner algebra!).`,
        explanation: `Setting $\\frac{d}{dx}[4(${R * R}x^2 - x^4)] = 0 \\implies x^2 = \\frac{${R * R}}{2} \\implies x = y = \\frac{${R}}{\\sqrt{2}}$. Thus $A_{\\max} = 2\\left(\\frac{${R}}{\\sqrt{2}}\\right)^2 = ${R * R}$.`,
      });
    }

    // 5.3 Rectangle in first quadrant under line x/a + y/b = 1: max area = ab/4 — 5 problems
    for (const [a, bb] of [[6, 8], [10, 4], [12, 6], [8, 10], [14, 8]]) {
      const aMax = (a * bb) / 4;
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
        prompt: `A rectangle in the first quadrant has one corner at $(0, 0)$ and the opposite corner $(x, y)$ on the line connecting $(${a}, 0)$ and $(0, ${bb})$. Find the **maximum area** of the rectangle.`,
        answer: aMax,
        display: `$${aMax}$`,
        hint: `Line equation is $y = ${bb}\\left(1 - \\frac{x}{${a}}\\right)$. Maximize $A(x) = xy$.`,
        explanation: `$A(x) = ${bb}x - \\frac{${bb}}{${a}}x^2 \\implies A'(x) = ${bb} - \\frac{${2 * bb}}{${a}}x = 0 \\implies x = ${a / 2}, y = ${bb / 2}$, giving $A_{\\max} = ${aMax}$ (exactly half the triangle's area!).`,
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Number Pairs & Algebraic Optimization (16 problems)
  // =========================================================================
  {
    const topic = 'Number Pairs & Algebraic Opt.';

    // 6.1 Two positive numbers with fixed product P minimizing ax + by: ax = by => x = sqrt(bP/a) — 6 problems
    const prodPair: [number, number, number][] = [
      [1, 1, 36],  // min x+y = 12
      [1, 1, 100], // min x+y = 20
      [1, 4, 16],  // x + 4y, xy=16 => x=8, y=2, min=16
      [2, 8, 9],   // 2x + 8y, xy=9 => x=6, y=1.5, min=24
      [1, 9, 4],   // x + 9y, xy=4 => x=6, y=2/3, min=12
      [3, 12, 16], // 3x + 12y, xy=16 => x=8, y=2, min=48
    ];
    for (const [a, bb, P] of prodPair) {
      const xOpt = Math.sqrt((bb * P) / a);
      const yOpt = P / xOpt;
      const minVal = a * xOpt + bb * yOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Core',
        prompt: `Find the **minimum possible value** of $${a === 1 ? '' : a}x + ${bb === 1 ? '' : bb}y$ given that $x > 0$, $y > 0$, and $xy = ${P}$.`,
        answer: minVal,
        display: `$${fmtDec(minVal, 2)}$`,
        hint: `Substitute $y = \\frac{${P}}{x}$ and differentiate $f(x) = ${a === 1 ? '' : a}x + \\frac{${bb * P}}{x}$.`,
        explanation: `$f'(x) = ${a} - \\frac{${bb * P}}{x^2} = 0 \\implies x = ${fmtDec(xOpt, 2)}, y = ${fmtDec(yOpt, 2)}$, giving minimum value $${fmtDec(minVal, 2)}$.`,
      });
    }

    // 6.2 Two positive numbers with fixed sum S maximizing x^2 y: x = 2S/3, y = S/3 — 5 problems
    for (const S of [9, 12, 15, 18, 30]) {
      const xOpt = (2 * S) / 3;
      const yOpt = S / 3;
      const maxVal = xOpt * xOpt * yOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Standard',
        prompt: `Two positive numbers $x$ and $y$ sum to $x + y = ${S}$. Find the **maximum value** of the product $x^2 y$.`,
        answer: maxVal,
        display: `$${maxVal}$`,
        hint: `Substitute $y = ${S} - x$ into $P(x) = x^2(${S} - x) = ${S}x^2 - x^3$.`,
        explanation: `$P'(x) = ${2 * S}x - 3x^2 = x(${2 * S} - 3x) = 0 \\implies x = ${xOpt}, y = ${yOpt}$, so $P_{\\max} = (${xOpt})^2(${yOpt}) = ${maxVal}$.`,
      });
    }

    // 6.3 Two numbers with fixed sum S minimizing x^2 + y^2 (always x = y = S/2) — 5 problems
    for (const S of [10, 14, 20, 26, 40]) {
      const half = S / 2;
      const minSq = 2 * half * half;
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Core',
        prompt: `Two numbers satisfy $x + y = ${S}$. What is the **minimum possible value** of $x^2 + y^2$?`,
        answer: minSq,
        display: `$${minSq}$`,
        hint: `Substitute $y = ${S} - x$ into $f(x) = x^2 + (${S} - x)^2$.`,
        explanation: `$f'(x) = 2x - 2(${S} - x) = 4x - ${2 * S} = 0 \\implies x = y = ${half}$, giving minimum $x^2 + y^2 = ${minSq}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 7: Closest Point & Distance Minimization (16 problems)
  // =========================================================================
  {
    const topic = 'Closest Point & Distance';

    // 7.1 Closest point on y = sqrt(x) to (a, 0): D^2 = (x - a)^2 + x => 2(x - a) + 1 = 0 => x = a - 0.5 — 6 problems
    for (const a of [2, 3, 4, 5, 6, 8]) {
      const xOpt = a - 0.5;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `Find the **$x$-coordinate** of the point on the curve $y = \\sqrt{x}$ that is closest to the point $(${a}, 0)$.`,
        answer: xOpt,
        display: `$x = ${fmtDec(xOpt, 2)}$`,
        hint: 'Minimize squared distance $D^2(x) = (x - ' + a + ')^2 + (\\sqrt{x})^2 = (x - ' + a + ')^2 + x$.',
        explanation: `$\\frac{d}{dx}(D^2) = 2(x - ${a}) + 1 = 0 \\implies x = ${a} - \\frac{1}{2} = ${fmtDec(xOpt, 2)}$.`,
      });
    }

    // 7.2 Closest point on parabola y = x^2 to (0, k) (for k > 1/2): D^2 = x^2 + (x^2 - k)^2 => x^2 = k - 1/2 — 5 problems
    // Pick k = n^2 + 0.5 so x = n is an integer!
    for (const n of [1, 2, 3, 4, 5]) {
      const k = n * n + 0.5;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `Find the positive **$x$-coordinate** of the point on the parabola $y = x^2$ that is closest to $(0, ${k})$.`,
        answer: n,
        display: `$x = ${n}$`,
        hint: `Minimize $D^2(x) = x^2 + (x^2 - ${k})^2$ by setting $\\frac{d}{dx}(D^2) = 2x + 4x(x^2 - ${k}) = 0$.`,
        explanation: `$2x\\bigl(1 + 2(x^2 - ${k})\\bigr) = 0 \\implies 2x^2 = ${2 * k - 1} \\implies x^2 = ${n * n} \\implies x = ${n}$.`,
      });
    }

    // 7.3 Closest point on line y = mx + b to origin — 5 problems
    const lineDist: [number, number][] = [
      [1, 4],   // y = x + 4 => D^2 = x^2 + (x+4)^2 => 4x+8=0 => x=-2
      [2, 5],   // y = 2x + 5 => D^2 = x^2 + (2x+5)^2 => 10x+20=0 => x=-2
      [-1, 6],  // y = -x + 6 => x=3
      [3, -10], // y = 3x - 10 => 20x - 60 = 0 => x=3
      [-2, 10], // y = -2x + 10 => 10x - 40 = 0 => x=4
    ];
    for (const [m, b0] of lineDist) {
      const xOpt = (-m * b0) / (1 + m * m);
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Core',
        prompt: `Find the **$x$-coordinate** of the point on the line $y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`}$ that is closest to the origin $(0, 0)$.`,
        answer: xOpt,
        display: `$x = ${xOpt}$`,
        hint: 'Minimize $D^2(x) = x^2 + y^2$ by setting $\\frac{d}{dx}(D^2) = 0$.',
        explanation: `$D^2(x) = x^2 + (${m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`})^2$. Differentiating: $2x + ${2 * m}(${m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`}) = 0 \\implies x = ${xOpt}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Economics — Revenue, Cost & Profit (HH §4.5) (16 problems)
  // =========================================================================
  {
    const topic = 'Economics & Marginality (HH §4.5)';

    // 8.1 Maximize revenue R(q) = q(a - b q) => q = a / (2b) — 6 problems
    const revCases: [number, number, 'q' | 'R'][] = [
      [100, 0.5, 'q'],  // q = 100
      [100, 0.5, 'R'],  // R = 5000
      [80, 0.2, 'q'],   // q = 200
      [60, 0.25, 'R'],  // q = 120, R = 3600
      [200, 2, 'q'],    // q = 50
      [120, 1.5, 'R'],  // q = 40, R = 2400
    ];
    for (const [a, bb, ask] of revCases) {
      const qOpt = a / (2 * bb);
      const rMax = qOpt * (a - bb * qOpt);
      const ans = ask === 'q' ? qOpt : rMax;
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Core',
        prompt: `A product has demand price $p(q) = ${a} - ${bb}q$ dollars when $q$ units are sold. Find the ${ask === 'q' ? 'quantity $q$ that maximizes total revenue $R(q) = q\\cdot p(q)$' : '**maximum total revenue** (in dollars)'}.`,
        answer: ans,
        display: ask === 'R' ? `$\\$${ans}$` : `$q = ${ans}$`,
        hint: `Write $R(q) = ${a}q - ${bb}q^2$ and solve $R'(q) = 0$.`,
        explanation: `$R'(q) = ${a} - ${fmtDec(2 * bb, 3)}q = 0 \\implies q = ${qOpt}$, giving $R_{\\max} = \\$${rMax}$.`,
      });
    }

    // 8.2 Minimize average cost AC(q) = C(q)/q = F/q + b + c q => q = sqrt(F/c) — 6 problems
    const acCases: [number, number, number][] = [
      [400, 10, 1],   // q = 20, AC_min = 50
      [900, 15, 1],   // q = 30
      [1600, 20, 4],  // q = 20
      [2500, 30, 1],  // q = 50
      [1000, 12, 0.1], // q = 100
      [3600, 25, 4],  // q = 30
    ];
    for (const [F, b0, c] of acCases) {
      const qOpt = Math.sqrt(F / c);
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Standard',
        prompt: `Total production cost is $C(q) = ${F} + ${b0}q + ${c}q^2$ dollars ($q > 0$). Find the quantity $q$ that **minimizes average cost** $a(q) = \\frac{C(q)}{q}$.`,
        answer: qOpt,
        display: `$q = ${qOpt}$`,
        hint: `Write $a(q) = \\frac{${F}}{q} + ${b0} + ${c}q$ and solve $a'(q) = 0$ (equivalently $MC = AC$).`,
        explanation: `$a'(q) = -\\frac{${F}}{q^2} + ${c} = 0 \\implies q^2 = ${F / c} \\implies q = ${qOpt}$ units.`,
      });
    }

    // 8.3 Conceptual economics optimization (HH §4.5) — 4 problems
    const econMcq: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'At the production level $q^*$ that maximizes profit $\\pi(q) = R(q) - C(q)$ (interior maximum), which condition MUST hold?',
        c: 'Marginal Revenue equals Marginal Cost ($MR(q^*) = MC(q^*)$)',
        d: [
          'Total Revenue equals Total Cost ($R(q^*) = C(q^*)$)',
          'Marginal Cost equals $0$',
          'Average Cost equals $0$',
        ],
        h: 'Set $\\pi\'(q) = R\'(q) - C\'(q) = 0$.',
        e: '$\\pi\'(q^*) = 0 \\iff R\'(q^*) = C\'(q^*) \\iff MR = MC$.',
      },
      {
        p: 'At the quantity $q^*$ that minimizes **average cost** $a(q) = C(q)/q$, what famous relationship holds between marginal cost $MC$ and average cost $AC$?',
        c: '$MC(q^*) = AC(q^*)$',
        d: ['$MC(q^*) = 0$', '$MC(q^*) = 2 \\cdot AC(q^*)$', '$C(q^*) = 0$'],
        h: 'Differentiate $a(q) = \\frac{C(q)}{q}$ with the Quotient Rule and set $a\'(q) = 0$.',
        e: '$a\'(q) = \\frac{q C\'(q) - C(q)}{q^2} = 0 \\implies C\'(q) = \\frac{C(q)}{q} \\implies MC = AC$.',
      },
      {
        p: 'Suppose $MR(q^*) = MC(q^*)$, and at $q^*$ the slope of $MR$ is $-2$ while the slope of $MC$ is $+3$. Is $q^*$ a local maximum or minimum of profit?',
        c: 'Local maximum of profit, because $\\pi\'\'(q^*) = MR\'(q^*) - MC\'(q^*) = -2 - 3 = -5 < 0$',
        d: [
          'Local minimum of profit',
          'Inflection point of profit',
          'Break-even point with zero profit',
        ],
        h: 'Apply the Second Derivative Test to $\\pi(q) = R(q) - C(q)$.',
        e: '$\\pi\'\'(q^*) = R\'\'(q^*) - C\'\'(q^*) = -2 - 3 = -5 < 0$, confirming a local maximum.',
      },
      {
        p: 'If $C(q)$ is fixed at $C(q) = 500 + 10q$ and $R(q) = 50q - 0.5q^2$, what quantity $q$ maximizes profit?',
        c: '$q = 40$',
        d: ['$q = 50$', '$q = 20$', '$q = 80$'],
        h: 'Set $MR = 50 - q$ equal to $MC = 10$.',
        e: '$50 - q = 10 \\implies q = 40$.',
      },
    ];
    for (const q of econMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Optimization Setup, Domains & Verification (16 problems)
  // =========================================================================
  {
    const topic = 'Setup, Domains & Verification';

    const optConcept: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'In Packet #25 (open-top square-base box with $S(x) = x^2 + \\frac{128{,}000}{x}$ on $x > 0$), why does $S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ prove $x = 40$ is the **absolute** (not just local) minimum?',
        c: 'Because $S\'\'(x) > 0$ for ALL $x > 0$, making $S$ concave up on its entire open domain with a single critical point',
        d: [
          'Because $x = 40$ is an endpoint of the domain',
          'Because $S(40) > 0$',
          'Because the Extreme Value Theorem applies to $(0, \\infty)$',
        ],
        h: 'On an open interval $(0, \\infty)$, global concavity or a single global sign change of $S\'$ upgrades a local extremum to global!',
        e: 'Since $S\'\'(x) > 0$ everywhere on $(0, \\infty)$, $S$ is strictly concave up on the entire domain, so its unique critical point $x = 40$ MUST be the global minimum.',
      },
      {
        p: 'In Packet #26 (printed poster with $A(w) = 186 - 3w - \\frac{360}{w}$ on $w > 0$), what is the feasible domain for the overall poster width $w$ if side margins total $2\\text{ in}$, top+bottom total $3\\text{ in}$, and $wh = 180$?',
        c: '$2 < w < 60$ (so both printed width $w - 2 > 0$ and printed height $\\frac{180}{w} - 3 > 0$)',
        d: ['$0 < w < 180$', '$w > 0$', '$3 < w < 90$'],
        h: 'Both printed dimensions $(w - 2)$ and $(\\frac{180}{w} - 3)$ must be strictly positive!',
        e: '$w - 2 > 0 \\implies w > 2$ and $\\frac{180}{w} - 3 > 0 \\implies w < 60$, so the feasible domain is $(2, 60)$.',
      },
      {
        p: 'Why is it valid to minimize $D^2 = (x - a)^2 + (y - b)^2$ instead of $D = \\sqrt{(x - a)^2 + (y - b)^2}$ in closest-point problems?',
        c: 'Because $D \\ge 0$ and $f(u) = u^2$ is strictly increasing for $u \\ge 0$, so $D$ and $D^2$ achieve their minimum at the exact same $x$',
        d: [
          'Because $\\frac{d}{dx}(D) = \\frac{d}{dx}(D^2)$',
          'Because squaring removes all critical points',
          'Only when the curve is a straight line',
        ],
        h: 'Since $D \\ge 0$, making $D$ as small as possible is identical to making $D^2$ as small as possible.',
        e: 'Squaring a nonnegative function preserves the location of its minima while eliminating messy square roots.',
      },
      {
        p: 'When optimizing a continuous function on a **closed** feasible domain $[a, b]$ (like cutting a wire of length $L$ into a square and a circle), where can the **maximum** area occur?',
        c: 'At an endpoint $x = a$ or $x = b$ (e.g., using ALL the wire for the circle!)',
        d: [
          'ONLY at an interior critical point where $A\'(x) = 0$',
          'Never at an endpoint',
          'Always at $x = L/2$',
        ],
        h: 'For the wire problem, $A(x)$ is concave UP, so the critical point is the MINIMUM and an endpoint gives the MAXIMUM!',
        e: 'Always check BOTH interior critical points AND closed-interval endpoints! For a wire bent into a square + circle, using 100% of the wire for the circle maximizes area.',
      },
      {
        p: 'A Norman window consists of a rectangle of width $w$ and height $h$ topped by a semicircle of diameter $w$. Which equation correctly gives its total perimeter $P$?',
        c: '$P = w + 2h + \\frac{\\pi}{2}w$',
        d: ['$P = 2w + 2h + \\pi w$', '$P = w + 2h + \\pi w$', '$P = 2w + 2h + \\frac{\\pi}{2}w$'],
        h: 'Remember: the top of the rectangle is INSIDE the window (not on the perimeter!), and semicircle arc length is $\\pi r = \\frac{\\pi}{2}w$.',
        e: 'Outer perimeter consists of the bottom ($w$), two vertical sides ($2h$), and the semicircular arc ($\\pi(w/2)$).',
      },
      {
        p: 'A box with a square base $x \\times x$ and height $h$ has a total of $12$ edges (4 bottom, 4 top, 4 vertical). If the total edge length is $120\\text{ cm}$, what is the constraint equation?',
        c: '$8x + 4h = 120$',
        d: ['$4x + 4h = 120$', '$2x^2 + 4xh = 120$', '$x^2 h = 120$'],
        h: 'Count the edges: $4$ of length $x$ on the bottom, $4$ of length $x$ on the top, and $4$ vertical edges of length $h$.',
        e: '$4x + 4x + 4h = 8x + 4h = 120$.',
      },
      {
        p: 'You want to minimize the surface area of a cylindrical can of volume $500\\text{ mL}$. Which is the **constraint** and which is the **objective**?',
        c: 'Constraint: $\\pi r^2 h = 500$; Objective: minimize $S = 2\\pi r^2 + 2\\pi rh$',
        d: [
          'Constraint: $S = 2\\pi r^2 + 2\\pi rh$; Objective: maximize $V = 500$',
          'Constraint: $h = 2r$; Objective: minimize $V$',
          'Constraint: $r + h = 500$; Objective: minimize $S$',
        ],
        h: 'The fixed number ($500\\text{ mL}$) is always the constraint; the word "minimize/maximize" identifies the objective.',
        e: 'Use the fixed volume constraint $\\pi r^2 h = 500$ to eliminate $h$ from the objective function $S$.',
      },
      {
        p: 'On AP Calculus free-response optimization problems, why is finding $f\'(c) = 0$ ALONE NOT enough for full credit?',
        c: 'You must justify that $c$ gives a **global** maximum or minimum (via Candidates Test on $[a,b]$, global First Derivative sign change, or global $f\'\'$ concavity)',
        d: [
          'Because you must also compute $f\'\'\'(c)$',
          'Because critical points are never extrema',
          'Because you must use L\'Hôpital\'s Rule',
        ],
        h: 'A point with $f\'(c) = 0$ could be a local min, local max, or neither!',
        e: 'AP rubrics require an explicit justification proving the critical point is the absolute max/min on the entire domain.',
      },
    ];
    for (const q of optConcept) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.2, §4.3 • Packet #25–#26',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 8 quick numeric optimization warmups (wire, triangles, cones, shipping boxes)
    const quickOpt: { p: string; ans: number; disp: string; h: string; e: string }[] = [
      {
        p: 'A box with a square base ($x \\times x$) and height $h$ has total edge length $8x + 4h = 120\\text{ cm}$. What base side $x$ maximizes its volume $V = x^2 h$?',
        ans: 10,
        disp: '$x = 10\\text{ cm}$',
        h: 'Substitute $h = 30 - 2x$ into $V(x) = 30x^2 - 2x^3$ and solve $V\'(x) = 0$.',
        e: '$V\'(x) = 60x - 6x^2 = 0 \\implies x = 10\\text{ cm}$ (a $10 \\times 10 \\times 10$ cube!).',
      },
      {
        p: 'A parcel has a square cross-section ($x \\times x$) and length $L$ subject to the postal limit $4x + L = 108\\text{ in}$. Find $x$ (in inches) that maximizes volume $V = x^2 L$.',
        ans: 18,
        disp: '$x = 18\\text{ in}$',
        h: 'Maximize $V(x) = x^2(108 - 4x) = 108x^2 - 4x^3$.',
        e: '$V\'(x) = 216x - 12x^2 = 0 \\implies x = 18\\text{ in}$ (with $L = 36\\text{ in}$).',
      },
      {
        p: 'A right triangle has legs $x > 0$ and $y > 0$ with $x + y = 16$. What is its **maximum possible area**?',
        ans: 32,
        disp: '$32$',
        h: 'Maximize $A(x) = \\frac{1}{2}x(16 - x)$.',
        e: '$A\'(x) = 8 - x = 0 \\implies x = y = 8$, giving $A_{\\max} = \\frac{1}{2}(8)(8) = 32$.',
      },
      {
        p: 'A right triangle has hypotenuse $10$. What is its **maximum possible area**?',
        ans: 25,
        disp: '$25$',
        h: 'Maximize $A^2 = \\frac{1}{4}x^2(100 - x^2)$.',
        e: '$\\frac{d}{dx}(100x^2 - x^4) = 0 \\implies x^2 = 50 \\implies x = y = 5\\sqrt{2}$, giving $A_{\\max} = \\frac{1}{2}(50) = 25$.',
      },
      {
        p: 'A rectangle has perimeter $60\\text{ m}$. What is its **maximum possible area** (in $\\text{m}^2$)?',
        ans: 225,
        disp: '$225\\text{ m}^2$',
        h: 'Constraint $2x + 2y = 60 \\implies y = 30 - x$. Maximize $x(30 - x)$.',
        e: '$A\'(x) = 30 - 2x = 0 \\implies x = y = 15\\text{ m}$, giving $A_{\\max} = 225\\text{ m}^2$.',
      },
      {
        p: 'A rectangle has fixed area $64\\text{ m}^2$. What is its **minimum possible perimeter** (in m)?',
        ans: 32,
        disp: '$32\\text{ m}$',
        h: 'Minimize $P(x) = 2x + \\frac{128}{x}$.',
        e: '$P\'(x) = 2 - \\frac{128}{x^2} = 0 \\implies x = y = 8\\text{ m}$, giving $P_{\\min} = 32\\text{ m}$.',
      },
      {
        p: 'Find the maximum value of $f(x) = x - x^2$ on $[0, 1]$.',
        ans: 0.25,
        disp: '$\\frac{1}{4}$',
        h: 'Solve $f\'(x) = 1 - 2x = 0$.',
        e: 'Critical point $x = \\frac{1}{2}$ gives $f(1/2) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$.',
      },
      {
        p: 'A beam\'s strength is proportional to $w h^2$, where $w^2 + h^2 = 12$ (cut from a log of diameter $\\sqrt{12}$). Find $w$ that maximizes strength $S(w) = w(12 - w^2)$.',
        ans: 2,
        disp: '$w = 2$',
        h: 'Differentiate $S(w) = 12w - w^3$ and set $S\'(w) = 0$.',
        e: '$S\'(w) = 12 - 3w^2 = 0 \\implies w^2 = 4 \\implies w = 2$.',
      },
    ];
    for (const q of quickOpt) {
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        hint: q.h,
        explanation: q.e,
      });
    }
  }

  return b.build();
}
