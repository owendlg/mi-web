# FarmaNova — Shared Agent Guidelines

These rules are the shared source of truth for every coding agent (ChatGPT, Claude Code, Copilot, and contributors). Read this file before planning or changing code.

## Mandatory library-first rule

- Before every visual, UI, interaction, or component task, read `LIBRARY_FIRST_POLICY.md`.
- Reuse suitable installed libraries, components, templates, and project skills in the actual implementation. Do not merely list resources and recreate their functionality manually.
- Prefer adapting maintained resources. Custom code is for integration, theming, composition, and genuinely missing behavior.
- Record actual resources reused, versions/licenses, paths, alternatives considered, and checks in the task handoff.
- This policy applies to every contributor and agent.

## Product truth

- FarmaNova is a virtual pharmacy and wellbeing storefront built with Next.js App Router, React, TypeScript, and Tailwind CSS.
- Clearly distinguish implemented interactions, demo catalog data, local in-memory state, and future backend functionality.
- Do not claim that checkout, payment, inventory, delivery, prescription validation, customer accounts, or order fulfillment work until implemented and tested.
- Never present illustrative prices, products, stock, promotions, or delivery promises as live commercial information.
- Pharmacy operations in Colombia must be reviewed against applicable health, advertising, data-protection, and commerce requirements before launch. Do not bypass prescription requirements or imply that online content replaces professional advice.
- Preserve user work. Never use destructive Git operations, force-push, rewrite history, or merge a PR unless Owen explicitly authorizes that exact action.

## Verified technology baseline

- Next.js 16.5.1 (App Router)
- React / React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- lucide-react 1.89.0
- sonner 2.0.8
- Existing `@xyflow/react` remains in the repository from the previous project; do not add new graph features to the pharmacy without a product need.

Re-check `package.json` and the lockfile before adding or changing dependencies.

## Product design direction

FarmaNova should feel like a modern, welcoming, trustworthy pharmacy: clear product information, calm whitespace, accessible controls, readable prices, and a restrained emerald-green identity.

- Canvas: #F7FAF8
- Surface: #FFFFFF
- Primary: #059669
- Deep green: #064E3B
- Text: #0F172A
- Secondary text: #475569
- Use green for primary actions and healthy/positive states; use semantic colors sparingly.
- Avoid dark sci-fi visuals, excessive gradients, clutter, misleading badges, and generic template repetition.
- Prioritize product discovery, legibility, trust, and a frictionless mobile experience.

## Commerce, privacy, and safety

- No real order, payment, inventory, delivery, or prescription workflow exists unless code and tests prove it.
- Do not collect sensitive health information without a reviewed, secure, purpose-limited implementation.
- Never expose customer details or credentials in source code, logs, screenshots, or collaboration notes.
- Product descriptions must be factual and must not make unsupported therapeutic claims.
- Prescription-only and controlled medicines require appropriate validation and legal review; do not present them as ordinary add-to-cart products.
- Make demo data visibly distinguishable from real catalog data.

## Accessibility and engineering workflow

1. Inspect the current branch, working tree, relevant routes/components, dependencies, and task handoff.
2. Follow `LIBRARY_FIRST_POLICY.md` before visual or interaction work.
3. Keep changes scoped and preserve existing user work.
4. Use semantic HTML, keyboard-accessible controls, visible focus, responsive layouts, and reduced-motion support.
5. Add/update tests when behavior changes.
6. Run `npm run typecheck`, `npm run lint`, and `npm run build`; report exact outcomes.
7. Never claim checks passed if they were not executed.
8. Use a feature branch and open a PR. Do not merge without explicit authorization.

## Collaboration protocol

- Read `collaboration/README.md` and `collaboration/CURRENT_TASK.md` before resuming cross-agent work.
- Record durable decisions in `collaboration/DECISIONS.md` and append events to `collaboration/CHANGELOG.md`.
- Keep task owner, branch, PR, scope, status, and next action current.
- One agent owns implementation while another reviews; do not edit the same files concurrently.
