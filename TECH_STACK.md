# FarmaNova — Technology Stack

## Verified project baseline
- Next.js 16.5.1 (App Router)
- React / React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.5
- Motion 14.14.0
- lucide-react 1.89.0
- Sonner 2.0.8
- pnpm lockfile

## Main application
- `app/page.tsx`: renders the storefront.
- `app/layout.tsx`: root layout, metadata, global CSS, and Sonner toaster.
- `components/pharmacy/pharmacy-storefront.tsx`: storefront, sample catalog, search, category filters, cart, favorites, and promotional UI.
- `components/layout/pharmacy-shell.tsx`: FarmaNova navigation and footer.
- `app/globals.css`: global styles and design tokens.

## Current functionality
- Responsive pharmacy landing/storefront.
- Search over a sample catalog.
- Category filtering.
- Product cards and favorites (in-memory only).
- Shopping cart with quantity changes and subtotal (in-memory only).
- Responsive navigation and pharmacy branding.

## Not implemented
- Authentication or customer accounts.
- Persistent catalog, inventory, prices, or promotions.
- Real order creation or order history.
- Payment gateway, checkout, delivery integration, or shipping rates.
- Prescription validation or regulated medicine workflows.
- Admin product management or analytics.

All sample product information and COP prices are illustrative. Replace them with reviewed commercial data before any real launch.

## Dependency policy
Use the existing installed stack where possible. Before adding a dependency, check compatibility, maintenance, license, bundle cost, accessibility, and overlap with existing packages. Keep `package.json` and `pnpm-lock.yaml` synchronized.

## Quality checks
Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. Report exact outcomes. Do not describe the preview as production-ready without operational, privacy, and regulatory review.
