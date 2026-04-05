# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Environment Variables

Copy `.env.local` and set:
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anonymous key
- `ADMIN_PASSWORD` — Admin dashboard password (default: `luxe2026`)

## Architecture

**LUXE** is a luxury fashion e-commerce app (Moroccan market, French language) built with Next.js App Router, Supabase (PostgreSQL), and Tailwind CSS 4.

### Data flow

- Server actions in [src/app/actions/](src/app/actions/) handle all DB operations (products, orders, auth). They fall back to mock data in [src/lib/data.ts](src/lib/data.ts) when Supabase is unreachable.
- Products and orders are stored in Supabase. Schema is in [database.sql](database.sql).
- Admin auth uses a simple cookie (`admin_session`) checked in [middleware.ts](middleware.ts). No Supabase auth — just a password compared against `ADMIN_PASSWORD`.

### Key directories

- [src/app/actions/](src/app/actions/) — Server actions: `product.ts`, `order.ts`, `auth.ts`
- [src/app/admin/](src/app/admin/) — Protected admin dashboard (orders + products CRUD, CSV export, KPIs)
- [src/app/product/[id]/](src/app/product/) — Dynamic product detail pages
- [src/components/](src/components/) — Client components (Navigation, ProductCard, CheckoutDrawer, etc.)
- [src/lib/supabase/](src/lib/supabase/) — `client.ts` (browser), `server.ts` (server-side), `database.types.ts` (generated types)

### Routing

Category pages (`/femme`, `/homme`, `/accessoires`, `/nouveautes`, `/promotions`) are static directories, each with a `page.tsx` that calls `getProducts(category)`. Info pages (`/livraison`, `/retours`, `/faq`, etc.) use [src/components/InfoLayout.tsx](src/components/InfoLayout.tsx).

### Styling

Tailwind CSS 4 with custom CSS variables (`--font-primary`, `--font-serif`, `--primary`, etc.) defined in [src/app/globals.css](src/app/globals.css). Animations are via Framer Motion. Use `cn()` from [src/lib/utils.ts](src/lib/utils.ts) for conditional classNames.

### Checkout

[src/components/CheckoutDrawer.tsx](src/components/CheckoutDrawer.tsx) is a sliding drawer with a React Hook Form checkout form. On submit it calls `createOrder()` and optionally opens a WhatsApp link.
