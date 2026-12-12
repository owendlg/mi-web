# ChatGPT → Claude Code

## Current handoff

- **Task / phase:** Cortex Studio — Phase 1: Neural Core
- **Priority:** High
- **Task owner:** Claude Code implements; ChatGPT reviews architecture, code, checks, and preview.
- **Branch / base:** Create `feature/cortex-neural-core` from the latest `main`.
- **Objective:** Transform the current homepage hero into a distinctive premium neural/space experience with a clearly perceptible visual difference.
- **Inspect first:** Read `AGENTS.md`, `DESIGN_DIRECTION.md`, `TECH_STACK.md`, this collaboration folder, current task state, open PRs, Git status, homepage hero source/styles, package manifest and lockfile. Verify current skills and read their instructions before using them.
- **Scope and likely files:** Homepage hero component and its directly related styles; add a small dedicated component only if justified. Avoid unrelated routes and broad refactors.
- **Implementation requirements:**
  1. Create a refined neural core / spatial instrument visual with depth, layered structure, purposeful connections/nodes and restrained violet/lavender illumination. Avoid a generic orb or random particle sphere.
  2. Make the transformation obvious at first glance while preserving content hierarchy and navigation.
  3. Prefer CSS/SVG or existing project capabilities when sufficient. Evaluate Three.js/R3F only if the result materially benefits and the bundle/performance cost is justified.
  4. Provide mobile and reduced-motion fallbacks; limit effects on constrained devices; prevent layout shift.
  5. Use purposeful motion only. Do not fabricate live AI activity, telemetry, or capabilities.
  6. Research high-quality references and relevant existing skills/components; report what was actually consulted and what influenced the implementation.
  7. Do not add dependencies or floating CDN scripts without documented justification.
- **Skills / libraries to evaluate:** Check the actual available skills (e.g. impeccable, emil-design-eng, animate, animation-performance, choreograph, improve-animations, fix-layout-shift); inspect React Bits and other reusable sources selectively. Do not assume any named skill exists.
- **Acceptance criteria:** Follow the checklist in `collaboration/CURRENT_TASK.md`. In particular, the hero must be visibly transformed; desktop/mobile, accessibility, reduced motion, and performance must be checked.
- **Required checks:** `npm run typecheck`, `npm run lint`, `npm run build`; report exact command outcomes. Provide screenshots or a preview URL if available.
- **Do not:** Merge; overwrite other work; change unrelated routes; claim checks or visual validation not actually performed; invent integrations or telemetry.
- **Return report:** Update `collaboration/CLAUDE_TO_CHATGPT.md` with branch/PR/commits, changed files, decisions, skills/references, dependencies, exact check results, preview/evidence, limitations, and requested next action. Append an entry to `collaboration/CHANGELOG.md`. Commit and push the report so ChatGPT can review it.

## Additional audit notes for the next Claude Code session

ChatGPT inspected the current `main` hero implementation and confirmed these concrete starting points:

- Homepage entry: `app/page.tsx`, which renders `<SpatialHero />`.
- Main component: `components/home/spatial-hero.tsx`.
- Styling currently lives in the `/* Spatial landing hero */` and `/* Immersive Spline hero */` sections of `app/globals.css` (there is no separate `spatial-hero.module.css` at the inspected path).
- Current scene loads a Spline scene from an external `prod.spline.design` URL and injects the viewer from an unpinned `https://unpkg.com/@splinetool/viewer/build/spline-viewer.js` URL.
- The fallback is a simple blue/teal orb with two elliptical rings and three glowing dots. The current atmosphere also leans cyan/teal and includes a warm/orange glow, which conflicts with the approved violet-led Neural Space identity.
- The current caption says `INTERACTIVE 3D ENVIRONMENT` and shows a green status dot. Verify that this wording does not imply live system activity or interaction that the scene does not actually provide. Keep status colors for genuine states only.
- The current metrics (`01`, `AI`, `∞`) are editorial labels, not measured telemetry; do not turn them into fake live metrics.

### Required approach in the next session

1. Start by checking the latest `main`, all open PRs, and whether `feature/cortex-neural-core` already exists. Do not overwrite or recreate an existing branch blindly.
2. Inspect the exact current hero component and relevant CSS before deciding the implementation. Keep the scope focused on the hero.
3. Present a concrete visual direction through the implementation itself: a designed neural instrument / connected topology with deliberate focal hierarchy, depth, and a controlled violet/lavender light language. It must look materially different from the current orb.
4. Evaluate whether the existing Spline scene is worth retaining. If it is retained, pin/version the viewer responsibly or document why that cannot be done; ensure a real fallback. If replaced, remove the unused loader and related styles cleanly. Do not add a new 3D stack by default.
5. Preserve the current Spanish product copy, primary actions, and accessible content hierarchy unless a change is necessary for the visual composition.
6. Check the result at desktop and mobile widths, keyboard/focus behavior, reduced motion, loading/failure fallback, and performance. Do not claim visual checks without actually viewing the result.
7. Work on the feature branch only. Open a PR when the implementation and checks are ready. Leave it unmerged for Owen and ChatGPT review.

**Session instruction:** Continue from the actual repository state; do not ask Owen to repeat this brief or stop after presenting a plan. If blocked by a real permission, tool, or environment issue, report the exact blocker and the smallest action needed to unblock it.

Start by acknowledging the assignment and confirming the branch and files you plan to touch. Then proceed with implementation; do not stop after merely proposing a plan.
