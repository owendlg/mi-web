# Cortex Studio — Design Direction

**Status:** Approved working direction; proposals in this document are not claims of implementation.

## Creative concept: Neural Space
Cortex Studio is a focused AI workspace presented as a refined technological laboratory. Its visual language combines:
- Neural systems: nodes, synapses, branching structures, signal pulses, and connected knowledge.
- Deep space: depth, sparse stars, orbital paths, atmospheric light, and carefully controlled scale.
- Scientific instruments: precise labels, grids, telemetry, measured spacing, and purposeful controls.
- Premium productivity: calm surfaces, clear hierarchy, fast navigation, and minimal friction.

The experience should feel intelligent and immersive without becoming a game, a sci-fi dashboard cliché, or a decorative 3D showcase.

## Visual foundations

### Color
| Role | Token / value | Use |
|---|---|---|
| Canvas | #0A0A0B | Main application background |
| Surface | #141416 | Panels and elevated work areas |
| Primary accent | #8B5CF6 | Primary actions, active navigation, key graph signals |
| Accent highlight | #C4B5FD | Focus, highlights, restrained luminous details |
| Positive state | #10B981 | Healthy/ready states only |
| Text | Existing neutral text tokens | Content and hierarchy |
| Borders | Existing subtle white/neutral tokens | Structure, not decoration |

Use the existing CSS variables and semantic classes wherever possible. Violet is the primary identity; green communicates state, not a competing brand accent. Do not reintroduce amber as the primary accent.

### Composition and typography
- Prefer asymmetry with clear alignment and intentional negative space.
- Use editorial scale for landing-page messaging; compact, information-dense hierarchy inside workspaces.
- Reserve monospace typography for telemetry, identifiers, coordinates, timestamps, and technical metadata.
- Use tabular numerals for values that update or need column alignment.
- Avoid repetitive card grids when a list, canvas, timeline, or split workspace better represents the task.
- Avoid generic purple/blue gradient backgrounds, excessive blur, strong bloom, glassmorphism everywhere, and oversized rounded containers.

## Motion language
Motion should have a named purpose:
- Orientation: reveal the active workspace or selected region.
- Causality: show a signal moving across a graph edge when a real state change occurs.
- Feedback: acknowledge a user action or changed value.
- Continuity: make a route transition feel coherent without slowing navigation.
- Exploration: allow subtle pointer response in the landing hero where it does not obstruct content.

Prefer restrained easing, short durations, interruptible transitions, and opacity/transform. Do not animate every component. Avoid perpetual motion in the video editor, memory editing, or dense productivity surfaces. Respect `prefers-reduced-motion`.

## Spatial and neural visualizations
Candidate treatments, subject to prototyping and performance validation:
1. Landing hero: a restrained neural/stellar centerpiece with sparse nodes and a few readable connections. The current Spline scene remains until a replacement is validated.
2. Cerebro: animate a connection only when an actual graph event or user action justifies it; selection can dim unrelated regions without changing graph meaning.
3. Memoria: explore category clusters as constellations, but preserve conventional search, filters, lists, and keyboard navigation.
4. Empty states: use small static or low-cost SVG scenes that explain the next action rather than decorative animation.
5. Telemetry: animate numeric changes only when real values exist; never fabricate tokens, latency, model status, or activity.

## Responsive and accessibility requirements
- Desktop 3D must not be required to understand or use the page.
- Mobile uses a lower-cost composition: fewer particles, reduced pixel ratio, simplified or static fallback.
- Reserve media dimensions to avoid layout shift and lazy-load noncritical scenes.
- All controls must be keyboard accessible, have visible focus, and have meaningful labels.
- Color must not be the only indicator of state.
- Reduced-motion mode must remove nonessential continuous movement and provide an understandable static alternative.
- Keep text contrast and touch targets usable.

## Reference lessons
The research report suggests these transferable lessons:
- Bruno Simon: optimize scene complexity, bake lighting where appropriate, and simplify mobile rendering.
- Active Theory: learn from workload isolation and purposeful interactions; do not attempt to reproduce a proprietary engine.
- Immersive Garden: asset compression and staged loading are more valuable than raw visual complexity.
- Locomotive: smooth transitions can support narrative, but avoid scroll hijacking in a productivity app.
- 100,000 Stars: spatial clustering and HTML labels can make large datasets explorable.
- Allen Brain Explorer: isolate and inspect meaningful regions rather than animate everything.
- Linear: use restrained light, typography, hierarchy, and microinteractions for everyday usability.
- React Bits / Aceternity: treat components as evaluated building blocks, not a visual system to copy wholesale.

These are design lessons, not claims that Cortex has implemented the techniques.

## Acceptance checklist
- [ ] The page has a clear purpose and hierarchy before decoration.
- [ ] The visual treatment follows the current tokens and does not introduce a competing accent.
- [ ] Motion has a documented user-facing purpose and can be interrupted.
- [ ] Reduced-motion and mobile fallbacks exist.
- [ ] 3D/media loads progressively and does not block critical content.
- [ ] The page remains usable without WebGL, hover, or pointer input.
- [ ] No fabricated AI status, telemetry, provider behavior, or backend capability is displayed.
- [ ] The implementation is checked on narrow and wide viewports.
