# Collaboration Changelog

Append concise, dated entries. Do not rewrite or delete previous handoff history.

## Entries

- 2026-12-11 — Collaboration protocol folder proposed; initial templates created on `feature/agent-collaboration-protocol`. Pending review and merge.

- 2026-12-12 — ChatGPT audited the current homepage hero and expanded the Neural Core handoff with concrete implementation findings, Spline/CDN concerns, visual direction, and next-session instructions for Claude Code.

- 2026-12-12 — Claude Code implemented Phase 1 Neural Core on `feature/cortex-neural-core`: Spline hero replaced by a dependency-free SVG/CSS navigable instrument. Typecheck, lint, build pass locally. PR #18 was merged.

- 2026-12-12 — Owen clarified that suitable existing libraries, components, templates, and skills must be used in actual implementations rather than merely researched. ChatGPT added `LIBRARY_FIRST_POLICY.md` and made it mandatory in `AGENTS.md` and `CLAUDE.md` (main commits: `5145713`, `249ac81`, `6469d96`).

- 2026-12-12 — PR #18 was already merged before the library-first policy was added. ChatGPT created a new corrective task on main: `feature/neural-core-library-adoption`. Claude Code must start from latest main, integrate suitable reusable resources into Neural Core, document evidence and exact dependencies/licenses, and open a new unmerged PR.

- 2026-12-12 — ChatGPT integrated React Bits `Particles` (upstream commit `c11eb578ae1c50f0cc04116554a4f23d58ccb24f`, MIT + Commons Clause) as a subtle WebGL2 particle field behind Neural Core. Source is in `components/effects/Particles.tsx` and CSS in `components/effects/Particles.css`; no runtime dependencies added. Reduced-motion preference pauses the particle renderer. Awaiting CI and preview/device verification.

- 2026-12-27 — ChatGPT started the FarmaNova pharmacy pivot on `feature/farmacia-virtual`: replaced the homepage, navigation, metadata, favicon, and design tokens; added a responsive demo catalog, search, category filters, favorites, and an in-memory cart; retargeted agent/design/technology documentation. Checkout, payments, stock, delivery, and prescription validation remain unimplemented. Awaiting CI and preview review.
