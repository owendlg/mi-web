# Cortex Studio — Shared Agent Guidelines

These rules are the shared source of truth for every coding agent (ChatGPT, Claude Code, Copilot, and contributors). Read this file before planning or changing code. Tool-specific files may add instructions but must not contradict it.

## Mandatory library-first rule

- **Before every visual, UI, animation, interaction, or component task, read `LIBRARY_FIRST_POLICY.md`. This is mandatory, not optional.**
- Use suitable existing templates, libraries, components, effects, and project skills in the actual implementation. Do not merely list or evaluate them and then recreate the same thing manually.
- Prefer adapting quality existing resources over building equivalent functionality from scratch. Custom code is for integration, theming, composition, and genuinely missing behavior.
- If no suitable resource can be used, follow the documented exception process in `LIBRARY_FIRST_POLICY.md`; inspect real alternatives and record concrete blockers. Convenience or a preference for hand-written code is not a valid exception.
- A visual PR is not ready for review until the handoff identifies the resources actually reused, versions/licenses, file paths, alternatives rejected, and checks. Reviewers must verify this requirement.
- This policy applies to ChatGPT, Claude Code, Copilot, and contributors regardless of whether an individual task prompt repeats it.

## Product truth
- Cortex Studio is an AI-tool workspace built with Next.js App Router, React, TypeScript, and Tailwind CSS.
- Do not claim that a screen, integration, provider, automation, model call, cloud sync, export, or backend capability works unless the implementation and its tests prove it.
- Clearly distinguish implemented behavior, local-only persistence, mock/demo data, and future proposals.
- Preserve existing user work. Never use destructive Git operations, force-push, rewrite history, or merge a PR unless Owen explicitly authorizes that exact action.

## Current verified stack
- Next.js 16.5.1 (App Router)
- React / React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- @xyflow/react 13.1.0
- lucide-react 1.89.0
- sonner 2.0.8
- No direct Motion, GSAP, Three.js, React Three Fiber, Drei, or Lenis dependency is currently part of the verified package manifest. Re-check package.json before relying on this statement.

## Shared visual direction: Neural Space
Cortex should feel like a refined, spatial AI laboratory: neural structures, scientific visualization, deep-space atmosphere, precise instrument-like controls, and restrained motion. The product must remain legible, fast, accessible, and useful.

### Design tokens
- Canvas: #0A0A0B
- Surface: #141416
- Primary accent: electric violet #8B5CF6
- Violet highlight: #C4B5FD
- Healthy/positive state: phosphor green #10B981
- Use existing semantic tokens where available; do not scatter new hard-coded colors.
- Violet is the current primary accent. Do not restore amber as the primary brand color.
- Avoid generic purple-blue gradients, excessive neon glow, repetitive rounded cards, decorative noise, and predictable template layouts.
- Use restrained borders, purposeful hierarchy, deliberate spacing, and typography suited to the task. Use tabular numerals for telemetry and aligned numeric values.

## Motion and interaction principles
- Animation must communicate hierarchy, state, causality, or orientation—not merely decorate.
- Prefer short, interruptible transitions and transform/opacity where possible. Avoid animating layout-heavy properties.
- Respect prefers-reduced-motion in CSS and JavaScript. Provide static/lightweight alternatives for essential visual content.
- Do not add continuous motion to frequently used work surfaces (video editor, memory editing, dense graph controls).
- Avoid scroll hijacking and artificial inertia inside the application shell.
- Keep keyboard, pointer, and touch interactions equally usable. Never make hover the only way to discover or operate a control.
- Use loading states that reflect real work; do not fabricate live telemetry or AI activity.

## 3D, media, and performance
- Treat 3D as progressive enhancement, not a prerequisite for using the product.
- Lazy-load nonessential scenes after critical content; reserve dimensions to prevent layout shift.
- Provide a static/CSS/SVG fallback, especially on mobile and reduced-motion settings.
- Limit device pixel ratio, particle count, post-processing, and expensive effects on constrained devices.
- Avoid shipping multiple animation/3D engines for overlapping responsibilities.
- Pin external scripts to explicit versions or use a reviewed package integration. Do not load floating latest versions from a CDN.
- Measure real device performance before approving a visual effect.

## Dependencies and skills
- Inspect the existing package manifest, lockfile, framework compatibility, maintenance, license, bundle impact, and security before adding a dependency.
- Prefer existing project skills and reusable components. Read the relevant skill instructions before implementation; do not assume a skill exists without checking its file.
- Do not add libraries indiscriminately; however, when a suitable maintained resource exists, the library-first policy requires agents to use and adapt it rather than reimplement it.
- Record dependency decisions and their rationale in TECH_STACK.md.

## Engineering workflow
1. Inspect the relevant route, components, styles, tests, and current Git status/branch before editing.
2. For visual/UI work, complete the library/template-first workflow in `LIBRARY_FIRST_POLICY.md` before choosing a custom implementation.
3. Keep each task scoped. Avoid unrelated refactors and do not overwrite concurrent work.
4. Follow existing TypeScript, React, Next.js, and Tailwind conventions. Keep components accessible and responsive.
5. Add or update tests when behavior changes.
6. Run the available checks: `npm run typecheck`, `npm run lint`, and `npm run build` (plus relevant tests).
7. Report commands actually run and their actual outcomes. Never claim checks passed if they were not executed.
8. Use a feature branch and open a PR for review. Do not merge it without explicit authorization.

## Collaboration protocol
- The shared handoff board lives in `collaboration/`. Read `collaboration/README.md` and `collaboration/CURRENT_TASK.md` before starting or resuming a cross-agent task.
- ChatGPT issues scoped implementation handoffs in `collaboration/CHATGPT_TO_CLAUDE.md`; Claude Code returns its report in `collaboration/CLAUDE_TO_CHATGPT.md`.
- Record durable cross-phase decisions in `collaboration/DECISIONS.md` and append handoff events to `collaboration/CHANGELOG.md`.
- Update task status, owner, branch, PR, scope, and next action whenever the active task changes.
- These files are a version-controlled message board, not live chat or automatic notifications. Changes must be committed and pushed before another agent can read them.
- One agent owns implementation while the other reviews. Do not edit the same source files concurrently.
- Keep secrets, credentials, tokens, and personal data out of the collaboration folder.
- This file is the common contract. `CLAUDE.md` contains Claude Code-specific entry points and reminders.
