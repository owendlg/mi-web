# React Bits integration review

The free React Bits library ships components as source files owned by the consuming project. For this task, the existing Neural Core is already a custom SVG network, so the chosen reuse target must add a distinct, meaningful capability rather than duplicate its graph geometry.

## Candidate evaluated

- React Bits Split Text: staggered text entrance. The official install guide confirms this component depends on GSAP; that would add a new runtime dependency for a relatively small hero-title reveal. Rejected for this task because it does not improve the network visualization and duplicates a narrow entrance effect that can be provided by existing CSS.
- React Bits Center Flow: conceptually relevant network visualization; source/API and dependency profile still need verification before adopting. Do not claim integrated until source is added and tested.

## Policy

No package dependency or lockfile changes are made in this review-only commit. The implementation task remains open until a compatible React Bits network component is actually integrated.
