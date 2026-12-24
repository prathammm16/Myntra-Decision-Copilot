# Myntra Pulse — Decision Assist MVP

A functional, mobile-first MVP demonstrating **AI-powered contextual decision intelligence** for wishlisted fashion products on Myntra.

---

## Problem Being Solved

Myntra users add products to their Wishlist but often fail to convert within 30 days. They are stuck in a decision loop — uncertain about:
- Whether the current price is a good deal
- Whether the preferred size is about to go out of stock
- Whether waiting for a sale is the right move

**Myntra Pulse solves this with Decision Assist** — an in-context recommendation engine that surfaces price trends, stock urgency, and promotional signals to help users confidently Buy Now, Wait, or Decide Soon.

---

## Core Feature: Decision Assist

Each wishlisted product receives a contextual recommendation:

| Recommendation | Trigger |
|---|---|
| **BUY NOW** | Price near 60-day low and/or critically low stock |
| **WAIT** | Price above baseline with stable stock and upcoming sale event |
| **DECIDE SOON** | Moderate stock decline with fair pricing |

The engine evaluates:
- Simulated 60-day price range baseline
- Size-level inventory count and velocity
- Upcoming promotional event schedule

---

## Main User Flow

```
Home
 → Category Browsing (9 categories × 10 products)
 → Product Detail Page (size selector, price, wishlist)
 → Wishlist ("Help Me Decide" button per item)
 → Decision Assist Sheet (BUY NOW / WAIT / DECIDE SOON)
 → Bag → Mock Checkout → Order Confirmation
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 6 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| State | React Context + localStorage |
| Routing | Client-side state machine (no URL routing) |
| Deployment | Vercel |

---

## Local Development

### Prerequisites

- Node.js 18+ 
- npm 9+

### Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd myntra-decision-copilot

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Environment Variables

**This MVP requires no environment variables.**

The application is entirely client-side:
- All product data is simulated and bundled at build time
- Decision logic runs in-browser
- State is persisted via `localStorage`
- Images are served from Unsplash CDN (no API key required)

No `.env` file is needed for local development or deployment.

---

## Build

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview
```

Build output is written to `dist/`. The build runs TypeScript type-checking (`tsc`) before bundling with Vite.

---

## Deployment on Vercel

### Option 1 — Vercel Dashboard (Recommended)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import the GitHub repository
4. Vercel will auto-detect the Vite framework
5. Leave all settings at defaults — `vercel.json` already configures the correct build
6. Click **Deploy**

**No environment variables need to be added in Vercel.**

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Build Settings (auto-configured via vercel.json)

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## Project Structure

```
src/
├── components/
│   ├── bag/           # Shopping bag and checkout
│   ├── decision/      # Decision Assist sheet and sub-cards
│   ├── feedback/      # Toast, EmptyState
│   ├── home/          # Home screen with category nav
│   ├── layout/        # MobileAppShell, Header, BottomNav, DesktopPanel
│   ├── product/       # ProductCard, ProductDetail, SizeSelector, Price
│   ├── profile/       # Profile screen
│   ├── watch/         # Watch Preferences modal
│   └── wishlist/      # Wishlist view and item cards
├── context/
│   └── AppStateContext.tsx   # Central state + navigation
├── data/
│   ├── products.ts           # 90 simulated products (9 categories × 10)
│   ├── initialWishlist.ts    # 5 demo wishlist items for evaluators
│   └── simulatedEvents.ts   # Upcoming promotional events
├── lib/
│   ├── decisionEngine.ts     # Core BUY NOW / WAIT / DECIDE SOON logic
│   ├── formatters.ts         # INR formatting, date utilities
│   └── storage.ts            # localStorage wrapper
└── types/
    ├── product.ts             # Product, Category, Size types
    ├── wishlist.ts            # WishlistItem, WatchPreferences
    ├── bag.ts                 # BagItem, BagSummary
    └── decision.ts            # DecisionResult, signals
```

---

## Demo Scenarios

The app ships with 5 pre-loaded wishlist items demonstrating different decision recommendations:

| Product | Brand | Recommendation |
|---|---|---|
| Printed Tiered Maxi Skirt | Fabindia | **BUY NOW** — Near 60-day lowest price |
| Pure Linen Mandarin Shirt | Highlander | **DECIDE SOON** — Declining stock in Size L |
| Oversized Graphic Tee | Roadster | **WAIT** — Payday Sale in 4 days |
| Floral A-Line Midi Dress | Anouk | **BUY NOW** — Critical stock + strong value |
| Mid-Rise Tapered Jeans | Levi's | **WAIT** — Price above 60-day baseline |

Use the **Desktop Context Panel** (visible on large screens) to jump directly to any scenario.

---

## Notes for Evaluators

- This is a **functional prototype**, not a production Myntra integration
- All data (prices, inventory, events) is simulated
- No real purchases are made — the checkout is mocked
- State resets on "Restore Demo State" button in the Desktop Panel or Wishlist
- Decision logic intentionally avoids monetary incentives (no coupons/cashback)


## Scope, safety, and contribution notes

A mobile-first fashion wishlist decision-assist prototype. Its documented product, price, inventory, and promotion data are simulated; it is not a live Myntra integration.

- Keep credentials and populated environment files out of version control.
- Verify third-party API, dataset, and asset terms independently.
- Review [SECURITY.md](SECURITY.md) before reporting a vulnerability.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes.

## Licence

Original repository code and documentation are licensed under the [MIT Licence](LICENSE). This does not relicense third-party dependencies, services, datasets, or assets.
