# FarmaNova — Library-First Development Policy

**Mandatory for every contributor and coding agent.** This policy applies to all visual, UI, animation, interaction, and component tasks in the FarmaNova storefront.

## Non-negotiable rule
When a suitable, maintained, compatible library, template, component, effect, starter, or project skill exists, contributors MUST use and adapt it rather than recreating the same capability from scratch.

This is an implementation requirement, not merely a research suggestion. Custom code is appropriate for integration, theming, composition, and genuinely missing behavior.

## Required workflow
Before implementation:
1. Inspect the current repository, installed dependencies, reusable components, and relevant skills.
2. Search for maintained resources that fit the actual task.
3. Read the actual source or documentation and verify API, compatibility, and license.
4. Prefer existing project resources when they meet the need. Relevant options may include Motion for React, React Bits, lucide-react, Sonner, and the installed skills under `.claude/skills/`.
5. Record the resources actually reused, their versions/licenses, and changed paths in the handoff.

## Dependency discipline
Do not install everything. Check compatibility with Next.js, React, TypeScript, and the current build; maintenance; license; bundle size; performance; accessibility; responsive behavior; reduced-motion support; and overlap with existing packages. Keep pnpm manifest and lockfile synchronized.

## Custom implementation exception
Custom implementation is allowed when no suitable resource can be used safely and effectively. Document at least two inspected alternatives where practical, the concrete blocker for each, and why custom code is the better choice. Record the evidence in `TECH_STACK.md` or the task handoff.

## Acceptance checklist
- [ ] Existing components and installed packages inspected.
- [ ] Relevant libraries, templates, and skills researched.
- [ ] Suitable existing resource reused where one exists.
- [ ] Resource names, versions/licenses, and changed paths recorded.
- [ ] Custom implementation exception documented where applicable.
- [ ] Responsive, keyboard/focus, contrast, and reduced-motion behavior checked.
- [ ] Typecheck, lint, build, and relevant tests reported.
- [ ] Screenshots or a working preview supplied when available.

## FarmaNova visual constraints
Follow `DESIGN_DIRECTION.md`: blue-and-white pharmacy identity, clear product discovery, mobile-first behavior, and restrained 4–8px corner radii. Avoid unrelated Cortex Studio or AI workspace patterns.
