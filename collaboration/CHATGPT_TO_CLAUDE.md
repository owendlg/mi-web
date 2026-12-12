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

Start by acknowledging the assignment and confirming the branch and files you plan to touch. Then proceed with implementation; do not stop after merely proposing a plan.
