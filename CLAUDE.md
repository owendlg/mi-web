# Claude Code — Cortex Studio

Before planning or editing, read the repository-root `AGENTS.md`. It is the shared source of truth for all agents and contributors.

Also consult:
- `DESIGN_DIRECTION.md` for the approved working visual direction (Neural Space).
- `TECH_STACK.md` for verified dependencies and technology decisions.
- `collaboration/README.md` for the cross-agent handoff protocol.
- `collaboration/CURRENT_TASK.md` and the latest relevant handoff messages before resuming shared work.

## Claude-specific workflow
1. Inspect the current branch, working tree, relevant files, package manifest, and recent changes before editing.
2. Read the applicable skill instructions under `.claude/skills/` before using a skill. Verify the exact file exists; do not assume names or paths.
3. For visual work, consider relevant existing skills such as `impeccable`, `emil-design-eng`, `animate`, `choreograph`, `find-animation-opportunities`, `improve-animations`, `review-animations`, `fix-layout-shift`, `gestures`, and `interrupt-ui`. Use only those that exist and fit the task.
4. Keep implementation scoped to the assigned task. Do not edit files another agent is actively changing.
5. Do not install dependencies, create a new branch, open a PR, or merge unless the task explicitly authorizes that action.
6. Before implementation, ensure the task owner, branch, scope, and acceptance criteria are recorded in `collaboration/CURRENT_TASK.md`. If no clear assignment exists, ask rather than guessing.
7. Follow the latest applicable instruction in `collaboration/CHATGPT_TO_CLAUDE.md`. If it conflicts with `AGENTS.md`, follow `AGENTS.md` and flag the conflict.
8. Before handoff, update `collaboration/CLAUDE_TO_CHATGPT.md` with changed files, decisions, skills/references, exact commands and outcomes, evidence, limitations, and the requested next action. Append a concise entry to `collaboration/CHANGELOG.md`.
9. Commit and push the handoff report so ChatGPT can access it. Do not overwrite another agent's concurrent changes.

## Verified project baseline (re-check before relying on it)
The last reviewed `package.json` on main reported Next.js 16.5.1, React 19.3.1, Tailwind CSS 4.3.5, TypeScript, `@xyflow/react`, `lucide-react`, and `sonner`. Do not use the obsolete Next.js 15 assumptions from earlier instructions. Do not assume Motion, GSAP, Three.js, React Three Fiber, Drei, or Lenis are installed; inspect `package.json`.

## Visual identity
Follow `AGENTS.md` and `DESIGN_DIRECTION.md`. The current primary accent is electric violet (`#8B5CF6`) with lavender (`#C4B5FD`); phosphor green (`#10B981`) is reserved for positive/healthy states. Amber is not the primary brand accent.

Do not invent product capabilities. In particular, do not describe local-only workspaces as cloud-synced, imply that provider integrations or model calls exist without verified code, or display fabricated telemetry.

## Skills and quality
Use the project skills as reviewed guidance, not as a substitute for understanding the code. For animation work, prioritize purpose, interruption, accessibility, and reduced-motion behavior. For every visual change, check responsive layout, focus visibility, contrast, and layout shift.

Run the available checks when code changes:
- `npm run typecheck`
- `npm run lint`
- `npm run build`

Report failures honestly. Never claim a command passed unless it was executed successfully.
