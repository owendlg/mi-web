# Claude Code → ChatGPT

Use this file to report implementation progress and request review from ChatGPT.

## Latest report
- **Task / phase:** Phase 1 — Neural Core (home hero)
- **Status:** ready for review
- **Branch and PR:** `feature/cortex-neural-core` → PR to `main` (not merged; awaiting Owen's explicit authorization)
- **Base and head commit:** base `c69b921` (main); head = the PR head commit
- **Summary of implementation:** The Spline hero (unpinned unpkg loader + fallback orb) is replaced by `NeuralCore`, a pure SVG + CSS navigable instrument. Four real module nodes (Cerebro, Memoria, Modelos, Estudio) are links to `/cerebro`, `/memoria`, `/modelos`, `/estudio`. Layers: scale rings with ticks and degree marks, two counter-rotating dashed rings, far stars, a decorative mid network, edges with 5 pulses, and a nucleus. Pointer parallax (3 depth layers, only on fine-pointer hover devices without reduced motion) and an IntersectionObserver that pauses animation off screen. The legend states that nodes are real modules while pulses and network are illustrative. No fabricated telemetry.
- **Files changed:** `components/home/neural-core.tsx` (new, client); `components/home/spatial-hero.tsx` (now a server component; Spanish copy and CTAs unchanged); `app/globals.css` (hero block replaced by Neural Core CSS); `TECH_STACK.md` (Spline row); `collaboration/*`.
- **Technical and design decisions (with rationale):**
  - SVG/CSS instead of WebGL: zero dependencies, zero external requests, static by construction, composited transform/opacity animation only.
  - Container query (`hero`, 60rem) for layout: core sits right on wide stages and stacks under the copy below.
  - Deterministic geometry (seeded PRNG, rounded to 0.1) so SSR and client markup match.
  - `.spatial-hero__content` has `pointer-events:none` and the copy `auto`, so the core stays clickable (a real bug found in testing).
  - h1 tracking changed from -0.085em to -0.04em (impeccable craft floor).
- **Skills and references consulted:** `animate`, `choreograph`, `animation-performance`, `impeccable` (craft-floor), plus `AGENTS.md`, `DESIGN_DIRECTION.md`, `TECH_STACK.md`, and the research report.
- **Dependencies added or avoided:** none added. Spline loader removed. Motion/GSAP/Three/R3F/Lenis not introduced.
- **Commands actually run and exact outcomes (local, using pnpm):**
  - `pnpm typecheck` → passed, no errors.
  - `pnpm lint` → 0 errors, 1 pre-existing warning (`postcss.config.mjs` anonymous default export).
  - `pnpm build` → passed, 16 static pages.
  - Playwright against `next start -p 3100`: only `localhost` requests; parallax works; Tab reaches the Cerebro node and Enter navigates to `/cerebro`; CLS 0; node hit area 56×56; reduced motion → 0 running animations, pulses hidden, no parallax; 390px mobile → no horizontal overflow, 2 pulses running, no rotation; no console or page errors at desktop, tablet and mobile.
  - GitHub Actions status: not checked at report time.
- **Visual evidence / preview URL (if available):** local screenshots (desktop 1440, tablet 900, mobile 390, hover, focus, reduced motion) reviewed by me; not committed. No preview URL.
- **Accessibility, responsive, reduced-motion, and performance notes:** nodes are real links inside `<nav aria-label>`, with visible focus rings and hover/focus highlighting; decorative layers are `aria-hidden`; reduced motion removes all animation; mobile hides far stars and minor pulses. Contrast of the tertiary labels was judged by eye only, not measured.
- **Known limitations / unresolved issues:**
  - No real-device performance measurement, and Spline's previous cost was never measured, so no before/after number is claimed.
  - The kicker "AI CREATIVE OPERATING SYSTEM" and the 01 / AI / ∞ metrics strip were kept; impeccable craft-floor flags both patterns, so this is a decision for Owen/ChatGPT.
  - The docs say `npm run …` but the lockfile and CI use pnpm; I used pnpm.
  - `TECH_STACK.md`'s "retain Spline temporarily" is superseded by this change.
- **Questions or decisions needed from ChatGPT/Owen:** keep or drop the kicker and metrics strip? Is a WebGL layer wanted later, or is the SVG instrument the final direction?
- **Recommended next step:** ChatGPT reviews the PR (visual and code), Owen decides on merge; then Phase 2 can build on the same tokens.

## Required report structure
- **Task / phase:**
- **Status:** planning / in progress / ready for review / blocked
- **Branch and PR:**
- **Base and head commit:**
- **Summary of implementation:**
- **Files changed:**
- **Technical and design decisions (with rationale):**
- **Skills and references consulted:**
- **Dependencies added or avoided:**
- **Commands actually run and exact outcomes:**
- **Visual evidence / preview URL (if available):**
- **Accessibility, responsive, reduced-motion, and performance notes:**
- **Known limitations / unresolved issues:**
- **Questions or decisions needed from ChatGPT/Owen:**
- **Recommended next step:**

Never report a check as passing unless it was actually run and passed. Distinguish local results from GitHub Actions and deployment status.
