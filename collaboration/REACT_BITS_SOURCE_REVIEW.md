# React Bits integration review

## Selected resource

- **Component:** React Bits `Particles` background.
- **Official demo/docs:** https://www.reactbits.dev/backgrounds/particles
- **Source:** https://github.com/DavidHDev/react-bits/tree/c11eb578ae1c50f0cc04116554a4f23d58ccb24f/src/ts-default/Backgrounds/Particles
- **Upstream commit:** `c11eb578ae1c50f0cc04116554a4f23d58ccb24f`
- **License:** MIT + Commons Clause v1.0. Full terms are recorded in `components/effects/REACT_BITS_ATTRIBUTION.md`.
- **Local source:** `components/effects/Particles.tsx` and `components/effects/Particles.css`.
- **Why selected:** Adds a real-time 3D particle field and constellation links behind the existing SVG instrument without replacing the four accessible, real navigation nodes.
- **Runtime requirements:** WebGL 2, browser APIs, no added npm runtime dependencies. Existing SVG network remains visible if WebGL2 initialization fails.
- **Cortex configuration:** 92 particles, 7 spread, 0.035 speed, violet/lavender/white palette, DPR 1, subtle glow/twinkle and connections, no pointer interaction or click bursts. The component is paused when `prefers-reduced-motion: reduce` is active.

## Alternatives rejected

- **React Bits Split Text:** useful for title animation but unrelated to the network visualization; its install path adds GSAP for a narrow effect.
- **React Bits Center Flow:** the documented variant is in React Bits Pro; paid source was not used.
- **React Three Fiber/Drei:** not needed for this effect; React Bits Particles already uses WebGL2 directly. Adding a second 3D abstraction would increase bundle/runtime complexity.
- **Motion:** not added because the existing CSS/SVG motion and selected particle renderer cover this focused task without another animation dependency.

## Verification status

- Source and license inspected; source integrated and attribution recorded.
- No runtime package dependencies or lockfile edits.
- PR #19 is open and unmerged.
- CI workflow runs were not returned for the PR head at the time of review. Typecheck, lint, build, preview, and physical-device performance remain unverified. Do not merge until these are checked.