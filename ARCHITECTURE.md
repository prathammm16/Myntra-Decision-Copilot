# Technical Architecture Document: Myntra Decision Assist (Wishlist Conversion MVP)

---

## 1. Architecture Overview

This project is architected as a lightweight, frontend-first, functional MVP (Minimum Viable Product) designed to run as an interactive mobile shopping prototype. It delivers a fast, responsive, and believable Myntra shopping experience without the operational overhead of backend microservices, real payment gateways, live inventory databases, or third-party authentication.

The architecture centers around a deterministic, client-side **Decision Engine** that evaluates simulated fashion product context (pricing baselines, size availability, stock velocity, and upcoming promotional signals) to produce explainable purchase-timing recommendations (`BUY NOW`, `WAIT`, or `DECIDE SOON`).

### High-Level Architecture & Execution Flow

```
┌────────────────────────────────────────────────────────┐
│               User Interface (UI Layer)                │
│   (Mobile App Shell, Screen Views, Interactive Modals) │
└──────────────────────────┬─────────────────────────────┘
                           │ Dispatches Actions / Events
                           ▼
┌────────────────────────────────────────────────────────┐
│           Client-Side State Management Layer           │
│   (Wishlist State, Bag State, Active Selections)       │
└──────────────────────────┬─────────────────────────────┘
                           │ Reads Context
                           ▼
┌────────────────────────────────────────────────────────┐
│         Simulated Product & Catalog Data Store         │
│   (Realistic Fashion SKUs, Historical Price Ranges)    │
└──────────────────────────┬─────────────────────────────┘
                           │ Evaluates Signals
                           ▼
┌────────────────────────────────────────────────────────┐
│             Decision Engine (Rule-Based AI)            │
│   (Price Benchmarking, Size Risk, Promotional Signals) │
└──────────────────────────┬─────────────────────────────┘
                           │ Returns Recommendation + Reasoning
                           ▼
┌────────────────────────────────────────────────────────┐
│             Recommendation Output & Context            │
│   (BUY NOW / WAIT / DECIDE SOON + Confidence + Signals)│
└──────────────────────────┬─────────────────────────────┘
                           │ Drives User Action
                           ▼
┌────────────────────────────────────────────────────────┐
│             User Action & Conversion Flow              │
│       ├── Path A: BUY NOW ──► Size Select ──► Bag      │
│       └── Path B: WAIT    ──► Watch Preferences        │
└────────────────────────────────────────────────────────┘
```

The application is bundled as a static/client-side web application fully optimized for instant public deployment on **Vercel** with zero backend infrastructure requirements.

---

## 2. Recommended Technology Architecture

To maximize development velocity, ensure type safety, provide instant responsiveness, and maintain high visual fidelity, the recommended technology stack is:

- **Frontend Framework**: **Next.js (App Router) or React 18+ with TypeScript**
  - Delivers fast rendering, zero-config routing, and clean component isolation.
  - Full TypeScript integration ensures robust data modeling and compile-time verification across decision rules and state schemas.
- **Styling Architecture**: **Tailwind CSS + Custom Design Tokens**
  - Enables rapid construction of high-polish Myntra-like design components.
  - Clean color palettes mimicking Myntra's brand aesthetic (Myntra Coral/Pink `#FF3E6C`, Deep Charcoal `#282C3F`, Soft Slate `#535766`, Light Neutral `#F5F5F6`).
  - Strict mobile-viewport encapsulation with fluid utility classes.
- **State Management**: **React Context API with custom hooks** (or lightweight **Zustand**)
  - Clean separation of UI state from business logic.
  - In-memory state with automatic `localStorage` synchronization to maintain session continuity during testing.
- **Component Architecture**: Modular, atomic UI components grouped by feature area (Layout, Product, Wishlist, Decision Assist, Bag, Watch).
- **Routing & Navigation**: Client-side tabbed view router within a unified mobile shell container for instantaneous transitions and app-like ergonomics.
- **Data Layer**: Local, statically typed JSON datasets representing realistic fashion apparel, footwear, and accessories.
- **Deployment Strategy**: Automated continuous deployment via **Vercel**, requiring no external environment variables, database connections, or API credentials for evaluators.

---

## 3. Application Structure

The codebase follows a clean, modular structure:

```
myntra-decision-copilot/
├── app/                        # Next.js App Router root / Main entry
│   ├── layout.tsx              # Root HTML layout and font definitions
│   ├── page.tsx                # Main application wrapper with Desktop Frame
│   └── globals.css             # Tailwind base layers and custom utility styles
├── components/                 # Reusable UI component library
│   ├── layout/                 # Shell and navigation components
│   │   ├── MobileAppShell.tsx  # Realistic mobile device wrapper (viewport frame)
│   │   ├── Header.tsx          # Myntra-branded top bar with back & search buttons
│   │   └── BottomNavigation.tsx# 5-tab persistent bottom bar (Home, Categories, Wishlist, Bag, Profile)
│   ├── product/                # Product browsing and detail components
│   │   ├── ProductCard.tsx     # Catalog grid item with discount and wishlist trigger
│   │   ├── ProductImageGallery.tsx # Image slider/thumbnails
│   │   ├── ProductPrice.tsx    # Current price, strike-through, and discount badge
│   │   ├── SizeSelector.tsx    # Interactive size chips with stock status indicators
│   │   └── WishlistButton.tsx  # Animated heart icon toggle
│   ├── wishlist/               # Wishlist specific components
│   │   ├── WishlistGrid.tsx    # Grid/list of wishlisted items
│   │   ├── WishlistItemCard.tsx# Wishlist card with Decision Assist status pill
│   │   └── DecisionAssistButton.tsx # Prominent "Help Me Decide" trigger CTA
│   ├── decision/               # Core Decision Assist feature components
│   │   ├── DecisionAssistPanel.tsx # Bottom-sheet / modal decision container
│   │   ├── RecommendationBadge.tsx # High-contrast BUY NOW / WAIT / DECIDE SOON pill
│   │   ├── PriceContextCard.tsx    # Price benchmark visualizer (Current vs. 60-day range)
│   │   ├── StockStatusCard.tsx     # Size-specific stock urgency and inventory velocity
│   │   ├── RecommendationReason.tsx# Explainable rationale breakdown
│   │   └── ConfidenceIndicator.tsx # AI confidence meter (High / Medium)
│   ├── watch/                  # Wait and watch preference components
│   │   ├── WatchPreferences.tsx    # Interactive notification preference checklist
│   │   └── WatchConfirmation.tsx   # Success state confirmation banner
│   ├── bag/                    # Shopping cart / bag components
│   │   ├── BagItem.tsx         # Added product card with selected size & quantity
│   │   ├── BagSummary.tsx      # Price breakdown (Total, Delivery, Convenience)
│   │   └── CheckoutButton.tsx  # "Proceed to Buy" CTA triggering mock purchase
│   └── feedback/               # Generic feedback and state indicators
│       ├── Toast.tsx           # Temporary action toast messages
│       ├── ConfirmationState.tsx # Mock purchase / watch saved modal
│       └── EmptyState.tsx      # Clean zero-state fallback for empty wishlist/bag
├── context/                    # State management layer
│   ├── AppStateContext.tsx     # Unified React Context provider for Wishlist, Bag, and Selections
│   └── useAppState.ts          # Custom hook exposing state actions and selectors
├── data/                       # Simulated mock datasets
│   ├── products.ts             # 8+ realistic fashion products across multiple categories
│   ├── initialWishlist.ts      # Seeded wishlist items demonstrating distinct decision cases
│   └── simulatedEvents.ts      # Upcoming promotional events data (Payday Sale, Brand Day)
├── lib/                        # Decision logic and helper utilities
│   ├── decisionEngine.ts       # Deterministic rule-based decision evaluation logic
│   ├── formatters.ts           # Currency (₹), date, and percentage formatting helpers
│   └── storage.ts              # LocalStorage read/write wrapper with error tolerance
├── types/                      # TypeScript type definitions and data contracts
│   ├── product.ts              # Product, Size, Stock status schemas
│   ├── wishlist.ts             # Wishlist item and watch preference schemas
│   ├── decision.ts             # Decision inputs, outputs, and reason codes
│   └── bag.ts                  # Cart/Bag item schemas
├── public/                     # Static assets (favicons, demo product images, icons)
│   └── images/
├── CONTEXT.md                  # Master project context and PM requirements
├── ARCHITECTURE.md             # This document (Technical Architecture)
└── README.md                   # Setup, evaluation guide, and deployment notes
```

---

## 4. Screen Architecture

The application comprises 8 primary screen views rendered within the mobile shell:

```
[Screen 1: Home] ──► [Screen 2: Product Listing] ──► [Screen 3: Product Detail]
       │                                                      │
       │                                             (Add to Wishlist)
       │                                                      │
       └────────────────────┐ ┌───────────────────────────────┘
                            ▼ ▼
                   [Screen 4: Wishlist]
                            │
                  (Click "Help Me Decide")
                            │
                            ▼
               [Screen 5: Decision Assist]
                 ├── Current Price Context
                 ├── Stock Urgency
                 └── Clear Recommendation
                 │                     │
      (Select "I'll Wait")    (Select "Buy Now")
                 │                     │
                 ▼                     ▼
     [Screen 6: Watch Prefs]   [Screen 7: Bag]
                 │                     │
                 ▼                     ▼
     [Confirmation Banner]    [Screen 8: Mock Checkout]
```

### Screen Responsibilities & Transitions

1. **Home Screen (`Home`)**:
   - Header with Myntra branding, search preview, promo banner slider, category navigation circles, and trending fashion carousels.
   - Entry point into product discovery and direct 1-tap navigation to Wishlist.
2. **Product Listing Page (`ProductListing`)**:
   - Category-filtered grid displaying fashion products with brand names, titles, discount pricing, ratings, and instant wishlist heart toggles.
3. **Product Detail Page (`ProductDetail`)**:
   - Full-bleed image carousel, pricing summary, interactive size selection chips with stock badges, delivery estimates, "Add to Bag", and "Wishlist" action bar.
4. **Wishlist Screen (`Wishlist`)** *(Core Feature Entry)*:
   - Displays saved products with pre-populated demo states (`BUY NOW`, `WAIT`, `DECIDE SOON`).
   - Each card highlights the current price, selected size, and a prominent **"Help Me Decide"** button.
5. **Decision Assist Screen / Sheet (`DecisionAssist`)** *(Core Decision Hub)*:
   - Opens smoothly as a bottom sheet / modal.
   - Renders the AI recommendation badge, confidence score, price reference range chart, size-specific inventory risk, and plain-language reasoning.
   - Provides primary CTAs: **"BUY NOW"** and **"I'LL WAIT"**.
6. **Watch Preferences View (`WatchPreferences`)**:
   - Triggered when clicking "I'LL WAIT".
   - Enables users to configure watch triggers: `[x] Price drops`, `[x] Size restocks`, `[x] Upcoming sale alerts`.
   - Saves preferences and displays a reassuring "Watch Active" state.
7. **Bag Screen (`Bag`)**:
   - Displays items added for purchase, selected sizes, quantities, delivery estimates, price breakdowns, and order total.
8. **Mock Checkout Confirmation Screen (`MockCheckout`)**:
   - Triggered by clicking "Proceed to Buy".
   - Displays a celebratory, non-transactional order summary proving the complete conversion flow from wishlist to purchase intent.

---

## 5. Component Architecture

Components are strictly scoped, reusable, and decoupled from raw data sources:

```
MobileAppShell
├── Header
├── ActiveScreenView
│   ├── HomeView (ProductCard, BannerCarousel)
│   ├── ProductListingView (FilterBar, ProductCard)
│   ├── ProductDetailView (ProductImageGallery, ProductPrice, SizeSelector, WishlistButton)
│   ├── WishlistView (WishlistItemCard, DecisionAssistButton)
│   ├── BagView (BagItem, BagSummary, CheckoutButton)
│   └── ProfileView (Simulated user metadata)
├── DecisionAssistPanel (Modal/Bottom Sheet)
│   ├── RecommendationBadge
│   ├── ConfidenceIndicator
│   ├── PriceContextCard
│   ├── StockStatusCard
│   ├── RecommendationReason
│   └── ActionButtons (BuyNowCTA, IllWaitCTA)
├── WatchPreferencesModal
│   ├── CheckboxGroup
│   └── SaveWatchButton
├── BottomNavigation (Home, Categories, Wishlist, Bag, Profile)
└── FeedbackOverlay (Toast, ConfirmationModal)
```

---

## 6. Data Architecture

The MVP utilizes realistic, strongly-typed TypeScript models:

### 6.1 Product Schema (`types/product.ts`)
```typescript
export interface SizeOption {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  inventoryCount: number; // e.g. 2
  status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK'; // LOW_STOCK = <= 3 items
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Men' | 'Women' | 'Footwear' | 'Ethnic' | 'Western';
  images: string[];
  currentPrice: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  sizes: SizeOption[];
  description: string;
  fabric?: string;
  deliveryEstimateDays: number;
}
```

### 6.2 Wishlist Item Schema (`types/wishlist.ts`)
```typescript
export interface WatchPreferences {
  trackPrice: boolean;
  trackSizeAvailability: boolean;
  trackSaleEvents: boolean;
  enabled: boolean;
  savedAt?: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string; // ISO date string
  preferredSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  watchPreferences?: WatchPreferences;
}
```

### 6.3 Decision Data & Engine Schema (`types/decision.ts`)
```typescript
export type RecommendationType = 'BUY_NOW' | 'WAIT' | 'DECIDE_SOON';
export type UrgencyLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type ConfidenceLevel = 'HIGH' | 'MEDIUM';

export interface PriceReferenceRange {
  minPrice: number;
  maxPrice: number;
  typicalAverage: number;
  currentPositionPercent: number; // 0 = at lowest historical, 100 = at peak
}

export interface StockRiskSignal {
  level: UrgencyLevel;
  sizeAvailable: boolean;
  itemsRemainingInSize: number;
  depletionVelocity: 'RAPID' | 'STEADY' | 'STABLE';
}

export interface SaleEventSignal {
  hasUpcomingEvent: boolean;
  eventName?: string;
  expectedDate?: string;
  projectedDiscountLikelihood: 'HIGH' | 'MODERATE' | 'UNLIKELY';
}

export interface DecisionResult {
  productId: string;
  recommendation: RecommendationType;
  confidence: ConfidenceLevel;
  urgency: UrgencyLevel;
  headline: string;
  explanation: string;
  supportingReasons: string[];
  priceContext: PriceReferenceRange;
  stockRisk: StockRiskSignal;
  saleEvent: SaleEventSignal;
  daysInWishlist: number;
}
```

### 6.4 Bag Item Schema (`types/bag.ts`)
```typescript
export interface BagItem {
  productId: string;
  selectedSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  quantity: number;
  addedAt: string;
}
```

---

## 7. Decision Engine Architecture

The decision engine is a pure, deterministic TypeScript module located in `lib/decisionEngine.ts`. It takes contextual parameters and returns an explainable recommendation.

```
┌────────────────────────────────────────────────────────┐
│                     ENGINE INPUTS                      │
│  - Current Price (P_curr)                              │
│  - Reference Price Range (P_min - P_max)               │
│  - Preferred Size Stock Level & Depletion Velocity     │
│  - Upcoming Promotional / Sale Event Window            │
│  - Days Elapsed in Wishlist                            │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                   EVALUATION MATRIX                    │
│                                                        │
│  RULE 1: [Price <= (P_min + 15%)] AND [Size <= 3 items]│
│          ──► BUY_NOW (Urgency: HIGH)                   │
│                                                        │
│  RULE 2: [Stock >= 10 items] AND [Sale within 5 days]  │
│          ──► WAIT (Urgency: LOW)                       │
│                                                        │
│  RULE 3: [Days in Wishlist > 14] AND [Size <= 3 items] │
│          ──► DECIDE_SOON (Urgency: MEDIUM)             │
│                                                        │
│  RULE 4: Default fallback contextual balancing         │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                     ENGINE OUTPUT                      │
│  - Recommendation: BUY_NOW | WAIT | DECIDE_SOON        │
│  - Confidence: HIGH | MEDIUM                           │
│  - Urgency: HIGH | MEDIUM | LOW                        │
│  - Plain-language explanation + 3 bullet points        │
└────────────────────────────────────────────────────────┘
```

### Engine Transparency Guarantee
1. **Deterministic Logic**: No stochastic LLM calls or hidden probabilities that could produce hallucinated numbers during an evaluator walkthrough.
2. **Context-Driven Reasoning**: The explanation string always cites the exact price difference and size quantity to reinforce user trust.
3. **Non-Manipulative Balance**: If conditions favor waiting, the engine honestly advises `WAIT` and encourages setting a watch preference.

---

## 8. State Management Architecture

Application state is managed globally through a unified React Context (`AppStateContext`) backed by `localStorage` persistence.

```typescript
interface AppState {
  currentScreen: 'home' | 'listing' | 'detail' | 'wishlist' | 'bag' | 'profile';
  selectedProductId: string | null;
  activeCategory: string | null;
  wishlist: WishlistItem[];
  bag: BagItem[];
  activeDecisionProductId: string | null; // Product open in Decision Assist sheet
  isDecisionSheetOpen: boolean;
  toastMessage: string | null;
}
```

### State Transitions & Data Flow

```
[User Action: Toggle Wishlist]
  └──> AppState.wishlist updated (Add/Remove)
        └──> Synchronize to localStorage
              └──> Wishlist badge counter updates in BottomNavigation

[User Action: Open "Help Me Decide"]
  └──> AppState.activeDecisionProductId = id
        └──> AppState.isDecisionSheetOpen = true
              └──> DecisionEngine evaluates product and returns DecisionResult

[User Action: "BUY NOW" -> Select Size -> "Add to Bag"]
  └──> AppState.bag updated with { productId, selectedSize, quantity: 1 }
        └──> AppState.isDecisionSheetOpen = false
              └──> Toast: "Added to Bag" + Bag badge counter incremented

[User Action: "I'LL WAIT" -> Save Watch Preferences]
  └──> WishlistItem.watchPreferences updated with selected options
        └──> Toast: "Watch active for price drops & restocks"
              └──> AppState.isDecisionSheetOpen = false
```

---

## 9. Navigation Architecture

Navigation is optimized for single-thumb mobile accessibility:

- **Bottom Navigation Bar (5 Tabs)**:
  - `Home`: Main shopping feed.
  - `Categories`: Catalog browser.
  - `Wishlist` *(Direct 1-tap access with active item count badge)*.
  - `Bag` *(Direct 1-tap access with cart item count badge)*.
  - `Profile`: User settings and prototype info banner.
- **Hierarchical Back Stack**: Standard back button in the header allows returning to previous screens cleanly.
- **Contextual Overlays**: Decision Assist and Watch Preferences open as smooth bottom-sheet modals over the Wishlist screen without tearing down the underlying view.

---

## 10. Responsive Architecture & Mobile Viewport Shell

The MVP is designed **strictly mobile-first**:

- **Desktop Viewport**: On desktop screens ($\ge 768\text{px}$), the application is rendered inside a centered mobile phone chassis (standard `390px` $\times$ `844px` aspect ratio) with an authentic phone bezel, status bar (time, battery, WiFi), and subtle drop shadow.
- **Mobile Viewport**: On mobile browsers, the frame expands gracefully to fill $100\%$ of the screen width and height for a native-like app experience.
- **Touch Target Compliance**: All interactive buttons, size selector chips, and heart toggles adhere to standard minimum touch target guidelines ($\ge 44\text{px} \times 44\text{px}$).

```
┌────────────────────────────────────────────────────────┐
│  Desktop Browser Window (Clean neutral background)    │
│                                                        │
│            ┌─────────────────────────────┐             │
│            │  Mobile Phone Frame         │             │
│            │  ┌───────────────────────┐  │             │
│            │  │ Status Bar (9:41, 5G) │  │             │
│            │  ├───────────────────────┤  │             │
│            │  │ Header / Search       │  │             │
│            │  ├───────────────────────┤  │             │
│            │  │                       │  │             │
│            │  │ Active Screen Content │  │             │
│            │  │                       │  │             │
│            │  ├───────────────────────┤  │             │
│            │  │ Bottom Navigation     │  │             │
│            │  └───────────────────────┘  │             │
│            └─────────────────────────────┘             │
└────────────────────────────────────────────────────────┘
```

---

## 11. Deployment Architecture

The application is architected for zero-friction deployment on **Vercel**:

```
Developer / Git Repository
          │
          ▼ (Git Push)
Vercel Automated Build (Next.js / Vite Static Export)
          │
          ▼
Global Edge CDN Distribution
          │
          ▼
Client Browser (Evaluator / User)
  - Instant loading (< 1 second)
  - Zero login required
  - Zero API keys or tokens required
  - Complete state persistence during session
```

---

## 12. End-to-End Data Flow Scenarios

### Flow A: Wishlist Decision Assist
1. User navigates to Wishlist.
2. Selects an item (e.g., *Floral Printed A-Line Dress*).
3. Clicks **"Help Me Decide"**.
4. Context is passed to `decisionEngine.evaluate(product, wishlistItem)`.
5. Recommendation and reasoning are rendered in the bottom sheet.

### Flow B: Buy Now Conversion
1. User reviews `BUY NOW` recommendation (highlighting limited stock in size M and near-lowest price).
2. Clicks **"BUY NOW"**.
3. Confirms preferred size (M).
4. Clicks **"Add to Bag"**.
5. Bag state updates; user opens Bag and clicks **"Proceed to Buy"**.
6. Mock checkout completes with order confirmation.

### Flow C: Wait & Watch Preference
1. User reviews `WAIT` recommendation (highlighting healthy stock and upcoming Payday Sale).
2. Clicks **"I'LL WAIT"**.
3. Selects watch preferences (`Price drops`, `Sale alerts`).
4. Clicks **"Save My Watch"**.
5. System displays saved watch confirmation banner; user retains confidence without regret.

---

## 13. Error and Empty States Handling

The architecture includes defensive UI states for edge handling:
- **Empty Wishlist**: Visual empty state with quick link back to "Explore Catalog".
- **Empty Bag**: Clean cart-empty graphic with "Start Shopping" action.
- **Out-of-Stock Size**: Size chips disable unavailable sizes and surface alert banners.
- **Duplicate Bag Additions**: Automatically increments quantity rather than creating duplicate entries.
- **Storage Fallback**: Gracefully falls back to in-memory state if `localStorage` is disabled or blocked in private browsing mode.

*(Detailed behavioral edge-case matrices are documented in `EDGE_CASES.md`)*.

---

## 14. Architecture Principles

1. **Lightweight & Frontend-First**: Zero backend bloat; all logic runs securely and instantly in the client.
2. **Deterministic & Explainable**: No opaque "magic" AI; every recommendation clearly explains *why*.
3. **Zero Monetary Incentives**: Solutions focus on decision clarity, not artificial discounts.
4. **Anti-Dark Pattern**: "Wait" is a supported, valued action with real utility (Watch Preferences).
5. **High Visual Polish**: Follows authentic Myntra design conventions to maintain prototype credibility.
6. **Deploy-Ready**: Optimized for public Vercel hosting with zero friction for PM evaluators.

---

## 15. Final Architecture Summary

This MVP is a mobile-first, frontend-focused interactive prototype that uses simulated product data and an explainable decision engine to help deal-seeking Myntra wishlist users decide whether to buy now, wait, or decide soon.

The architecture supports the complete journey from **Wishlist $\rightarrow$ Decision Assist $\rightarrow$ Informed Action $\rightarrow$ Bag / Watch Preferences**, while remaining simple, robust, and deployable as a public MVP on Vercel.
