# FarmaNova — Design Direction

**Product:** pharmacy and wellbeing storefront.  
**Status:** active visual direction based on the approved blue-and-white landing-page reference. Catalog data and prices are illustrative.

## Creative concept
A clear, trustworthy pharmacy experience that feels modern, professional, and approachable. Product discovery and access to care should be immediate.

## Visual foundations
| Role | Value | Use |
|---|---|---|
| Primary navy | #07358F | Institutional bands, headings, strong surfaces |
| Action blue | #1554D1 | Primary actions, links, active states |
| White | #FFFFFF | Main canvas and cards |
| Soft gray | #F3F5F8 | Secondary surfaces and product image backgrounds |
| Main text | #202B3A | Headings and product names |
| Secondary text | #526174 | Supporting copy |
| Border | #DCE5F2 | Subtle dividers and card edges |

## Composition
- Use a clean white header with simple navigation and one clear primary action.
- The home page should lead with a wide photographic carousel.
- Follow with a concise introduction, a strong blue institutional band, product discovery, values, and service information.
- Give product imagery space and keep cards easy to scan.
- Prefer square or subtly rounded corners (approximately 4–8px); avoid pill-shaped cards and excessive rounding.
- Use generous whitespace and clear section hierarchy.
- Keep mobile navigation and the cart easy to reach.

## Interaction and accessibility
- Search filters the visible sample catalog.
- Category controls expose a selected state.
- Add-to-cart gives clear feedback and updates quantity/subtotal.
- Quantity controls must be keyboard accessible and have meaningful labels.
- Favorites are local/demo state until persistence is implemented.
- Respect `prefers-reduced-motion`; animation should clarify feedback, not distract.
- Maintain visible focus, sufficient contrast, semantic headings, and usable touch targets.

## Pharmacy and trust requirements
- Label demo products, prices, and promotions as illustrative.
- Avoid unsupported treatment, prevention, or cure claims.
- Do not present prescription-only or controlled medicines as ordinary purchasable items.
- Do not collect sensitive health information without a reviewed secure design.
- The storefront must not imply diagnosis or replace a pharmacist or clinician.

## Acceptance checklist
- [ ] Visitors understand the pharmacy purpose immediately.
- [ ] Search and category filters work.
- [ ] Cart quantities and subtotal are correct.
- [ ] Demo status is clear; no real checkout is implied.
- [ ] Mobile navigation and layout work.
- [ ] Keyboard focus, contrast, and reduced motion are usable.
- [ ] Product copy has no unsupported medical claims.
- [ ] Typecheck, lint, build, and relevant tests are reported.
