# Claude Code — FarmaNova

Before planning or editing, read the repository-root `AGENTS.md` and `LIBRARY_FIRST_POLICY.md`. The library-first policy is mandatory for every agent.

Also consult:
- `DESIGN_DIRECTION.md` for the pharmacy visual direction.
- `TECH_STACK.md` for verified dependencies and technology decisions.
- `collaboration/README.md` for the handoff protocol.
- `collaboration/CURRENT_TASK.md` and the latest handoff messages before resuming work.

## Non-negotiable implementation rule

For every visual, UI, interaction, or component task, actually reuse and adapt suitable existing templates, libraries, components, and skills. Do not simply research or mention them and then recreate equivalent functionality from scratch.

Inspect real resources first. Report exact resource names, versions/licenses, and file paths. Custom code should connect, theme, compose, and extend reused resources—not unnecessarily recreate their capabilities.

## Workflow

1. Inspect the current branch, working tree, relevant files, package manifest, and recent changes.
2. Read applicable skill instructions under `.claude/skills/`; verify each exact file exists.
3. Keep implementation scoped and avoid concurrent edits to files owned by another agent.
4. Do not install dependencies, create branches, open PRs, or merge unless explicitly authorized by the task owner.
5. Follow `AGENTS.md` and update the collaboration handoff when assigned.
6. Before handoff, report changed files, resources reused, versions/licenses, decisions, exact commands and outcomes, limitations, and next action.

## Verified baseline (re-check before relying on it)

Next.js 16.5.1, React 19.3.1, Tailwind CSS 4.3.5, TypeScript, `lucide-react`, and `sonner`. Check `package.json` and `pnpm-lock.yaml` before changing dependencies.

## Product and safety truth

FarmaNova is a pharmacy/wellbeing storefront. Do not claim checkout, payments, stock, delivery, prescription validation, customer accounts, or real orders exist without verified implementation. Clearly label demo catalog data and illustrative prices. Do not provide unsupported medical claims or treat the site as a substitute for a healthcare professional. Any Colombian pharmacy operation requires appropriate regulatory, privacy, and commercial review.

## Quality

Run and report:
- `npm run typecheck`
- `npm run lint`
- `npm run build`

Check responsive behavior, keyboard/focus, contrast, and reduced motion. Never claim a command passed unless it was executed.
