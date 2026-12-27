# Library-First Development Policy

**Status: Mandatory for every agent and contributor.**  
**Applies to:** ChatGPT, Claude Code, Copilot, and human contributors.  
**Priority:** This policy is part of the repository's engineering contract. Read it before every visual, UI, animation, interaction, or component task.

## 1. Non-negotiable rule

FarmaNova follows a **library-first and template-first** development approach.

When a suitable, maintained, compatible library, template, component, effect, starter, or skill exists, agents **MUST use and adapt it** instead of recreating the same capability from scratch.

This is an implementation requirement, not merely a suggestion to research options. Writing a custom implementation after only mentioning or briefly evaluating libraries does not satisfy this policy.

Agents may write custom code to integrate, theme, compose, extend, and polish reused resources. They must not unnecessarily rebuild functionality already provided by a suitable resource.

## 2. Required workflow before implementation

For every visual/UI/animation task, agents MUST:

1. Inspect the current repository, installed dependencies, existing components, templates, and relevant skills.
2. Search the relevant ecosystem for ready-to-use resources. Choose resources based on the task, not a fixed favorite list.
3. Prefer, where relevant:
   - **Templates and starters:** professionally designed page/layout templates that can be adapted to the product.
   - **React Bits:** reusable animated UI components and visual effects.
   - **Motion for React:** declarative UI animation and interaction.
   - **React Three Fiber + Drei:** reusable Three.js/React building blocks for spatial and 3D experiences.
   - **Other established libraries:** use the best fit for the component, such as graph, editor, chart, visualization, gesture, or icon libraries.
   - **Installed project skills:** read and apply the actual skill instructions when they fit the task.
4. Open the actual component/template source and documentation, verify its API and license, and determine how it will be integrated.
5. Implement by adapting the chosen resource to Cortex tokens, typography, accessibility, responsive behavior, and product architecture.

**Do not stop at a list of recommendations.** The handoff must identify what was actually installed, imported, copied/adapted, composed, or reused in the implementation, with file paths.

## 3. Selection and dependency discipline

Library-first does not mean install everything.

Before adding a dependency or template, check:
- Compatibility with the current Next.js, React, TypeScript, and build setup.
- Maintenance activity and release/version status.
- License and attribution requirements.
- Bundle size, loading strategy, and runtime/performance cost.
- Accessibility, responsive behavior, reduced-motion support, and security.
- Whether an existing dependency or component already solves the problem.

Use a package manager and lockfile consistent with the repository. Pin versions according to project conventions. Avoid duplicate libraries with overlapping responsibilities.

## 4. Narrow exception process

Custom implementation from scratch is allowed only when no suitable resource can be used safely and effectively.

Before taking that exception, the agent MUST:
1. Name at least two relevant resources or explain why fewer than two credible options exist.
2. Actually inspect their documentation/source and, where practical, run a small prototype or integration test.
3. Explain the concrete blocker for each option (for example: incompatible API/runtime, inaccessible interaction, unacceptable performance, unsuitable license, abandoned package, or visual mismatch that cannot reasonably be themed).
4. Explain why a custom implementation is the better engineering choice.
5. Record the evidence and decision in `TECH_STACK.md` or the task handoff.

"Custom code is easier", "zero dependencies", "I can build it myself", or "the effect is simple" are not sufficient reasons by themselves.

If a suitable resource exists, use it. Do not invoke this exception merely to avoid learning or integrating a library.

## 5. Mandatory task acceptance checklist

A visual/UI/animation PR is **not ready for review** until its handoff includes:

- [ ] Existing reusable project components and installed packages inspected.
- [ ] Relevant templates/libraries/skills researched.
- [ ] At least one suitable existing resource actually reused in the implementation, where one exists.
- [ ] Exact resource names, versions/URLs, license, and changed file paths recorded.
- [ ] Any rejected alternatives and concrete reasons documented.
- [ ] Custom-from-scratch exception documented with evidence, if applicable.
- [ ] Responsive, keyboard/focus, contrast, and reduced-motion behavior checked.
- [ ] Typecheck, lint, build, and relevant tests reported with exact outcomes.
- [ ] Screenshots or a working preview supplied when available.

A PR that skips the library/template reuse requirement or provides only a theoretical evaluation must be revised before merge.

## 6. FarmaNova-specific design constraints

Reused resources must be adapted to FarmaNova's pharmacy identity:
- Light canvas `#F7FAF8`, white surface `#FFFFFF`.
- Emerald primary `#059669`, deep green `#064E3B`.
- Clear, calm, accessible ecommerce layouts; avoid dark sci-fi styling, clutter, and misleading promotional patterns.
- No fake stock, live prices, customer reviews, delivery ETAs, or claims of checkout/backend functionality that does not exist.
- Label sample products and prices as illustrative. Product and medicine information requires professional and regulatory review before commercial use.
- Protect sensitive health and customer data; never imply medical diagnosis or replace professional advice.

## 7. Agent responsibility

Every agent is responsible for following this policy, even if a task prompt forgets to repeat it. If task instructions conflict with this policy, pause and resolve the conflict with the task owner rather than silently ignoring the policy.

Reviewers must explicitly check library/template reuse before approving visual work. A passing build does not waive this requirement.
