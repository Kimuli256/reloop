# ReLoop — Second-Hand Marketplace

A full-stack marketplace for buying and selling pre-loved things: electronics, furniture, fashion, books, sports gear and toys.

> Deployed from the `production` branch (default).

## Stack

- **Next.js 15 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS**
- Server-side listing store (`src/lib/store.ts`) with Zod-validated API routes
- Vitest unit tests

## Features

- Browse listings with **search, category/condition/price filters, and sorting** (URL-driven, shareable)
- Listing **detail pages** with seller contact, safety tips, related items, and view counts
- **Sell form** (`/sell`) with full server-side Zod validation and inline field errors
- "Mark as sold" lifecycle on detail pages
- Mobile-responsive (390px → 1440px), semantic HTML, accessible controls

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Other commands

```bash
npm run build        # production build
npm start            # serve production build
npm run type-check   # tsc --noEmit
npm test             # vitest unit tests
```

## API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/listings?q&category&condition&maxPrice&sort` | Search/filter listings |
| POST | `/api/listings` | Create a listing (Zod-validated) |
| GET | `/api/listings/:id` | Fetch one listing (increments views) |
| POST | `/api/listings/:id` | Mark listing as sold |

## Structure

```
src/
  app/            # routes: /, /sell, /how-it-works, /listings/[slug], /api/*
  components/
    ui/           # reusable primitives (ListingCard)
    sections/     # feature components (SearchFilters, SellForm, SellerActions)
  lib/            # types, store, format helpers, validation
tests/            # Vitest unit tests
```
