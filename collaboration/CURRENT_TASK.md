# Current Task

**Status:** Implementation integrated; awaiting CI and visual verification  
**Owner:** ChatGPT (implementation/review); Owen (merge decision)  
**Branch:** `feature/chatgpt-neural-core-motion-reactbits`  
**Base:** `main`  
**PR:** Do not open until a real code integration and checks are complete  
**Priority:** High

## Objective

Improve the merged Neural Core hero with actual reuse of a suitable established library/component. The existing hero is a hand-built SVG/CSS network in `components/home/neural-core.tsx`; replace or augment parts only where a reusable resource provides a meaningful improvement.

## Repository inspection

- Next.js App Router, React 19.3.1, TypeScript, pnpm.
- Existing dependencies include React Flow and Lucide; no Motion, GSAP, or React Three Fiber dependency is currently declared.
- Lockfile exists: `pnpm-lock.yaml`. Any dependency addition must update it using pnpm.
- Current hero already has four working module links, deterministic SVG geometry, parallax, intersection-based pause, and reduced-motion handling. Preserve these behaviors.

## Resource evaluation

- **React Bits (free library):** source-first components, four variants, official MIT + Commons Clause license. Components are copied/adapted into the app, not imported as a package.
- **React Bits Split Text:** the official installation guide says this component uses GSAP. It is a text entrance effect, not a network visualization; adding GSAP solely for a hero title is disproportionate unless part of a broader justified animation plan.
- **React Bits Center Flow:** visually relevant to Neural Core, but the documented component is under React Bits Pro. Do not use paid/proprietary source.
- **Motion for React:** potential option for declarative UI animation; add only if the selected implementation uses it materially and update pnpm lockfile.
- **React Three Fiber/Drei:** do not add unless a real 3D interaction is selected and tested; current hero is 2D SVG and does not justify a WebGL runtime by default.

## Implementation rules

- Read `AGENTS.md`, `CLAUDE.md`, and `LIBRARY_FIRST_POLICY.md`.
- Use a real free/compatible library resource in code if a suitable one is found.
- Do not present research or a documentation-only commit as implementation.
- No paid React Bits Pro source.
- No package.json-only dependency changes; update `pnpm-lock.yaml` with pnpm.
- Preserve violet Neural Space identity, the four real links, mobile layout, keyboard/focus, reduced motion, and honest illustrative labeling.
- Do not merge.

## Acceptance criteria

- [x] React Bits Particles source integrated in app code at `components/effects/Particles.tsx` with its CSS.
- [x] Upstream component, source commit, license, and adapted file paths documented in `components/effects/REACT_BITS_ATTRIBUTION.md`.
- [x] No runtime package dependencies added; React Bits component is copied source with WebGL2 browser API.
- [ ] Rejected alternatives and concrete reasons recorded.
- [ ] Typecheck, lint, build, accessibility/reduced-motion, responsive behavior reported with actual outcomes.
- [ ] Preview checked if available.
- [ ] PR opened and left unmerged.

## Handoff

React Bits `Particles` is now layered behind the existing SVG Neural Core. It is configured for 92 particles, low speed, violet/lavender palette, subtle connections, no pointer interaction/click bursts, DPR 1, and `paused` when the user prefers reduced motion. Existing SVG network and four real links remain the primary interface and visual fallback if WebGL2 is unavailable. The source itself uses WebGL2; test on real mobile hardware and verify CI before merging.
