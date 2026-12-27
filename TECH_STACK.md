# FarmaNova — Technology Decisions

**Status:** Initial pharmacy storefront implementation. Verify package manifest and lockfile before dependency changes.

## Verified baseline

- Next.js 16.5.1 (App Router)
- React / React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- lucide-react 1.89.0
- sonner 2.0.8
- motion 14.14.0 (MIT)
- Existing `@xyflow/react` remains from the former Cortex Studio application and is not used by the pharmacy storefront.

## Current implementation

| Resource | Version / source | Use | Files |
|---|---|---|---|
| Next.js App Router | 16.5.1 | Routing, layout, page composition | `app/*` |
| Tailwind CSS | 4.3.5 | Responsive layout and styling | `app/globals.css`, pharmacy components |
| lucide-react | 1.89.0 | Product, navigation, and action icons | `components/pharmacy/pharmacy-storefront.tsx`, shell |
| sonner | 2.0.8 | Add-to-cart feedback and demo checkout notice | `components/pharmacy/pharmacy-storefront.tsx` |
| Motion for React | 14.14.0 (MIT) | Spring interactions, product layout transitions, filter enter/exit, hero reveal, and cart drawer presence | `components/pharmacy/pharmacy-storefront.tsx` |
| React state/hooks | React 19.3.1 | Search, categories, cart quantities, favorites | `components/pharmacy/pharmacy-storefront.tsx` |

The first visual pass used the existing icon and toast libraries but relied on custom CSS for motion. The follow-up corrects that gap by adding the repository-recommended Motion for React package and using its actual components and presence/layout APIs. CSS remains for static styling; animation behavior is driven by Motion where spring, gesture, layout, and exit behavior are useful.

## Product implementation status

Implemented in the current branch:
- Responsive pharmacy landing/storefront.
- Search across the sample catalog.
- Category filtering.
- Product cards and favorites (in-memory only).
- Shopping cart with quantity changes and subtotal (in-memory only).
- Responsive navigation and pharmacy branding.

Not implemented:
- Authentication or customer accounts.
- Persistent catalog, inventory, prices, or promotions.
- Real order creation or order history.
- Payment gateway, checkout, delivery integration, or shipping rates.
- Prescription validation or regulated medicine workflows.
- Admin product management or analytics.

All sample product information and COP prices are illustrative. They must be replaced with reviewed commercial data before launch.

## Decisions and next architecture steps

1. Keep the first storefront dependency-light and use the existing installed libraries.
2. Before a real checkout, select and integrate a supported backend/database and payment provider; review Colombian commerce, pharmacy, privacy, and health requirements.
3. Design customer accounts and order tracking only after authentication and persistence are selected.
4. Add a pharmacy admin area with role-based access before exposing catalog management.
5. Add automated tests for cart calculations, filters, and checkout validation before production.

## Quality checks

Run `npm run typecheck`, `npm run lint`, and `npm run build`. Report actual outcomes and do not describe the preview as production-ready without regulatory and operational review.

## Motion implementation — 2026-12-27

The storefront motion pass applies the repository skills directly:

- `.claude/skills/animate/SKILL.md` and `RECIPES.md`: Motion springs for spatial feedback, presence animations for the cart drawer, and layout/enter/exit transitions for catalog filtering.
- `.claude/skills/choreograph/SKILL.md`: a single authored hero entrance with the copy and visual entering as siblings; no repeated reveal on every catalog item scroll.
- `.claude/skills/review-animations/SKILL.md`: short feedback durations, spring interactions, reduced-motion support through `MotionConfig reducedMotion="user"`, and no continuous decorative loops.
- `.claude/skills/pick-ui-library/SKILL.md`: selected Motion for React because this surface needs spring, layout, gesture, and exit animation capabilities; CSS remains for static styling.
- Existing lucide-react icons and Sonner notifications remain in use.

Implemented in:
- `components/pharmacy/pharmacy-storefront.tsx`
- `package.json` and `pnpm-lock.yaml`

Motion now powers the hero entrance, interactive feature tiles, product card hover and filtering transitions, favorite/add-to-cart press feedback, the promotional section reveal, and the cart drawer enter/exit. Search keystrokes and category controls themselves are not animated to avoid adding latency to frequent interactions.


## Editorial storefront redesign — 2026-12-27

The storefront now follows a warm clinical-editorial direction: bone-white canvas, deep botanical green, restrained borders, serif display typography, asymmetrical hero composition, and a varied bento services layout. The floating navigation uses a translucent glass surface.

### UI and interaction choices

- **Motion 14.14.0** remains the single animation engine (`motion/react`): hero choreography, restrained product-card feedback, animated category indicator via `layoutId`, and the live cart slide-over.
- **Aceternity UI patterns** informed the bento service composition and interactive section treatments. The components are adapted as local source rather than adding a second animation runtime; official registry: https://ui.aceternity.com/components.
- **Tailwind CSS 4** remains responsible for responsive composition and visual tokens.
- **lucide-react** supplies consistent iconography; **Sonner** provides interaction feedback.
- Contextual catalog search indexes product names, categories, and descriptive keywords for everyday-care queries. It does not diagnose symptoms or recommend medication.
- Prescription upload currently selects a local file and validates its size/type at the browser input. It does not upload or transmit the document; a secure backend and pharmacist workflow are required before production.

### Current boundaries

The catalog and COP prices remain illustrative. Cart and favorites are in-memory only. No payment, real order, prescription processing, pharmacist consultation, delivery booking, or inventory service is connected.
