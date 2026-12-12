# Cortex Studio — Technology Decisions

**Status:** Working decision record. Re-check package.json and official documentation before implementation; versions and compatibility can change.

## Verified project baseline
As read from the main-branch package.json during this update:
- Next.js 16.5.1 (App Router)
- React and React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- @xyflow/react 13.1.0
- lucide-react 1.89.0
- sonner 2.0.8

Available project scripts:
- `npm run typecheck`
- `npm run lint`
- `npm run build`

No direct Motion, GSAP, Three.js, @react-three/fiber, @react-three/drei, or Lenis dependency was present in package.json at the time of this audit. Spline is currently loaded as a custom element through an external unpkg script in the home hero; that is not a pinned package dependency.

## Decisions

| Technology | Status | Intended responsibility | Conditions |
|---|---|---|---|
| Motion for React (`motion`) | Evaluate first / preferred for UI motion | Component transitions, gestures, layout and simple scroll-linked effects | Verify current React 19 / Next.js 16 support, bundle impact, reduced-motion behavior, and whether CSS is sufficient first. |
| Three.js + React Three Fiber + Drei | Evaluate for a dedicated 3D prototype | Neural/stellar scenes and interactive spatial visualization | Keep isolated behind a client-only lazy-loaded boundary; test mobile fallback, bundle size, GPU cost, and package version compatibility. |
| GSAP | Conditional | Complex, sequenced timelines where Motion/CSS are insufficient | Do not add for ordinary hover, fade, or simple component transitions. Avoid duplicate ownership of the same animated properties. |
| Spline | Retain current scene temporarily; harden integration | Authored 3D hero scene | Pin the viewer version or use a reviewed dependency integration; add loading/error handling, reduced-motion/mobile fallback, and verify licensing/hosting constraints. |
| React Bits | Component reference / selective reuse | Backgrounds, text treatments, small interactions | Review each component's source, license, accessibility, dependencies, and performance before copying. |
| Aceternity UI | Component reference / selective reuse | Occasional visual effects or compositional patterns | Avoid adopting its whole visual language; verify current peer dependencies and license for each component. |
| Lenis | Defer / generally avoid in the app shell | Specialized editorial scroll experience only | Do not introduce inertia or scroll hijacking into productivity workflows. |
| Existing CSS / Web Animations API | Prefer when sufficient | Simple transitions and small effects | Lowest dependency cost; retain reduced-motion support and maintainable ownership. |
| @xyflow/react | Keep | Cerebro graph canvas | Use existing graph capabilities before introducing another graph engine. |
| lucide-react / sonner | Keep | Icons and notifications | Use existing project components consistently. |

## Dependency selection checklist
Before adding any dependency:
1. Confirm the feature cannot be implemented cleanly with existing CSS, React, or installed packages.
2. Check official docs, release activity, maintenance, security advisories, license, peer dependencies, and React/Next compatibility.
3. Estimate initial and route-level bundle impact.
4. Confirm client-only code is isolated and lazy-loaded when appropriate.
5. Define a static/mobile/reduced-motion fallback.
6. Prototype the smallest representative interaction and measure it on a real mobile device.
7. Record the decision and exact installed version in this document and package lockfile.

## Runtime and performance rules
- Keep the initial route payload small; defer 3D until after critical content is available.
- Avoid loading more than one animation engine for the same interaction.
- Prefer transform and opacity over layout-triggering animation.
- Avoid unnecessary per-frame React state updates in 3D scenes; use render-loop values/refs appropriately.
- Cap device pixel ratio and particle count on mobile/constrained devices.
- Handle WebGL unsupported, context loss, network failure, and reduced-motion cases.
- Avoid unversioned CDN scripts. External resources must be pinned and reviewed.
- Do not report performance as optimized without measurement.

## Current priority
1. Correct agent documentation and keep it synchronized with the actual repository.
2. Harden the existing Spline hero integration without changing its art direction until its loading/fallback behavior is verified.
3. Prototype Motion for a small, real interface transition and measure its cost before adoption.
4. Prototype one small neural/stellar scene using R3F only if the first three steps demonstrate a clear product benefit.
5. Consider GSAP only for a specific sequence that the selected UI motion approach cannot handle cleanly.
