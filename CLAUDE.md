# Claude Code — FarmaNova

Before planning or editing, read `AGENTS.md`, `LIBRARY_FIRST_POLICY.md`, `DESIGN_DIRECTION.md`, and `TECH_STACK.md`.

## Product scope
This repository is exclusively the FarmaNova pharmacy and wellbeing storefront. Do not add unrelated AI workspace, graph editor, video editor, memory, or Cortex Studio features.

FarmaNova is currently a demonstration storefront. Catalog data and COP prices are illustrative. Do not imply real checkout, payment, inventory, delivery, prescription validation, customer accounts, or order processing.

## Implementation workflow
1. Inspect the current branch, working tree, relevant files, package manifest, lockfile, and recent changes.
2. Read applicable skills under `.claude/skills/` and verify the exact files exist.
3. For visual/UI/animation work, actually reuse suitable installed libraries, components, templates, and skills. Do not merely list resources and recreate their capabilities.
4. Preserve existing user work; avoid destructive resets and unrelated refactors.
5. Use semantic HTML, accessible controls, visible focus, responsive layouts, and reduced-motion support.
6. Update documentation when product or technology decisions change.
7. Do not install dependencies or merge PRs without explicit authorization.

## Quality
Run and report:
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`

Never claim a command passed unless it was executed. Do not claim the storefront is production-ready without operational, privacy, and Colombian regulatory review.
