# FarmaNova — Technology Decisions

**Status:** Initial pharmacy storefront implementation. Verify package manifest and lockfile before dependency changes.

## Verified baseline

- Next.js 16.5.1 (App Router)
- React / React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- lucide-react 1.89.0
- sonner 2.0.8
- Existing `@xyflow/react` remains from the former Cortex Studio application and is not used by the pharmacy storefront.

## Current implementation

| Resource | Version / source | Use | Files |
|---|---|---|---|
| Next.js App Router | 16.5.1 | Routing, layout, page composition | `app/*` |
| Tailwind CSS | 4.3.5 | Responsive layout and styling | `app/globals.css`, pharmacy components |
| lucide-react | 1.89.0 | Product, navigation, and action icons | `components/pharmacy/pharmacy-storefront.tsx`, shell |
| sonner | 2.0.8 | Add-to-cart feedback and demo checkout notice | `components/pharmacy/pharmacy-storefront.tsx` |
| React state/hooks | React 19.3.1 | Search, categories, cart quantities, favorites | `components/pharmacy/pharmacy-storefront.tsx` |

No new runtime dependency was introduced for the initial storefront. The UI composes the existing framework, styling system, icon library, and notification library already present in the repository.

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
