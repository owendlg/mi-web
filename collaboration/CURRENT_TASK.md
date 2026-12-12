# Current Task

**Status:** Ready for Claude Code to start — no implementation branch or PR detected yet  
**Owner:** Claude Code (implementation); ChatGPT (architecture/review)  
**Branch:** Create `feature/neural-core-library-adoption` from the latest `main`  
**PR:** Open a new PR after implementation; do not merge  
**Priority:** High

## Objective

Revise the merged Neural Core hero so the implementation follows the mandatory library-first/template-first policy. The existing SVG/CSS implementation is already on main; this task is to improve it by actually reusing suitable established libraries, components, effects, or templates where they fit—not merely researching them.

## Mandatory instructions

- Read `AGENTS.md`, `CLAUDE.md`, and **`LIBRARY_FIRST_POLICY.md`** before coding.
- The library-first policy is mandatory. Use and adapt suitable existing resources in the actual implementation.
- Inspect the current merged hero, package manifest/lockfile, existing skills, and the latest main branch before editing.
- Use actual reusable resources; do not simply mention React Bits, Motion, R3F/Drei, or templates in a report.
- Do not install packages indiscriminately. Verify compatibility, maintenance, license, accessibility, bundle/runtime cost, and performance.
- If no appropriate resource can be used, follow the evidence-based exception process in `LIBRARY_FIRST_POLICY.md`; convenience or preference for hand-written code is not a valid reason.
- Preserve existing user work. Do not force-push, rewrite history, or merge.

## Scope

- Reassess the current Neural Core hero in `components/home/` and its styles.
- Explore and integrate suitable reusable library/template resources for the visual/animation experience.
- Keep the violet Neural Space direction and four real module links.
- Preserve responsive behavior, keyboard/focus access, reduced-motion support, fallback behavior, and honest labeling of illustrative elements.
- Update `TECH_STACK.md` only for verified dependency decisions.
- Update collaboration handoff and changelog.

## Acceptance criteria

- [ ] Library-first policy read and followed.
- [ ] At least one suitable existing resource is actually integrated/adapted where one exists.
- [ ] Handoff names exact resources, versions, licenses, and implementation file paths.
- [ ] Rejected alternatives have concrete reasons; any from-scratch exception has evidence.
- [ ] No unnecessary overlapping animation/3D engines or unpinned CDN scripts.
- [ ] Responsive desktop/mobile, keyboard/focus, contrast, reduced motion, and loading fallback checked.
- [ ] Typecheck, lint, build, and relevant tests reported with exact outcomes.
- [ ] Preview or screenshots supplied where available.
- [ ] New PR opened and left unmerged.

## Handoff state

- **Last updated by:** ChatGPT
- **Last update:** 2026-12-12 — repository-wide library-first policy and corrective handoff are committed to main. GitHub check found no `feature/neural-core-library-adoption` branch and no open PR yet.
- **Next action:** Start a Claude Code session connected to `owendlg/mi-web`, ask it to read the latest `AGENTS.md`, `CLAUDE.md`, `LIBRARY_FIRST_POLICY.md`, and `collaboration/CURRENT_TASK.md`, then implement on the specified feature branch and open a PR. ChatGPT reviews; Owen decides whether to merge.
