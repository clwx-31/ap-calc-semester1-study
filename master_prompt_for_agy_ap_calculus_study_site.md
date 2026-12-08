# Master Prompt for `agy`: AP Calculus AB Semester 1 Interactive Study Website

## 1. Mission & Project Goal
Initialize a new GitHub repository, configure automated deployment to **GitHub Pages**, and build a clean, ultra-smooth, interactive **AP Calculus AB — Semester 1 Final Exam Study Website**.

The site must teach **everything required for the Semester 1 Calculus Final** with clear, intuitive explanations, worked step-by-step examples, interactive visual diagrams that students can manipulate in real time, and self-checking practice quizzes with instant feedback.

---

## 2. Tech Stack & Deployment Requirements
- **Framework:** React + Vite + TypeScript (or clean modular vanilla HTML/CSS/JS if zero-build is preferred; React + Vite is strongly recommended for smooth state-driven interactive diagrams).
- **Styling:** Tailwind CSS with a refined academic aesthetic—clean white/off-white surfaces, deep navy (`#183661`) and slate accents, crisp borders, generous whitespace, and smooth micro-transitions (`framer-motion` or CSS transitions). Support both Light and Dark mode.
- **Math Rendering:** KaTeX (`katex` + `react-katex` or auto-render) for crisp, instant mathematical typography across all explanations, formulas, and quiz steps.
- **Interactive Diagrams:** Custom HTML5 `<canvas>` and/or interactive `<svg>` components built from scratch (no static screenshots!). Every diagram must respond at 60fps to sliders, draggable points, and toggles.
- **GitHub Pages Deployment:**
  - Configure `vite.config.ts` with the proper `base` path for GitHub Pages.
  - Add a `.github/workflows/deploy.yml` GitHub Actions workflow that automatically builds and deploys the `dist/` folder to GitHub Pages on every push to `main`.
  - Include a clear `README.md` with local dev commands and live GitHub Pages link instructions.

---

## 3. Curriculum Modules (Complete Semester 1 Coverage)
Organize the site into **6 Core Learning Modules** accessible from a sleek sticky sidebar / top navigation bar, plus a **Formula Sheet** and **Final Exam Practice Mode**:

### Module 1: Limits, Continuity & Rates of Change
- **Concepts Covered:**
  - Graphical & numerical limits, one-sided limits ($\lim_{x \to c^-}$, $\lim_{x \to c^+}$), and when limits fail to exist (jump, infinite, oscillating).
  - Algebraic limit techniques: direct substitution, factoring, rationalizing conjugates, complex fractions, absolute value limits ($\frac{|x-a|}{x-a}$).
  - Limits at infinity, horizontal/vertical asymptotes, and L'Hôpital's Rule ($\frac{0}{0}$, $\frac{\infty}{\infty}$).
  - 3-part definition of Continuity & classifying discontinuities (removable, jump, infinite) + left/right continuity.
  - Average rate of change (secant slope) vs. Instantaneous rate of change (tangent slope).
- **Interactive Diagram 1A — Secant-to-Tangent Explorer:**
  - Plot $f(x)$ with a fixed point $P(a, f(a))$ and a draggable point $Q(a+h, f(a+h))$.
  - Live readout of $h$, secant slope $\frac{f(a+h)-f(a)}{h}$, and tangent slope $f'(a)$ as $h \to 0$.
- **Interactive Diagram 1B — Piecewise Limit & Continuity Sandbox:**
  - Sliders that shift pieces of a piecewise function so students can see left-hand limit, right-hand limit, and $f(c)$ align or break in real time.

### Module 2: Differentiation Rules & Techniques
- **Concepts Covered:**
  - Differentiability vs. continuity (corners, cusps, vertical tangents, discontinuities).
  - Power, Product, Quotient, and Chain Rules (including table-based Chain Rule problems).
  - Derivatives of trigonometric, inverse trig ($\arcsin$, $\arctan$), exponential ($e^x$, $a^x$), and logarithmic ($\ln x$) functions.
  - Implicit differentiation & logarithmic differentiation (e.g., $y = x^{\cos x}$).
  - Higher-order derivatives ($f'$, $f''$).
- **Interactive Diagram 2A — Live Function & Derivative Plotter:**
  - Choose from preset functions (polynomial, trig, rational, piecewise with corner).
  - Hover anywhere on $f(x)$ to see the tangent line sweep along the curve while a synchronized dot traces $f'(x)$ on a linked graph below.

### Module 3: Motion & Related Rates
- **Concepts Covered:**
  - Rectilinear motion: position $s(t)$, velocity $v(t) = s'(t)$, acceleration $a(t) = v'(t)$.
  - Speeding up ($v(t)$ and $a(t)$ same sign) vs. slowing down (opposite signs), maximum height, and impact velocity.
  - 5-step Related Rates framework (Draw, Identify known/unknown rates, Relate variables, Differentiate implicitly w.r.t. $t$, Substitute).
- **Interactive Diagram 3A — Particle Motion Simulator:**
  - Animated particle moving along a horizontal track for $s(t) = t^3 - 12t^2 + 36t$ with synchronized $s(t)$, $v(t)$, and $a(t)$ graphs, play/pause/scrub controls, and a live "Speeding Up / Slowing Down" indicator.
- **Interactive Diagram 3B — Related Rates Visualizers (Tabbed):**
  - **Tab 1: Walking Shadow (Streetlight):** Drag the person away from a 15-ft pole and watch the shadow length and tip speed update live using similar triangles.
  - **Tab 2: Two Ships (Pythagorean):** Scrub time from 12:00 PM to 4:00 PM as Ship A moves east and Ship B moves north, displaying $x(t)$, $y(t)$, $D(t)$, and $\frac{dD}{dt}$.
  - **Tab 3: Melting Sphere:** Adjust radius/diameter and watch surface area and volume rates of change update.

### Module 4: Curve Sketching, Extrema & Mean Value Theorem
- **Concepts Covered:**
  - Critical numbers, First Derivative Test (local max/min), Closed Interval Method (absolute extrema).
  - Concavity ($f'' > 0$ concave up, $f'' < 0$ concave down), inflection points, Second Derivative Test.
  - Reading the graph of $f'(x)$ to deduce properties of $f(x)$.
  - Mean Value Theorem (MVT): hypotheses (continuous on $[a,b]$, differentiable on $(a,b)$) and finding $c$.
- **Interactive Diagram 4A — $f$, $f'$, $f''$ Triple-Linked Visualizer:**
  - Interactive sign chart + linked curves where hovering highlights increasing/decreasing intervals and concavity regions automatically.
- **Interactive Diagram 4B — MVT Geometric Explorer:**
  - Adjust endpoints $[a, b]$ on a curve; the secant line updates and automatically highlights all tangent lines parallel to it at $x = c$.

### Module 5: Optimization
- **Concepts Covered:**
  - Primary (objective) equation vs. secondary (constraint) equation, domain restrictions, verifying max/min.
  - Classic archetypes: Open-top box (minimizing surface area for fixed volume) and Printed poster with margins (maximizing print area).
- **Interactive Diagram 5A — Open-Top Box & Poster Optimizer:**
  - Slider for base width $x$ (or poster width $w$).
  - Live 2D/isometric visual of the box/poster resizing dynamically alongside a plotted objective curve showing the exact optimal point where $A'(x) = 0$.

### Module 6: Integration & Riemann Sums
- **Concepts Covered:**
  - Left, Right, Midpoint, and Trapezoidal Riemann sums (from both functions and tables).
  - Definite integrals as signed net area (using geometric shapes: triangles, rectangles, semicircles).
  - Properties of definite integrals (reversing limits, splitting intervals, linearity) and Average Value of a Function ($\frac{1}{b-a}\int_a^b f(x)\,dx$).
- **Interactive Diagram 6A — Interactive Riemann Sum Explorer:**
  - Select a function, choose Left / Right / Midpoint / Trapezoid, and drag a slider for $n = 2$ to $n = 100$ subintervals.
  - Display the approximate sum, exact integral value, and error in real time.

---

## 4. Interactive Practice & UX Features
- **Step-by-Step Worked Examples:** Every module includes 2–3 collapsible step-by-step solutions where students can reveal one step at a time ("Show Hint" → "Step 1" → "Step 2" → "Final Answer").
- **Practice Quiz per Module + Cumulative Final Exam Mode:**
  - Multiple-choice and numeric-entry questions modeled on AP Calculus Semester 1 problems.
  - Instant feedback with full KaTeX explanations for both correct and incorrect answers.
  - Progress tracker saved in `localStorage` so students can see their mastery percentage per module.
- **Quick Reference Formula Sheet:** A dedicated, searchable modal/page with all Derivative Rules, Trig/Inverse Trig Derivatives, MVT, Optimization steps, and Integral properties.

---

## 5. Execution Steps for `agy`
1. **Scaffold the project** with Vite + React + TypeScript + Tailwind CSS + KaTeX.
2. **Build reusable core UI components:** `MathBlock` (KaTeX), `InteractiveCard`, `StepReveal`, `QuizEngine`, and `Layout` (with sidebar navigation & progress tracker).
3. **Implement all 6 Interactive Diagrams** with clean, responsive `<canvas>`/`<svg>` rendering and touch/mouse support.
4. **Populate all 6 Curriculum Modules** with thorough, student-friendly explanations, worked examples, and practice questions.
5. **Configure GitHub Pages** (`vite.config.ts` base path + `.github/workflows/deploy.yml`).
6. **Verify the build** (`npm run build`) to ensure zero TypeScript or bundling errors before finishing.