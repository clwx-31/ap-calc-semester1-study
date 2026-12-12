import type { PracticeBankProblem } from '../../types/study';
import { BankBuilder, fmtDec, fmtFrac } from './helpers';

export function buildModule3Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-3', 'm3-b');

  // =========================================================================
  // TOPIC 1: Projectile & Vertical Motion Kinematics (18 problems)
  // =========================================================================
  {
    const topic = 'Projectile & Vertical Motion';

    // 1.1 Maximum height & time to max height (Packet #13a, HH §2.1, §3.1) — 6 problems
    const maxHCases: [number, number, string][] = [
      [80, 16, 'ft'], // Packet #13(a): t=2.5, max=100
      [64, 16, 'ft'], // t=2, max=64
      [96, 16, 'ft'], // t=3, max=144
      [112, 16, 'ft'], // t=3.5, max=196
      [49, 4.9, 'm'], // t=5, max=122.5
      [29.4, 4.9, 'm'], // t=3, max=44.1
    ];
    for (const [v0, halfG, unit] of maxHCases) {
      const tPeak = v0 / (2 * halfG);
      const hPeak = v0 * tPeak - halfG * tPeak * tPeak;
      b.num({
        topic,
        sourceRef: 'HH §3.1 • Packet #13(a)',
        difficulty: 'Core',
        prompt: `A ball is launched vertically upward with height $s(t) = ${v0}t - ${halfG}t^2$ (${unit}, $t$ in seconds). Find the **maximum height** reached by the ball (in ${unit}).`,
        answer: hPeak,
        display: `$${fmtDec(hPeak, 2)}\\text{ ${unit}}$`,
        tolerance: 0.05,
        unitHint: `Height in ${unit}`,
        hint: `Set $v(t) = s'(t) = ${v0} - ${2 * halfG}t = 0$ to find the peak time, then plug into $s(t)$.`,
        explanation: `$v(t) = ${v0} - ${2 * halfG}t = 0 \\implies t = ${fmtDec(tPeak, 2)}\\text{ s}$. Plugging in: $s(${fmtDec(tPeak, 2)}) = ${fmtDec(hPeak, 2)}\\text{ ${unit}}$.`,
      });
    }

    // 1.2 Velocity at a given height (Packet #13b) — 6 problems
    // s(t) = v0 t - 16 t^2 = 16 t1 t2 -> v0 = 16(t1+t2), h = 16 t1 t2
    const heightVelCases: [number, number, 'up' | 'down'][] = [
      [2, 3, 'up'],    // v0=80, h=96 -> Packet #13(b)! v(2) = 16
      [2, 3, 'down'],  // v(3) = -16
      [1, 4, 'up'],    // v0=80, h=64 -> v(1) = 48
      [1, 5, 'down'],  // v0=96, h=80 -> v(5) = -64
      [2, 4, 'up'],    // v0=96, h=128 -> v(2) = 32
      [1, 3, 'down'],  // v0=64, h=48 -> v(3) = -32
    ];
    for (const [t1, t2, dir] of heightVelCases) {
      const v0 = 16 * (t1 + t2);
      const hTarget = 16 * t1 * t2;
      const tUse = dir === 'up' ? t1 : t2;
      const vAns = v0 - 32 * tUse;
      b.num({
        topic,
        sourceRef: 'HH §3.1 • Packet #13(b)',
        difficulty: 'Standard',
        prompt: `A ball's height is $s(t) = ${v0}t - 16t^2$ (feet). Find its velocity (in ft/s) when it is $${hTarget}\\text{ ft}$ above the ground on the way **${dir}**.`,
        answer: vAns,
        display: `$${vAns}\\text{ ft/s}$`,
        hint: `Solve $${v0}t - 16t^2 = ${hTarget}$ for the two times, pick the ${dir === 'up' ? 'earlier' : 'later'} time, and evaluate $v(t) = ${v0} - 32t$.`,
        explanation: `$16t^2 - ${v0}t + ${hTarget} = 0 \\implies (t - ${t1})(t - ${t2}) = 0$. On the way ${dir}, $t = ${tUse}$, giving $v(${tUse}) = ${v0} - 32(${tUse}) = ${vAns}\\text{ ft/s}$.`,
      });
    }

    // 1.3 Ground impact time & impact velocity (Packet #9) — 6 problems
    const impCases: [number, number, 'time' | 'vel'][] = [
      [58, 0.83, 'time'], // Packet #9(b)
      [58, 0.83, 'vel'],  // Packet #9(b): -58
      [40, 1.6, 'time'],  // t = 25
      [40, 1.6, 'vel'],   // -40
      [72, 16, 'time'],   // t = 4.5
      [96, 16, 'vel'],    // -96
    ];
    for (const [v0, g, mode] of impCases) {
      const tImpact = v0 / g;
      if (mode === 'time') {
        b.num({
          topic,
          sourceRef: 'HH §2.1 • Packet #9(b)',
          difficulty: 'Standard',
          prompt: `A projectile's height is $H(t) = ${v0}t - ${g}t^2$. At what positive time $t > 0$ does the projectile return to the ground ($H(t) = 0$)?`,
          answer: tImpact,
          display: `$${fmtDec(tImpact, 3)}\\text{ s}$`,
          tolerance: 0.03,
          hint: `Factor $t(${v0} - ${g}t) = 0$ and solve for $t > 0$.`,
          explanation: `$H(t) = t(${v0} - ${g}t) = 0 \\implies t = \\frac{${v0}}{${g}} \\approx ${fmtDec(tImpact, 3)}\\text{ s}$.`,
        });
      } else {
        b.num({
          topic,
          sourceRef: 'HH §2.1 • Packet #9(b)',
          difficulty: 'Core',
          prompt: `A projectile is launched from ground level with height $H(t) = ${v0}t - ${g}t^2$. What is its **impact velocity** when it hits the ground ($t > 0$)?`,
          answer: -v0,
          display: `$-${v0}$`,
          hint: `Find $t_{\\text{impact}} = ${v0}/${g}$ and substitute into $v(t) = ${v0} - ${2 * g}t$.`,
          explanation: `At $t = \\frac{${v0}}{${g}}$, $v(t) = ${v0} - 2(${g})\\left(\\frac{${v0}}{${g}}\\right) = -${v0}$ (exact opposite of launch velocity!).`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 2: Rectilinear Motion (Position, Velocity, Acceleration) (18 problems)
  // =========================================================================
  {
    const topic = 'Rectilinear Motion (s, v, a)';

    // Family: v(t) = 3(t - r1)(t - r2) => s(t) = t^3 - 1.5(r1+r2)t^2 + 3 r1 r2 t
    // Pick r1 + r2 even so all coefficients are integers!
    const rectCases: [number, number, number][] = [
      [2, 6, 3], // Packet #18: s(t) = t^3 - 12t^2 + 36t, a(3) = -6
      [1, 5, 2], // s(t) = t^3 - 9t^2 + 15t
      [1, 3, 4], // s(t) = t^3 - 6t^2 + 9t
      [2, 4, 5], // s(t) = t^3 - 9t^2 + 24t
      [3, 5, 2], // s(t) = t^3 - 12t^2 + 45t
      [2, 8, 6], // s(t) = t^3 - 15t^2 + 48t
    ];
    for (const [r1, r2, tEval] of rectCases) {
      const bCoef = (3 * (r1 + r2)) / 2;
      const cCoef = 3 * r1 * r2;
      const sLatex = `s(t) = t^3 - ${bCoef}t^2 + ${cCoef}t`;
      const aEval = 6 * tEval - 2 * bCoef;
      const vEval = 3 * (tEval - r1) * (tEval - r2);

      // Problem A: acceleration at tEval
      b.num({
        topic,
        sourceRef: 'HH §2.5 • Packet #18(a)',
        difficulty: 'Core',
        prompt: `A particle moves along a line with position $${sLatex}$ ($t \\ge 0$). Find its **acceleration** $a(${tEval})$.`,
        answer: aEval,
        display: `$${aEval}$`,
        hint: 'Differentiate twice: $v(t) = s\'(t)$ and $a(t) = v\'(t)$.',
        explanation: `$v(t) = 3t^2 - ${2 * bCoef}t + ${cCoef}$ and $a(t) = 6t - ${2 * bCoef}$. Thus $a(${tEval}) = 6(${tEval}) - ${2 * bCoef} = ${aEval}$.`,
      });

      // Problem B: velocity at tEval
      b.num({
        topic,
        sourceRef: 'HH §2.4 • Packet #18(a)',
        difficulty: 'Core',
        prompt: `For a particle with position $${sLatex}$, find its **velocity** $v(${tEval})$.`,
        answer: vEval,
        display: `$${vEval}$`,
        hint: 'Compute $v(t) = s\'(t)$ and substitute $t = ' + tEval + '$.',
        explanation: `$v(t) = 3t^2 - ${2 * bCoef}t + ${cCoef} = 3(t - ${r1})(t - ${r2})$, so $v(${tEval}) = 3(${tEval - r1})(${tEval - r2}) = ${vEval}$.`,
      });

      // Problem C: total distance traveled on [0, r2] (changes direction at r1!)
      const s0 = 0;
      const sR1 = r1 * r1 * r1 - bCoef * r1 * r1 + cCoef * r1;
      const sR2 = r2 * r2 * r2 - bCoef * r2 * r2 + cCoef * r2;
      const totalDist = Math.abs(sR1 - s0) + Math.abs(sR2 - sR1);
      b.num({
        topic,
        sourceRef: 'HH §2.4 • AP Classic',
        difficulty: 'Challenge',
        prompt: `A particle moves along a line with $${sLatex}$. Find the **total distance traveled** on the interval $[0, ${r2}]$.`,
        answer: totalDist,
        display: `$${totalDist}$`,
        hint: `Find where $v(t) = 0$ inside $(0, ${r2})$ (that's $t = ${r1}$!), then sum $|s(${r1}) - s(0)| + |s(${r2}) - s(${r1})|$.`,
        explanation: `$v(t) = 3(t-${r1})(t-${r2})$ changes sign at $t=${r1}$. $s(0)=0$, $s(${r1})=${sR1}$, $s(${r2})=${sR2}$. Total distance $= |${sR1} - 0| + |${sR2} - ${sR1}| = ${Math.abs(sR1)} + ${Math.abs(sR2 - sR1)} = ${totalDist}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Speeding Up vs. Slowing Down (18 problems)
  // =========================================================================
  {
    const topic = 'Speeding Up vs. Slowing Down';

    // 3.1 Evaluate v(t) and a(t) at a point to classify — 12 problems
    const speedCases: [number, number, number][] = [
      [2, 6, 1], // v>0, a<0 => slowing down
      [2, 6, 3], // v<0, a<0 => speeding up
      [2, 6, 5], // v<0, a>0 => slowing down
      [2, 6, 7], // v>0, a>0 => speeding up
      [1, 5, 0.5],
      [1, 5, 2],
      [1, 5, 4],
      [1, 5, 6],
      [2, 4, 1],
      [2, 4, 2.5],
      [2, 4, 3.5],
      [2, 4, 5],
    ];
    for (const [r1, r2, t0] of speedCases) {
      const bCoef = (3 * (r1 + r2)) / 2;
      const cCoef = 3 * r1 * r2;
      const v0 = 3 * (t0 - r1) * (t0 - r2);
      const a0 = 6 * t0 - 2 * bCoef;
      const speedingUp = v0 * a0 > 0;
      const vSign = v0 > 0 ? 'positive' : 'negative';
      const aSign = a0 > 0 ? 'positive' : 'negative';
      b.mcq({
        topic,
        sourceRef: 'HH §2.5 • Packet #18(b)',
        difficulty: 'Standard',
        prompt: `A particle has position $s(t) = t^3 - ${bCoef}t^2 + ${cCoef}t$. At $t = ${t0}$, is the particle **speeding up** or **slowing down**?`,
        correct: speedingUp
          ? `Speeding up ($v(${t0})$ and $a(${t0})$ are both ${vSign})`
          : `Slowing down ($v(${t0})$ is ${vSign} while $a(${t0})$ is ${aSign})`,
        distractors: [
          speedingUp
            ? `Slowing down ($v(${t0})$ and $a(${t0})$ have opposite signs)`
            : `Speeding up ($v(${t0})$ and $a(${t0})$ have the same sign)`,
          'Neither — the particle is momentarily at rest ($v = 0$)',
          'Moving at constant nonzero speed ($a = 0$)',
        ],
        hint: `Compute both $v(${t0})$ and $a(${t0})$. Same signs $\\implies$ speeding up; opposite signs $\\implies$ slowing down.`,
        explanation: `$v(${t0}) = ${fmtDec(v0, 2)}$ (${vSign}) and $a(${t0}) = ${fmtDec(a0, 2)}$ (${aSign}). Since they have ${speedingUp ? 'the **same** sign' : '**opposite** signs'}, the particle is **${speedingUp ? 'speeding up' : 'slowing down'}**.`,
      });
    }

    // 3.2 Interval & conceptual speeding-up questions — 6 problems
    const spdConcepts: { p: string; c: string; d: string[]; h: string; e: string }[] = [
      {
        p: 'For $s(t) = t^3 - 12t^2 + 36t$ ($t \\ge 0$), on which intervals is the particle **speeding up**?',
        c: '$(2, 4) \\cup (6, \\infty)$',
        d: ['$(0, 2) \\cup (4, 6)$', '$(4, \\infty)$ only', '$(0, 2) \\cup (6, \\infty)$'],
        h: 'Compare signs of $v(t) = 3(t-2)(t-6)$ and $a(t) = 6(t-4)$ on $(0,2), (2,4), (4,6), (6,\\infty)$.',
        e: 'On $(2,4)$ both $v<0, a<0$; on $(6,\\infty)$ both $v>0, a>0$. So speeding up on $(2,4) \\cup (6,\\infty)$.',
      },
      {
        p: 'If a particle is moving to the LEFT ($v(t) < 0$) and its acceleration is NEGATIVE ($a(t) < 0$), then its **speed** $|v(t)|$ is:',
        c: 'Increasing (the particle is speeding up in the negative direction)',
        d: ['Decreasing (because $a(t) < 0$)', 'Constant', 'Zero'],
        h: 'Negative acceleration only means velocity is becoming more negative—if $v$ is already negative, $|v|$ grows!',
        e: 'Since $v < 0$ and $a < 0$ have the same sign, the velocity becomes more negative, so speed $|v|$ is increasing.',
      },
      {
        p: 'Suppose $v(t) = \\sin(t)$ on $(0, 2\\pi)$. At $t = \\frac{3\\pi}{4}$, the particle is:',
        c: 'Slowing down ($v > 0, a < 0$)',
        d: ['Speeding up ($v > 0, a > 0$)', 'Speeding up ($v < 0, a < 0$)', 'At rest'],
        h: 'Evaluate $v(3\\pi/4) = \\sin(3\\pi/4)$ and $a(3\\pi/4) = \\cos(3\\pi/4)$.',
        e: '$v(3\\pi/4) = \\frac{\\sqrt{2}}{2} > 0$ and $a(3\\pi/4) = -\\frac{\\sqrt{2}}{2} < 0$. Opposite signs $\\implies$ slowing down.',
      },
      {
        p: 'A particle moves with $v(t) = (t - 1)(t - 4)^2$. At how many times does the particle **change direction**?',
        c: '$1$ time (at $t = 1$ only)',
        d: ['$2$ times (at $t = 1$ and $t = 4$)', '$0$ times', '$3$ times'],
        h: 'Does $(t - 4)^2$ change sign at $t = 4$?',
        e: 'At $t = 4$, $v(t)$ touches $0$ and stays positive (even multiplicity), so the particle only changes direction at $t = 1$.',
      },
      {
        p: 'If $v(3) = -5\\text{ m/s}$ and $a(3) = 2\\text{ m/s}^2$, which statement is true at $t = 3$?',
        c: 'The particle is moving left and slowing down',
        d: [
          'The particle is moving right and speeding up',
          'The particle is moving left and speeding up',
          'The particle is moving right and slowing down',
        ],
        h: 'Sign of $v$ tells direction; comparing signs of $v$ and $a$ tells speeding up vs. slowing down.',
        e: '$v(3) < 0$ means moving left; $v(3)$ and $a(3)$ have opposite signs, so it is slowing down.',
      },
      {
        p: 'The derivative of speed $|v(t)|$ (when $v(t) \\neq 0$) is positive precisely when:',
        c: '$v(t) \\cdot a(t) > 0$',
        d: ['$a(t) > 0$', '$v(t) > 0$', '$v(t) + a(t) > 0$'],
        h: 'Speed increases when velocity and acceleration point in the same direction.',
        e: 'By Chain Rule, $\\frac{d}{dt}|v(t)| = \\frac{v(t)a(t)}{|v(t)|}$, which is positive iff $v(t)a(t) > 0$.',
      },
    ];
    for (const q of spdConcepts) {
      b.mcq({
        topic,
        sourceRef: 'HH §2.5 • Packet #18(b)',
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
  // TOPIC 4: Related Rates — Spheres, Circles & Cubes (18 problems)
  // =========================================================================
  {
    const topic = 'Related Rates: Spheres & Cubes';

    // 4.1 Melting snowball surface area S = pi D^2 (Packet #19) — 6 problems
    const snowCases: [number, number][] = [
      [1, 10], // Packet #19 exact: -1/(20pi)
      [2, 8],  // -2/(16pi) = -1/(8pi)
      [3, 6],  // -3/(12pi) = -1/(4pi)
      [4, 10], // -4/(20pi) = -1/(5pi)
      [5, 5],  // -5/(10pi) = -1/(2pi)
      [6, 12], // -6/(24pi) = -1/(4pi)
    ];
    for (const [dS, D] of snowCases) {
      const ans = -dS / (2 * Math.PI * D);
      b.num({
        topic,
        sourceRef: 'HH §4.6 • Packet #19',
        difficulty: 'Standard',
        prompt: `A spherical snowball melts so that its surface area $S = \\pi D^2$ decreases at $${dS}\\text{ cm}^2/\\text{min}$. Find $\\frac{dD}{dt}$ (in cm/min, include the negative sign) when the diameter is $D = ${D}\\text{ cm}$.`,
        answer: ans,
        display: `$\\frac{${-dS}}{${2 * D}\\pi} \\approx ${fmtDec(ans, 4)}$`,
        tolerance: 0.005,
        unitHint: 'Negative value (e.g. -1/(20*pi))',
        hint: 'Differentiate $S = \\pi D^2$ w.r.t. $t$: $\\frac{dS}{dt} = 2\\pi D \\frac{dD}{dt}$, with $\\frac{dS}{dt} = -' + dS + '$.',
        explanation: `$-${dS} = 2\\pi(${D})\\frac{dD}{dt} \\implies \\frac{dD}{dt} = \\frac{-${dS}}{${2 * D}\\pi} \\approx ${fmtDec(ans, 4)}\\text{ cm/min}$.`,
      });
    }

    // 4.2 Inflating spherical balloon V = (4/3) pi r^3 — 6 problems
    const balCases: [number, number][] = [
      [100, 5], // 100/(100pi) = 1/pi
      [36, 3],  // 36/(36pi) = 1/pi
      [64, 4],  // 64/(64pi) = 1/pi
      [80, 2],  // 80/(16pi) = 5/pi
      [144, 6], // 144/(144pi) = 1/pi
      [48, 2],  // 48/(16pi) = 3/pi
    ];
    for (const [dV, r] of balCases) {
      const den = 4 * r * r;
      const ans = dV / (den * Math.PI);
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Core',
        prompt: `Air is pumped into a spherical balloon at $${dV}\\text{ cm}^3/\\text{s}$. How fast is the radius $r$ increasing (in cm/s) when $r = ${r}\\text{ cm}$? (Use $V = \\frac{4}{3}\\pi r^3$.)`,
        answer: ans,
        display: `$\\frac{${dV}}{${den}\\pi} \\approx ${fmtDec(ans, 4)}$`,
        tolerance: 0.005,
        unitHint: 'Accepts expressions with pi (e.g. 1/pi)',
        hint: '$\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$.',
        explanation: `$${dV} = 4\\pi(${r})^2 \\frac{dr}{dt} = ${den}\\pi \\frac{dr}{dt} \\implies \\frac{dr}{dt} = \\frac{${dV}}{${den}\\pi} \\approx ${fmtDec(ans, 4)}\\text{ cm/s}$.`,
      });
    }

    // 4.3 Expanding circle & cube — 6 problems
    const cubeCir: [number, number, 'cubeV' | 'cubeS' | 'circleA'][] = [
      [3, 4, 'cubeV'],
      [2, 5, 'cubeV'],
      [3, 4, 'cubeS'],
      [2, 6, 'cubeS'],
      [4, 5, 'circleA'],
      [3, 7, 'circleA'],
    ];
    for (const [rate, dim, kind] of cubeCir) {
      if (kind === 'cubeV') {
        const ans = 3 * dim * dim * rate;
        b.num({
          topic,
          sourceRef: 'HH §4.6',
          difficulty: 'Core',
          prompt: `Every edge of a cube grows at $${rate}\\text{ cm/s}$. How fast is the **volume** $V = s^3$ increasing (in $\\text{cm}^3/\\text{s}$) when each edge is $s = ${dim}\\text{ cm}$?`,
          answer: ans,
          display: `$${ans}\\text{ cm}^3/\\text{s}$`,
          hint: '$\\frac{dV}{dt} = 3s^2 \\frac{ds}{dt}$.',
          explanation: `$\\frac{dV}{dt} = 3(${dim})^2(${rate}) = ${ans}\\text{ cm}^3/\\text{s}$.`,
        });
      } else if (kind === 'cubeS') {
        const ans = 12 * dim * rate;
        b.num({
          topic,
          sourceRef: 'HH §4.6',
          difficulty: 'Core',
          prompt: `Every edge of a cube grows at $${rate}\\text{ cm/s}$. How fast is the **surface area** $S = 6s^2$ increasing (in $\\text{cm}^2/\\text{s}$) when $s = ${dim}\\text{ cm}$?`,
          answer: ans,
          display: `$${ans}\\text{ cm}^2/\\text{s}$`,
          hint: '$\\frac{dS}{dt} = 12s \\frac{ds}{dt}$.',
          explanation: `$\\frac{dS}{dt} = 12(${dim})(${rate}) = ${ans}\\text{ cm}^2/\\text{s}$.`,
        });
      } else {
        const ans = 2 * Math.PI * dim * rate;
        b.num({
          topic,
          sourceRef: 'HH §4.6',
          difficulty: 'Core',
          prompt: `A circular ripple expands so its radius grows at $${rate}\\text{ m/s}$. How fast is the **area** $A = \\pi r^2$ increasing (in $\\text{m}^2/\\text{s}$) when $r = ${dim}\\text{ m}$?`,
          answer: ans,
          display: `$${2 * dim * rate}\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          unitHint: 'Accepts expressions like 40*pi or decimals',
          hint: '$\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.',
          explanation: `$\\frac{dA}{dt} = 2\\pi(${dim})(${rate}) = ${2 * dim * rate}\\pi \\approx ${fmtDec(ans, 3)}\\text{ m}^2/\\text{s}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 5: Related Rates — Shadows & Similar Triangles (16 problems)
  // =========================================================================
  {
    const topic = 'Related Rates: Shadows';

    // Pole height H, person height h, walking speed v, distance d (irrelevant!), ask shadow length rate OR shadow tip rate
    const shadCases: [number, number, number, number, 'len' | 'tip'][] = [
      [15, 6, 5, 40, 'len'], // Packet #20 exact: 10/3
      [15, 6, 5, 40, 'tip'], // 25/3
      [18, 6, 4, 25, 'len'], // (6/12)*4 = 2
      [18, 6, 4, 25, 'tip'], // 6
      [20, 5, 6, 30, 'len'], // (5/15)*6 = 2
      [20, 5, 6, 30, 'tip'], // 8
      [12, 6, 3, 15, 'len'], // 3
      [12, 6, 3, 15, 'tip'], // 6
      [16, 6, 5, 20, 'len'], // (6/10)*5 = 3
      [16, 6, 5, 20, 'tip'], // 8
      [14, 6, 4, 35, 'len'], // (6/8)*4 = 3
      [14, 6, 4, 35, 'tip'], // 7
      [21, 6, 5, 50, 'len'], // (6/15)*5 = 2
      [24, 6, 6, 18, 'tip'], // (24/18)*6 = 8
    ];
    for (const [H, h, v, d, mode] of shadCases) {
      // s/h = (x+s)/H => (H - h) s = h x => ds/dt = (h / (H-h)) v; tip rate = dx/dt + ds/dt = (H / (H-h)) v
      const num = (mode === 'len' ? h : H) * v;
      const den = H - h;
      const ans = num / den;
      const ask =
        mode === 'len'
          ? 'How fast is the **length of the person\'s shadow** growing (in ft/s)?'
          : 'How fast is the **tip of the shadow** moving away from the pole (in ft/s)?';
      b.num({
        topic,
        sourceRef: 'HH §4.6 • Packet #20',
        difficulty: mode === 'tip' ? 'Challenge' : 'Standard',
        prompt: `A streetlight sits atop a $${H}\\text{-ft}$ pole. A $${h}\\text{-ft}$ person walks away from the pole at $${v}\\text{ ft/s}$. When the person is $${d}\\text{ ft}$ from the pole, ${ask}`,
        answer: ans,
        display: `$${fmtFrac(num, den)}$ ft/s`,
        tolerance: 0.02,
        hint:
          mode === 'len'
            ? `Similar triangles: $\\frac{s}{${h}} = \\frac{x + s}{${H}}$. Solve for $s$ in terms of $x$, then differentiate.`
            : `The tip is at distance $x + s$ from the pole, so tip speed $= \\frac{dx}{dt} + \\frac{ds}{dt}$.`,
        explanation: `From $\\frac{s}{${h}} = \\frac{x+s}{${H}}$, we get $${den}s = ${h}x \\implies \\frac{ds}{dt} = ${fmtFrac(h * v, den)}\\text{ ft/s}$. ${mode === 'tip' ? `Tip speed $= ${v} + ${fmtFrac(h * v, den)} = ${fmtFrac(num, den)}\\text{ ft/s}$.` : `(Notice the $${d}\\text{ ft}$ distance cancels out!)`}`,
      });
    }

    // 2 conceptual shadow questions
    b.mcq({
      topic,
      sourceRef: 'HH §4.6 • Packet #20',
      difficulty: 'Standard',
      prompt: 'When a person walks away from a streetlight at constant speed $v$, how does the rate of growth of their shadow length depend on their current distance $x$ from the pole?',
      correct: 'It is constant and completely independent of $x$',
      distractors: [
        'It grows proportionally to $x$',
        'It shrinks inversely with $x^2$',
        'It doubles every time $x$ doubles',
      ],
      hint: 'Check whether $x$ appears in $\\frac{ds}{dt} = \\frac{h}{H-h}\\frac{dx}{dt}$.',
      explanation: 'Because $s = \\frac{h}{H-h}x$ is linear in $x$, its derivative $\\frac{ds}{dt} = \\frac{h}{H-h}v$ is constant for all $x > 0$.',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §4.6 • Packet #20',
      difficulty: 'Standard',
      prompt: 'If a $6\\text{-ft}$ person walks **toward** a $15\\text{-ft}$ pole at $5\\text{ ft/s}$, what is $\\frac{ds}{dt}$ (rate of change of shadow length)?',
      correct: '$-\\frac{10}{3}\\text{ ft/s}$ (shadow is shrinking)',
      distractors: ['$+\\frac{10}{3}\\text{ ft/s}$', '$-\\frac{25}{3}\\text{ ft/s}$', '$-2\\text{ ft/s}$'],
      hint: 'Walking toward the pole means $\\frac{dx}{dt} = -5\\text{ ft/s}$.',
      explanation: '$s = \\frac{2}{3}x \\implies \\frac{ds}{dt} = \\frac{2}{3}(-5) = -\\frac{10}{3}\\text{ ft/s}$.',
    });
  }

  // =========================================================================
  // TOPIC 6: Related Rates — Ships, Cars & Sliding Ladders (20 problems)
  // =========================================================================
  {
    const topic = 'Related Rates: Ships & Ladders';

    // 6.1 Two moving ships/cars (Packet #21) — 10 problems
    const shipCases: [number, number, number, number, boolean][] = [
      [150, 35, 25, 4, true],  // Packet #21 exact: x=10, dx=-35, y=100, dy=25 -> 21.393
      [150, 35, 25, 2, true],  // x=80, y=50
      [100, 20, 30, 2, true],  // x=60, y=60
      [120, 30, 40, 3, true],  // x=30, y=120
      [80, 15, 20, 4, true],   // x=20, y=80
      [0, 30, 40, 2, false],   // separating from origin: D' = 50
      [0, 50, 120, 1, false],  // separating: D' = 130
      [0, 60, 80, 3, false],   // separating: D' = 100
      [60, 20, 15, 2, true],   // x=20, y=30
      [200, 40, 30, 4, true],  // x=40, y=120
    ];
    for (const [xInit, vx, vy, t, approaching] of shipCases) {
      const x = approaching ? xInit - vx * t : vx * t;
      const dx = approaching ? -vx : vx;
      const y = vy * t;
      const dy = vy;
      const D = Math.hypot(x, y);
      const dD = (x * dx + y * dy) / D;
      const prompt = approaching
        ? `At noon, Ship A is $${xInit}\\text{ km}$ due west of Ship B. Ship A sails **east** at $${vx}\\text{ km/h}$ while Ship B sails **north** at $${vy}\\text{ km/h}$. How fast is the distance between them changing (in km/h) after $${t}$ hours?`
        : `Two cars leave the same intersection at noon: Car A drives **east** at $${vx}\\text{ mph}$ and Car B drives **north** at $${vy}\\text{ mph}$. How fast is the straight-line distance between them increasing (in mph) after $${t}$ hours?`;
      b.num({
        topic,
        sourceRef: 'HH §4.6 • Packet #21',
        difficulty: approaching ? 'Challenge' : 'Core',
        prompt,
        answer: dD,
        display: `$${fmtDec(dD, 3)}$`,
        tolerance: 0.05,
        unitHint: 'Round to 3 decimal places',
        hint: 'Use $D^2 = x^2 + y^2 \\implies \\frac{dD}{dt} = \\frac{x\\frac{dx}{dt} + y\\frac{dy}{dt}}{D}$. Watch the sign of $\\frac{dx}{dt}$!',
        explanation: `At $t=${t}$: $x=${x}, \\frac{dx}{dt}=${dx}, y=${y}, \\frac{dy}{dt}=${dy}, D=\\sqrt{${x * x + y * y}} \\approx ${fmtDec(D, 3)}$. Thus $\\frac{dD}{dt} = \\frac{(${x})(${dx}) + (${y})(${dy})}{${fmtDec(D, 3)}} \\approx ${fmtDec(dD, 3)}$.`,
      });
    }

    // 6.2 Sliding ladders against a wall — 10 problems
    const ladCases: [number, number, number, 'dy' | 'area'][] = [
      [10, 6, 2, 'dy'],   // y=8, dy = -(6*2)/8 = -1.5
      [10, 8, 3, 'dy'],   // y=6, dy = -4
      [13, 5, 2, 'dy'],   // y=12, dy = -10/12 = -5/6
      [13, 12, 1, 'dy'],  // y=5, dy = -12/5 = -2.4
      [25, 7, 4, 'dy'],   // y=24, dy = -28/24 = -7/6
      [25, 15, 2, 'dy'],  // y=20, dy = -1.5
      [15, 9, 2, 'dy'],   // y=12, dy = -1.5
      [10, 6, 2, 'area'], // A = 1/2 xy => dA/dt = 1/2(x dy + y dx) = 1/2(6(-1.5) + 8(2)) = 3.5
      [13, 5, 2, 'area'], // dA/dt = 1/2(5(-5/6) + 12(2)) = 1/2(-25/6 + 24) = 119/12
      [10, 8, 3, 'area'], // dA/dt = 1/2(8(-4) + 6(3)) = -7
    ];
    for (const [L, x, dx, mode] of ladCases) {
      const y = Math.round(Math.sqrt(L * L - x * x));
      const dyNum = -x * dx;
      const dyDen = y;
      const dy = dyNum / dyDen;
      if (mode === 'dy') {
        b.num({
          topic,
          sourceRef: 'HH §4.6',
          difficulty: 'Standard',
          prompt: `A $${L}\\text{-ft}$ ladder leans against a vertical wall. The bottom slides away from the wall at $${dx}\\text{ ft/s}$. Find $\\frac{dy}{dt}$ (rate of change of the top's height, in ft/s, include the minus sign) when the bottom is $${x}\\text{ ft}$ from the wall.`,
          answer: dy,
          display: `$${fmtFrac(dyNum, dyDen)}$ ft/s`,
          tolerance: 0.02,
          hint: 'Differentiate $x^2 + y^2 = ' + L * L + '$ to get $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$.',
          explanation: `When $x = ${x}$, $y = \\sqrt{${L}^2 - ${x}^2} = ${y}$. Then $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{${x}}{${y}}(${dx}) = ${fmtFrac(dyNum, dyDen)}\\text{ ft/s}$.`,
        });
      } else {
        const dANum = y * y * dx - x * x * dx;
        const dADen = 2 * y;
        const dA = dANum / dADen;
        b.num({
          topic,
          sourceRef: 'HH §4.6',
          difficulty: 'Challenge',
          prompt: `A $${L}\\text{-ft}$ ladder slides down a wall with its base moving out at $${dx}\\text{ ft/s}$. Find the rate of change of the **area** $A = \\frac{1}{2}xy$ of the triangle formed by the ladder, wall, and floor (in $\\text{ft}^2/\\text{s}$) when $x = ${x}\\text{ ft}$.`,
          answer: dA,
          display: `$${fmtFrac(dANum, dADen)}\\text{ ft}^2/\\text{s}$`,
          tolerance: 0.02,
          hint: 'First find $y$ and $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$, then use $\\frac{dA}{dt} = \\frac{1}{2}(x\\frac{dy}{dt} + y\\frac{dx}{dt})$.',
          explanation: `$y = ${y}$, $\\frac{dy}{dt} = ${fmtFrac(dyNum, dyDen)}$. Thus $\\frac{dA}{dt} = \\frac{1}{2}\\left(${x}\\cdot(${fmtFrac(dyNum, dyDen)}) + ${y}(${dx})\\right) = ${fmtFrac(dANum, dADen)}\\text{ ft}^2/\\text{s}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 7: Related Rates — Cones & Cylinders (16 problems)
  // =========================================================================
  {
    const topic = 'Related Rates: Cones & Tanks';

    // 7.1 Conical tanks: R/H = k (so r = k h, V = (1/3) pi k^2 h^3 => dV/dt = pi k^2 h^2 dh/dt) — 10 problems
    const coneCases: [number, number, number, number][] = [
      [3, 9, 6, 4],    // r = h/3, h=6, dV=4 -> dh/dt = 4/(4pi) = 1/pi
      [4, 8, 4, 8],    // r = h/2, h=4, dV=8 -> dh/dt = 8/(4pi) = 2/pi
      [5, 10, 6, 9],   // r = h/2, h=6, dV=9 -> dh/dt = 9/(9pi) = 1/pi
      [2, 6, 3, 2],    // r = h/3, h=3, dV=2 -> dh/dt = 2/(pi)
      [6, 12, 4, 12],  // r = h/2, h=4, dV=12 -> 3/pi
      [4, 12, 6, 16],  // r = h/3, h=6, dV=16 -> 4/pi
      [3, 6, 2, 5],    // r = h/2, h=2, dV=5 -> 5/pi
      [5, 15, 9, 18],  // r = h/3, h=9, dV=18 -> 2/pi
      [6, 6, 3, 27],   // r = h, h=3, dV=27 -> 3/pi
      [4, 4, 2, 12],   // r = h, h=2, dV=12 -> 3/pi
    ];
    for (const [R, H, h0, dV] of coneCases) {
      const k = R / H;
      const denomCoeff = k * k * h0 * h0;
      const ans = dV / (Math.PI * denomCoeff);
      const ratioStr = R === H ? 'h' : `\\frac{${R}}{${H}}h`;
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Challenge',
        prompt: `Water pours into an inverted conical tank (top radius $R = ${R}\\text{ m}$, height $H = ${H}\\text{ m}$) at $${dV}\\text{ m}^3/\\text{min}$. How fast is the water level $h$ rising (in m/min) when $h = ${h0}\\text{ m}$? ($V = \\frac{1}{3}\\pi r^2 h$.)`,
        answer: ans,
        display: `$\\frac{${fmtDec(dV / denomCoeff, 3)}}{\\pi} \\approx ${fmtDec(ans, 4)}$`,
        tolerance: 0.008,
        unitHint: 'Accepts expressions like 2/pi or decimals',
        hint: `Use similar triangles to eliminate $r = ${ratioStr}$ BEFORE differentiating $V = \\frac{1}{3}\\pi r^2 h$.`,
        explanation: `Since $r = ${ratioStr}$, $V = \\frac{1}{3}\\pi (${fmtDec(k * k, 4)})h^3 \\implies \\frac{dV}{dt} = \\pi (${fmtDec(k * k, 4)})h^2 \\frac{dh}{dt}$. At $h=${h0}$: $\\frac{dh}{dt} = \\frac{${dV}}{${fmtDec(denomCoeff, 3)}\\pi} \\approx ${fmtDec(ans, 4)}\\text{ m/min}$.`,
      });
    }

    // 7.2 Cylindrical tanks V = pi R^2 h (R constant!) — 6 problems
    const cylCases: [number, number][] = [
      [3, 18],
      [4, 32],
      [5, 50],
      [2, 12],
      [6, 72],
      [3, 27],
    ];
    for (const [R, dV] of cylCases) {
      const ans = dV / (Math.PI * R * R);
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Core',
        prompt: `Water is pumped into a vertical cylindrical tank of constant radius $R = ${R}\\text{ ft}$ at $${dV}\\text{ ft}^3/\\text{min}$. How fast is the water depth $h$ rising (in ft/min)?`,
        answer: ans,
        display: `$\\frac{${dV}}{${R * R}\\pi} \\approx ${fmtDec(ans, 4)}$`,
        tolerance: 0.008,
        unitHint: 'Accepts expressions like 2/pi or decimals',
        hint: 'Since $R$ is constant, $\\frac{dV}{dt} = \\pi R^2 \\frac{dh}{dt}$ (no Product Rule needed!).',
        explanation: `$${dV} = \\pi(${R})^2 \\frac{dh}{dt} \\implies \\frac{dh}{dt} = \\frac{${dV}}{${R * R}\\pi} \\approx ${fmtDec(ans, 4)}\\text{ ft/min}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Related Rates — Angles, Trig & Curves (16 problems)
  // =========================================================================
  {
    const topic = 'Related Rates: Angles & Curves';

    // 8.1 Camera tracking rising rocket: tan(theta) = h / d => sec^2(theta) dtheta/dt = (1/d) dh/dt — 8 problems
    const rocketCases: [number, number, number][] = [
      [300, 400, 100], // hyp=500, cos=3/5, sec^2=25/9 -> dtheta = (100/300)*(9/25) = 3/25 = 0.12
      [400, 300, 200], // hyp=500, cos=4/5 -> (200/400)*(16/25) = 8/25 = 0.32
      [100, 100, 50],  // cos^2 = 1/2 -> (50/100)*(1/2) = 0.25
      [200, 200, 80],  // (80/200)*(1/2) = 0.2
      [500, 1200, 130], // hyp=1300, cos=5/13 -> (130/500)*(25/169) = 1/26
      [120, 50, 169],  // hyp=130, cos=12/13 -> (169/120)*(144/169) = 1.2
      [60, 80, 50],    // hyp=100, cos=3/5 -> (50/60)*(9/25) = 0.3
      [80, 60, 100],   // hyp=100, cos=4/5 -> (100/80)*(16/25) = 0.8
    ];
    for (const [d, h, dh] of rocketCases) {
      const dTheta = (dh * d) / (d * d + h * h);
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Challenge',
        prompt: `A camera $${d}\\text{ ft}$ from a launchpad tracks a rocket rising vertically at $${dh}\\text{ ft/s}$. Find the rate of change of the camera's angle of elevation $\\frac{d\\theta}{dt}$ (in rad/s) when the rocket is $${h}\\text{ ft}$ high.`,
        answer: dTheta,
        display: `$${fmtDec(dTheta, 4)}\\text{ rad/s}$`,
        tolerance: 0.005,
        hint: `Differentiate $\\tan\\theta = \\frac{h}{${d}}$ to get $\\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{${d}}\\frac{dh}{dt}$, where $\\cos\\theta = \\frac{${d}}{\\sqrt{${d}^2+${h}^2}}$.`,
        explanation: `$\\frac{d\\theta}{dt} = \\cos^2\\theta \\cdot \\frac{1}{${d}}\\frac{dh}{dt} = \\frac{${d}^2}{${d * d + h * h}} \\cdot \\frac{${dh}}{${d}} = \\frac{${d * dh}}{${d * d + h * h}} \\approx ${fmtDec(dTheta, 4)}\\text{ rad/s}$.`,
      });
    }

    // 8.2 Particle moving along a curve y = f(x) or xy = k — 8 problems
    const curveCases: [number, number, number][] = [
      [1, 3, 2],  // y = x^2 + 1, x=3, dx/dt=2 => dy/dt = 12
      [2, -2, 3], // y = 2x^2, x=-2, dx/dt=3 => dy/dt = -24
      [3, 1, 4],  // y = 3x^2, x=1, dx/dt=4 => dy/dt = 24
      [1, 4, -5], // y = x^2, x=4, dx/dt=-5 => dy/dt = -40
    ];
    for (const [a, x0, dx] of curveCases) {
      const dy = 2 * a * x0 * dx;
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Core',
        prompt: `A particle moves along the parabola $y = ${a === 1 ? '' : a}x^2$ such that $\\frac{dx}{dt} = ${dx}$ units/s. Find $\\frac{dy}{dt}$ when $x = ${x0}$.`,
        answer: dy,
        display: `$${dy}$`,
        hint: `Differentiate $y = ${a === 1 ? '' : a}x^2$ w.r.t. $t$: $\\frac{dy}{dt} = ${2 * a}x\\frac{dx}{dt}$.`,
        explanation: `$\\frac{dy}{dt} = ${2 * a}(${x0})(${dx}) = ${dy}$.`,
      });
    }

    const xyCases: [number, number, number][] = [
      [12, 3, 2], // xy=12, x=3 => y=4, dx=2 => dy = -y/x * dx = -8/3
      [24, 4, 3], // y=6, dy = -6/4 * 3 = -9/2
      [18, 6, -4], // y=3, dy = -3/6 * (-4) = 2
      [20, 5, 5], // y=4, dy = -4/5 * 5 = -4
    ];
    for (const [k, x0, dx] of xyCases) {
      const y0 = k / x0;
      const dyNum = -y0 * dx;
      const dyDen = x0;
      b.num({
        topic,
        sourceRef: 'HH §4.6',
        difficulty: 'Standard',
        prompt: `Variables $x$ and $y$ satisfy $xy = ${k}$ with $\\frac{dx}{dt} = ${dx}$. Find $\\frac{dy}{dt}$ when $x = ${x0}$.`,
        answer: dyNum / dyDen,
        display: `$${fmtFrac(dyNum, dyDen)}$`,
        hint: 'Use Product Rule: $x\\frac{dy}{dt} + y\\frac{dx}{dt} = 0$, and find $y = ' + k + '/' + x0 + '$.',
        explanation: `When $x = ${x0}$, $y = ${y0}$. Then $${x0}\\frac{dy}{dt} + ${y0}(${dx}) = 0 \\implies \\frac{dy}{dt} = ${fmtFrac(dyNum, dyDen)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Contextual Interpretations & Marginality (16 problems)
  // =========================================================================
  {
    const topic = 'Interpretations & Marginality';

    const ctxMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string }[] = [
      {
        p: 'Let $T(t)$ be the temperature (in $^\\circ\\text{F}$) of a cup of coffee $t$ minutes after brewing. What are the units and meaning of $T\'(5) = -3.2$?',
        c: 'At $t = 5$ minutes, the coffee is cooling at $3.2\\ ^\\circ\\text{F/min}$',
        d: [
          'At $t = 5$ minutes, the coffee temperature is $-3.2\\ ^\\circ\\text{F}$',
          'Over the first $5$ minutes, the coffee cooled by $3.2\\ ^\\circ\\text{F}$ total',
          'The temperature drops by $3.2\\text{ min}/^\\circ\\text{F}$',
        ],
        h: 'Derivative units are always (output units) / (input units).',
        e: '$T\'(5)$ is the instantaneous rate of change of temperature with respect to time in $^\\circ\\text{F/min}$; negative means cooling.',
        ref: 'HH §2.4',
      },
      {
        p: 'Let $C(q)$ be the total cost (in dollars) of producing $q$ bicycles. If $C(100) = 15{,}000$ and $C\'(100) = 120$, approximately how much does it cost to produce $101$ bicycles?',
        c: '$\\$15{,}120$',
        d: ['$\\$15{,}000$', '$\\$12{,}000$', '$\\$15{,}220$'],
        h: 'Marginal cost $C\'(100)$ approximates the cost of producing one additional unit.',
        e: '$C(101) \\approx C(100) + C\'(100)(1) = 15{,}000 + 120 = \\$15{,}120$.',
        ref: 'HH §2.4, §4.5',
      },
      {
        p: 'If $f(v)$ gives a car\'s fuel efficiency in **miles per gallon** when traveling at speed $v$ in **mph**, what are the units of $f\'(60)$?',
        c: '$(\\text{miles/gallon})/\\text{mph}$',
        d: ['miles per hour', 'gallons per mile', 'miles per $\\text{hour}^2$'],
        h: 'Divide the output unit (mpg) by the input unit (mph).',
        e: 'Output unit is mpg and input unit is mph, so $f\'(v)$ has units $(\\text{mpg})/\\text{mph}$.',
        ref: 'HH §2.4',
      },
      {
        p: 'In economics (HH §4.5), if marginal revenue $MR(q) = R\'(q) = 45$ and marginal cost $MC(q) = C\'(q) = 32$ at $q = 500$ units, should the company increase or decrease production to boost profit?',
        c: 'Increase production, because each extra unit adds more revenue than cost ($MR > MC$)',
        d: [
          'Decrease production, because cost is positive',
          'Keep production fixed at $500$, since profit is already maximized',
          'Shut down production',
        ],
        h: 'Profit derivative is $\\pi\'(q) = R\'(q) - C\'(q) = MR - MC$.',
        e: '$\\pi\'(500) = 45 - 32 = +13 > 0$, so producing another unit increases profit by about $\\$13$.',
        ref: 'HH §4.5',
      },
      {
        p: 'Let $P(t)$ be a town\'s population in year $t$. If $P\'(t) > 0$ and $P\'\'(t) < 0$, how is the population changing?',
        c: 'The population is growing, but at a slower and slower rate',
        d: [
          'The population is shrinking faster and faster',
          'The population is growing faster and faster',
          'The population is shrinking, but slowing down',
        ],
        h: '$P\' > 0$ tells direction of $P$; $P\'\' < 0$ tells whether the growth rate $P\'$ is rising or falling.',
        e: '$P\' > 0$ means increasing, while $P\'\' < 0$ means the rate of increase is decreasing (concave down).',
        ref: 'HH §2.5',
      },
      {
        p: 'If $V(t)$ is the volume of water in a reservoir (in liters) at time $t$ (in hours), what are the units of $V\'\'(t)$?',
        c: '$\\text{liters}/\\text{hour}^2$',
        d: ['$\\text{liters/hour}$', '$\\text{liters}\\cdot\\text{hour}^2$', '$\\text{hours}^2/\\text{liter}$'],
        h: 'Each derivative divides by one more factor of the input unit (hours).',
        e: '$V\'(t)$ is in $\\text{L/hr}$, so $V\'\'(t)$ is in $(\\text{L/hr})/\\text{hr} = \\text{L/hr}^2$.',
        ref: 'HH §2.5',
      },
      {
        p: 'Suppose $W = f(t)$ is a baby\'s weight (lbs) at age $t$ (months), and $f\'(6) = 1.4$. What does $f\'(6) = 1.4$ mean?',
        c: 'At age $6$ months, the baby is gaining weight at about $1.4\\text{ lbs/month}$',
        d: [
          'At age $6$ months, the baby weighs $1.4\\text{ lbs}$',
          'At age $1.4$ months, the baby weighs $6\\text{ lbs}$',
          'The baby gained $1.4\\text{ lbs}$ over all $6$ months combined',
        ],
        h: '$f\'(a)$ is an instantaneous rate of change at input $a$.',
        e: 'At $t = 6$ months, weight is increasing at an instantaneous rate of $1.4\\text{ lbs/month}$.',
        ref: 'HH §2.4',
      },
      {
        p: 'In a related-rates problem, when are you allowed to substitute a given "snapshot" numerical value (like $r = 10$ or $x = 6$)?',
        c: 'ONLY AFTER differentiating the relating equation with respect to $t$',
        d: [
          'Before differentiating, to simplify the algebra',
          'Whenever the variable is decreasing',
          'Never — leave all answers purely symbolic',
        ],
        h: 'Plugging in a changing quantity too early turns it into a constant whose derivative becomes $0$!',
        e: 'Constants that never change (like ladder length $L$ or cylinder radius $R$) can be substituted early, but changing variables MUST only be substituted AFTER differentiating.',
        ref: 'HH §4.6',
      },
    ];
    for (const q of ctxMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: 'Core',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
      });
    }

    // 8 numeric marginality / linear-rate problems (HH §4.5)
    const margCases: [number, number, number, number][] = [
      [1000, 20, 0.05, 100], // C(q) = 1000 + 20q + 0.05 q^2 => C'(100) = 30
      [500, 15, 0.1, 50],    // C'(50) = 25
      [2000, 40, 0.02, 200], // C'(200) = 48
      [800, 12, 0.04, 150],  // C'(150) = 24
    ];
    for (const [F, b0, c2, q0] of margCases) {
      const mc = b0 + 2 * c2 * q0;
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Core',
        prompt: `A factory's cost function is $C(q) = ${F} + ${b0}q + ${c2}q^2$ dollars. Compute the **marginal cost** $MC(${q0}) = C'(${q0})$ (in dollars per unit).`,
        answer: mc,
        display: `$\\$${fmtDec(mc, 2)}$/unit`,
        hint: `Differentiate $C(q)$ to get $C'(q) = ${b0} + ${2 * c2}q$, then plug in $q = ${q0}$.`,
        explanation: `$C'(q) = ${b0} + ${fmtDec(2 * c2, 3)}q \\implies C'(${q0}) = ${b0} + ${fmtDec(2 * c2 * q0, 2)} = ${fmtDec(mc, 2)}\\text{ dollars/unit}$.`,
      });
    }

    // Marginal profit break-even q where MR = MC: R(q) = p q, C(q) = F + b q + c q^2 => p = b + 2cq => q = (p-b)/(2c)
    const mpCases: [number, number, number, number][] = [
      [50, 1000, 20, 0.1],  // q = 30/0.2 = 150
      [80, 500, 30, 0.25],  // q = 50/0.5 = 100
      [60, 1200, 12, 0.2],  // q = 48/0.4 = 120
      [100, 2000, 40, 0.15], // q = 60/0.3 = 200
    ];
    for (const [p, F, b0, c2] of mpCases) {
      const qStar = (p - b0) / (2 * c2);
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Standard',
        prompt: `A company sells widgets at $${p}$ dollars each ($R(q) = ${p}q$) with cost $C(q) = ${F} + ${b0}q + ${c2}q^2$. Find the production level $q$ where marginal revenue equals marginal cost ($MR = MC$).`,
        answer: qStar,
        display: `$q = ${fmtDec(qStar, 2)}$ units`,
        hint: `Set $R'(q) = ${p}$ equal to $C'(q) = ${b0} + ${fmtDec(2 * c2, 3)}q$.`,
        explanation: `$${p} = ${b0} + ${fmtDec(2 * c2, 3)}q \\implies ${fmtDec(2 * c2, 3)}q = ${p - b0} \\implies q = ${fmtDec(qStar, 2)}$.`,
      });
    }
  }

  return b.build();
}
