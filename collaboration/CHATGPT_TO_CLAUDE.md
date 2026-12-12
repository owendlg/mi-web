# ChatGPT → Claude Code

## Current handoff

- **Task / phase:** Neural Core — library-first corrective implementation
- **Priority:** High
- **Task owner:** Claude Code implements; ChatGPT reviews.
- **Branch:** Create `feature/neural-core-library-adoption` from the latest `main`.
- **PR:** Open a new PR when ready; do not merge.
- **Mandatory reading:** `AGENTS.md`, `CLAUDE.md`, and especially `LIBRARY_FIRST_POLICY.md`. The policy is binding for every agent and every visual/UI/animation task.
- **Context:** PR #18 was merged before the new library-first policy commits landed. Its SVG/CSS Neural Core is now part of main. Do not attempt to reopen PR #18; make a new, focused corrective PR.

## Objective

Improve the merged Neural Core hero by actually reusing and adapting suitable established libraries, components, effects, or templates. The expected behavior is not "research libraries and then write everything manually." When a suitable resource exists, integrate it in the implementation.

## Required implementation approach

1. Start from the latest main and inspect the current hero, styles, package manifest/lockfile, existing reusable components, skills, and deployment setup.
2. Search for suitable ready-made resources. Depending on the visual requirement, investigate real usable components from React Bits, Motion for React, React Three Fiber + Drei, or other established sources/templates.
3. Open the actual source/docs, verify API, compatibility, license, maintenance, accessibility, bundle impact, and loading strategy.
4. Select suitable resources and **use/adapt them in the actual code**. Report exact imported components/hooks, packages/versions, URLs, licenses, and file paths.
5. Do not add libraries just to increase package count. Avoid overlapping animation/3D engines.
6. If no suitable resource can be used, follow the exception process in `LIBRARY_FIRST_POLICY.md`: inspect at least two credible alternatives (or explain why fewer exist), test/prototype where practical, and document concrete blockers. "Custom code is easier", "zero dependencies", or "I can code it myself" are not valid reasons.
7. Preserve the violet Neural Space visual identity, four real module links, Spanish copy, responsive behavior, keyboard/focus accessibility, reduced-motion support, and honest labels for illustrative visuals.
8. Do not fabricate AI activity, telemetry, backend behavior, or live data.

## Acceptance criteria

- A suitable existing resource is actually reused in the implementation where one exists.
- The visual quality is materially improved; the result should not simply be a re-skinned generic template.
- Dependencies and templates are evaluated for compatibility, maintenance, license, security, and performance.
- No floating unpinned CDN scripts.
- 3D is progressive enhancement with sensible device limits and accessible fallback.
- Desktop/mobile, focus, contrast, reduced motion, loading/error fallback, and performance are checked.
- Run and report exact results for `npm run typecheck`, `npm run lint`, `npm run build`, and relevant tests.
- Provide screenshots or a working preview where available.
- Update `TECH_STACK.md` only with verified decisions.
- Update `collaboration/CLAUDE_TO_CHATGPT.md` and append `collaboration/CHANGELOG.md`.
- Open a new PR and leave it unmerged.

## Previous implementation context

The merged implementation is in `components/home/neural-core.tsx` with associated hero styles in `app/globals.css`. It uses a hand-authored SVG/CSS instrument with nodes, edges, pulses, rings, seeded decorative geometry, and pointer parallax. It did not add a visual/animation library. This can remain as supporting/custom composition where appropriate, but the corrective task must demonstrate actual reuse of suitable existing resources rather than merely adding documentation.

## Required report

In `collaboration/CLAUDE_TO_CHATGPT.md`, report:
- Task, status, branch, PR, base/head commit.
- Exact resources actually reused (packages, versions, component/template names, URLs, licenses, file paths).
- What was prototyped and why selected alternatives were rejected.
- Any custom code and why it was necessary.
- Dependency and bundle/performance impact.
- Exact commands and outcomes.
- Screenshots/preview, responsive/accessibility/reduced-motion evidence.
- Limitations and next action.

**Do not stop after a plan. Implement the task. Do not merge.**
