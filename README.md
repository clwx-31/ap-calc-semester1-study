# AP Calculus AB — Semester 1 Interactive Study Website

An interactive, self-checking study guide covering the entire **AP Calculus AB — Semester 1** curriculum and all 29 problems from the Semester 1 Review Packet.

## Features

- **6 Core Curriculum Modules** with crisp KaTeX mathematical typography, Light/Dark mode, and AP exam tips:
  1. Limits, Continuity & Rates of Change
  2. Differentiation Rules & Techniques
  3. Motion & Related Rates
  4. Curve Sketching, Extrema & Mean Value Theorem
  5. Applied Optimization
  6. Integration & Riemann Sums
- **8 Custom Interactive 60fps SVG Visualizers:**
  - Secant-to-Tangent Explorer (with draggable point $Q$ and Lunar Projectile preset)
  - Piecewise Limit & Continuity Sandbox (3-part continuity live checker)
  - Live Function & Derivative Plotter (including corner/non-differentiability example)
  - Particle Motion Simulator ($s(t), v(t), a(t)$ with play/pause and Speeding Up / Slowing Down indicator)
  - Related Rates Visualizers (Walking Shadow, Two Moving Ships, Melting Sphere)
  - $f, f', f''$ Triple-Linked Sign-Chart Visualizer
  - Mean Value Theorem Geometric Explorer (automatic parallel tangent solver)
  - Open-Top Box (isometric 3D) & Printed Poster Optimizer
  - Interactive Riemann Sum Explorer (Left, Right, Midpoint, Trapezoid, $n = 2 \dots 100$)
- **Review Packet Companion:** All 29 problems from `AP Calculus Semester 1 Review Packet.pdf` with progressive hints, step-by-step reveals, completion checkboxes, and direct PDF download.
- **Searchable Formula Sheet** (full page + quick-access modal anywhere in the app).
- **Cumulative Final Exam Mode** with optional countdown timer, numeric/fraction/symbolic input parser, module diagnostic breakdown, and `localStorage` mastery persistence.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This repository is configured with:
- `base: '/ap-calc-semester1-study/'` in `vite.config.ts`
- Automated deployment via `.github/workflows/deploy.yml` on every push to `main`

Once GitHub Pages is set to **Source: GitHub Actions** under **Settings → Pages**, every push to `main` automatically publishes the site to:

`https://<your-github-username>.github.io/ap-calc-semester1-study/`
