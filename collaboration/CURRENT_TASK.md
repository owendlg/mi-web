# Current Task

**Status:** Ready for implementation  
**Owner:** Claude Code (implementation); ChatGPT (architecture/review)  
**Branch:** Create a fresh feature branch from the latest `main`, named `feature/cortex-neural-core`  
**PR:** Not opened yet  
**Priority:** High — first visual implementation after the shared collaboration protocol.

## Objective
Implement Phase 1 — **Neural Core**: transform the existing Cortex Studio homepage hero into a distinctive, premium neural/space experience with a clearly perceptible visual improvement, while preserving usability, accessibility, and performance.

## Scope
- Inspect the current homepage hero, related components/styles, package manifest/lockfile, and current repository state before editing.
- Review existing project skills and reusable components. Verify skill files exist before using them.
- Research suitable visual references and evaluate React Bits or other libraries only where they provide real value.
- Implement the hero and any tightly scoped supporting components/styles.
- Update this task's status and Claude's handoff report when ready.

## Out of scope
- Do not redesign the entire application or unrelated routes.
- Do not invent working AI integrations, live telemetry, backend behavior, or model activity.
- Do not add dependencies without compatibility, maintenance, license, bundle-size, and security evaluation.
- Do not replace unrelated existing work or perform destructive Git operations.

## Acceptance criteria
- [ ] The hero is visibly and meaningfully transformed; not just a minor color/spacing tweak.
- [ ] The visual concept feels like a sophisticated neural instrument / spatial AI lab, not a generic particle sphere.
- [ ] Existing product navigation and core page usability remain intact.
- [ ] Responsive desktop/mobile behavior is checked.
- [ ] `prefers-reduced-motion` is respected and a static/lightweight fallback exists.
- [ ] 3D/WebGL, if used, is progressive enhancement with a fallback and sensible device limits.
- [ ] No unpinned floating CDN scripts or unnecessary overlapping animation engines.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` are run; exact outcomes are reported.
- [ ] Claude provides preview/evidence where available and a complete report in `collaboration/CLAUDE_TO_CHATGPT.md`.
- [ ] Changes are submitted as a PR; do not merge.

## Handoff state
- **Last updated by:** ChatGPT
- **Last update:** 2026-12-12 — PR #17 merged; collaboration protocol is now available on main.
- **Next action:** Claude Code reads the latest main, acknowledges this task, then implements on its feature branch.
