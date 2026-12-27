# FarmaNova — Design Direction

**Status:** Approved working direction for the virtual pharmacy storefront. Product data and prices currently shown are illustrative demo content.

## Creative concept: Care, made simple

FarmaNova is a welcoming digital pharmacy and wellbeing shop. The experience should combine the clarity of a trusted pharmacy with the ease of a modern ecommerce store.

- Trust: calm surfaces, clear information, transparent next steps.
- Discovery: categories, useful search, readable product cards.
- Care: approachable language without unsupported health promises.
- Commerce: visible cart state and clear pricing, without pretending a real checkout exists.
- Mobile-first: comfortable touch targets and simple navigation.

## Visual foundations

| Role | Value | Use |
|---|---|---|
| Canvas | #F7FAF8 | Main page background |
| Surface | #FFFFFF | Navigation, product cards, panels |
| Soft surface | #F0F8F3 | Hero and category surfaces |
| Primary | #059669 | Primary actions and brand |
| Deep green | #064E3B | Dark promotional bands |
| Text | #0F172A | Headings and product names |
| Secondary | #475569 | Supporting copy |
| Borders | Slate/emerald at low opacity | Separation and structure |

Use green as the primary brand accent. Reserve amber, rose, blue, and violet for product illustrations or semantic contexts, not competing brand identities.

## Composition and typography

- Lead with a clear value proposition and one primary call to action.
- Give product imagery/illustration enough space and keep cards easy to scan.
- Make prices prominent and format COP values consistently.
- Use short product descriptions and avoid dense paragraphs.
- Prefer clear sections and useful whitespace over dashboard-like panels.
- Keep mobile navigation and the cart easy to reach.

## Interaction principles

- Search filters the visible catalog.
- Category controls expose a selected state.
- Add-to-cart gives clear feedback and updates quantity/subtotal.
- Quantity controls are keyboard accessible and have meaningful labels.
- Favorites are clearly local/demo state until persistence is implemented.
- No fake stock counters, live delivery ETAs, customer reviews, or payment status.
- Respect `prefers-reduced-motion`; use short transform/opacity transitions only where they clarify feedback.

## Pharmacy and trust requirements

- Label demo products, prices, promotions, and catalog content as illustrative.
- Avoid unsupported treatment, prevention, or cure claims.
- Do not list prescription-only or controlled medicines as ordinary purchasable items.
- Product details and medicine information require professional and regulatory review before production.
- Do not collect sensitive health information without a reviewed secure design.
- The storefront must not imply that it provides diagnosis or replaces a pharmacist/clinician.

## Responsive and accessibility requirements

- The catalog must work on narrow mobile screens and wide desktops.
- All actions must work with keyboard, touch, and pointer.
- Maintain visible focus and adequate contrast.
- Use semantic headings, labels, and button names.
- The shopping cart must announce meaningful changes accessibly.
- Avoid layout shifts and unnecessary motion.

## Acceptance checklist

- [ ] A first-time visitor understands the pharmacy purpose immediately.
- [ ] Search and category filters work.
- [ ] Cart quantities and subtotal are correct.
- [ ] Demo status is clear; no real checkout is implied.
- [ ] Mobile navigation and layout work.
- [ ] Keyboard focus and contrast are usable.
- [ ] Product copy has no unsupported medical claims.
- [ ] Typecheck, lint, build, and relevant tests are reported.
