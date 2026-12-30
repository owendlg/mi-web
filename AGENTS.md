# FarmaNova — Repository Guidelines

This repository contains one product: the FarmaNova pharmacy and wellbeing storefront. Do not reintroduce unrelated Cortex Studio, AI workspace, video editor, or graph modules.

## Product truth
- The current app is a demonstration storefront with illustrative products and COP prices.
- Search, category filters, cart quantities, subtotal, favorites, and navigation are client-side demo features.
- Do not claim real checkout, payment, inventory, delivery, accounts, prescription validation, or order processing.
- Do not add unsupported medical claims. Any commercial pharmacy operation requires Colombian regulatory, privacy, and professional review.

## Engineering rules
- Read `LIBRARY_FIRST_POLICY.md` before visual, UI, animation, interaction, or component work.
- Inspect existing components, installed packages, and relevant skills in `.claude/skills/` before adding dependencies or rebuilding UI.
- Prefer maintained libraries and reusable components; custom code is for composition, integration, and theming.
- Use the existing pnpm lockfile and do not change package managers.
- Keep the storefront responsive, semantic, keyboard accessible, and compatible with reduced motion.
- Keep the visual system aligned with `DESIGN_DIRECTION.md`.
- Do not store secrets or customer health information in client code.

## Quality and delivery
Run and report the exact results of:
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`

Use a feature branch and open a Pull Request for repository changes. Never merge without explicit authorization. Do not claim checks passed unless they were actually run.
