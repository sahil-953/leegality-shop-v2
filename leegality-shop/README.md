# ShopLens — Leegality Frontend Assessment

A polished e-commerce product explorer built with React, React Router, and the [DummyJSON](https://dummyjson.com) API.

## Live Demo
> Deploy via Netlify/Vercel (see below)

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm v9+

### Install & Run

```bash
npm install
npm start
```

Opens at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir build
```

For client-side routing on Netlify, create `public/_redirects`:
```
/* /index.html 200
```

---

## Features

### Product Listing Page
- Responsive product grid (auto-fill, 200px min columns)
- **Filters** — all work together (AND logic):
  - Category (fetched dynamically from `/products/categories`)
  - Price range (min/max with Apply button)
  - Brand (multi-select checkboxes, extracted from current results)
- Search bar (uses `/products/search`)
- Pagination (client-side on filtered results, 12 per page, resets on filter change)
- Loading skeleton cards
- Empty & error states

### Product Detail Page
- Image gallery with thumbnails
- Full product info: title, price, rating, description, brand, category, stock, SKU, warranty, shipping
- Customer reviews grid
- Discount badge & savings display
- Back navigation preserving filter state

### UX Highlights
- Filters persist when navigating to detail page and back
- Sticky sidebar and navbar
- Smooth hover transitions on cards
- Accessible (keyboard nav, aria-labels, focus rings)
- Mobile-responsive layout

---

## Architectural Decisions

### State Management — React Context
Used a single `FilterContext` to hold filter state, pagination, and search query. This keeps filter state alive across route changes without a heavy library like Redux.

### Custom Hooks — `useApi.js`
All data fetching is encapsulated in three hooks:
- `useProducts(filters, page, searchQuery)` — fetches all products (up to 200), then applies client-side filtering/pagination
- `useCategories()` — fetches category list once on mount
- `useProduct(id)` — fetches a single product for the detail page

**Why client-side filtering?** The DummyJSON API supports category filtering server-side, but brand and price filters aren't supported as query params. Fetching all 200 products and filtering locally gives consistent, combined filter behaviour.

### CSS Modules
Each component has a colocated `.module.css` file. This avoids global name collisions, keeps styles scoped, and requires zero build config.

### Routing
- `/` → Product Listing Page
- `/product/:id` → Product Detail Page

React Router v6 with `useNavigate(-1)` for back navigation.

---

## Assumptions Made

1. DummyJSON's `/products` endpoint returns up to 194 products at `limit=200`. All filtering is done client-side on this set.
2. Brand is extracted from the currently fetched product set, so brand options change when a category is selected — this is intentional and accurate.
3. "Cart" and "Wishlist" buttons are UI-only (no cart state); focus was on the assessment requirements.
4. The `_redirects` file for Netlify must be added if deploying there (SPA routing).

---

## Improvements Given More Time

| Area | Improvement |
|------|-------------|
| Performance | React Query or SWR for caching & deduplication |
| Filtering | Debounced price inputs (avoid waiting for Apply) |
| UX | Animated page transitions with Framer Motion |
| Accessibility | Skip-to-content link, better ARIA live regions |
| Testing | Jest + React Testing Library unit/integration tests |
| Cart | Full cart context with add/remove/quantity |
| URL sync | Serialize filters to URL params (`?category=laptops&min=100`) for shareable links |
| Images | Lazy loading with IntersectionObserver for performance |
| Error boundary | React error boundaries per page section |

---

## Tech Stack

| | |
|--|--|
| Framework | React 18 (functional components, hooks) |
| Routing | React Router v6 |
| Styling | CSS Modules + CSS custom properties (design tokens) |
| Fonts | Inter + Sora (Google Fonts) |
| API | DummyJSON REST API |
| Build | Create React App |
