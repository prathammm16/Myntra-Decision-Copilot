# Master Implementation Plan: Myntra Decision Assist (Wishlist Conversion MVP)

---

## Implementation Objective

The objective of this project is to build a high-polish, functional, mobile-first Myntra-inspired MVP (Minimum Viable Product) that demonstrates the complete end-to-end user journey:

$$\text{Wishlist} \longrightarrow \text{Decision Assist} \longrightarrow \text{Buy Now / Wait / Decide Soon} \longrightarrow \text{Informed Action} \longrightarrow \text{Bag or Watch Preferences} \longrightarrow \text{Confirmation}$$

The goal is **not** to recreate the entire Myntra platform or back-office infrastructure. The goal is to build, validate, and publicly deploy the focused **Myntra Decision Assist** MVP that solves the "Postponement–Stockout Trap" by reducing decision uncertainty for deal-seeking fashion shoppers without monetary incentives.

---

## Phase 0 — Project Review and Preparation

### Objectives & Tasks
1. **Inspect Workspace**: Review the existing workspace structure and verify root directories and dependencies.
2. **Review Source Documents**: Deeply review:
   - [`CONTEXT.md`](file:///d:/PM%20Fellowship%20%28Projects%29/1_Grad_Project/2nd/myntra-decision-copilot/CONTEXT.md)
   - [`ARCHITECTURE.md`](file:///d:/PM%20Fellowship%20%28Projects%29/1_Grad_Project/2nd/myntra-decision-copilot/ARCHITECTURE.md)
   - [`Docs/problemStatement.txt`](file:///d:/PM%20Fellowship%20%28Projects%29/1_Grad_Project/2nd/myntra-decision-copilot/Docs/problemStatement.txt)
   - [`Docs/mvpRequirements.txt`](file:///d:/PM%20Fellowship%20%28Projects%29/1_Grad_Project/2nd/myntra-decision-copilot/Docs/mvpRequirements.txt)
3. **Confirm Stack & Framework**: Ensure the frontend stack (Next.js / React + TypeScript + Tailwind CSS) is cleanly configured without introducing unnecessary microservices or complex external databases.
4. **Preserve Foundation**: Ensure existing documentation and project guidelines are preserved as strict sources of truth.
5. **Verify Development Environment**: Verify local build and dev server readiness before implementing application code.

### Definition of Done
- Complete alignment on requirements, non-monetary constraints, and user flows.
- Clean development environment ready for component construction.

---

## Phase 1 — Application Foundation

### Objectives & Tasks
1. **Mobile App Shell (`MobileAppShell.tsx`)**:
   - Construct a mobile-first application frame.
   - On desktop screens ($\ge 768\text{px}$), center the interface inside a phone-style chassis with realistic status bar (`9:41`, Battery, WiFi), rounded bezels, and subtle drop shadow.
   - On mobile screens, expand naturally to 100% viewport width and height.
2. **Core Navigation Structure (`BottomNavigation.tsx`, `Header.tsx`)**:
   - Implement the 5-tab persistent bottom bar: `Home`, `Categories`, `Wishlist`, `Bag`, and `Profile`.
   - Implement top navigation header with Myntra logo, search trigger, and badge counters for Wishlist and Bag.
3. **Global Styling & Design System (`globals.css`)**:
   - Configure Myntra brand palette: Primary Coral/Pink (`#FF3E6C`), Deep Charcoal (`#282C3F`), Slate Grey (`#535766`), Off-White background (`#F5F5F6`), Clean White surface (`#FFFFFF`).
   - Configure modern typography, touch-friendly tap targets ($\ge 44\text{px}$), and smooth micro-animations.

### Definition of Done
- Responsive app shell is interactive and stable across desktop and mobile viewports.
- Bottom navigation switches active views instantly with proper icon states and badge counts.

---

## Phase 2 — Mock Data and Data Models

### Objectives & Tasks
1. **TypeScript Schemas (`types/`)**:
   - Define strict models for `Product`, `SizeOption`, `WishlistItem`, `DecisionResult`, `WatchPreferences`, and `BagItem`.
2. **Fashion Product Catalog (`data/products.ts`)**:
   - Create 6–8 realistic fashion products across high-interest categories:
     - Women's Floral A-Line Dress
     - Men's Slim Fit Linen Shirt
     - Oversized Streetwear Graphic T-Shirt
     - Women's Anarkali Kurta Set
     - Men's Distressed Tapered Jeans
     - Classic Retro White Sneakers
     - Structured Bomber Jacket
   - Include realistic attributes: High-res fashion images, current price, original MRP, discount %, star ratings, review counts, available sizes (`XS`, `S`, `M`, `L`, `XL`), and per-size stock counts.
3. **Pre-Seeded Wishlist Demonstration Items (`data/initialWishlist.ts`)**:
   - Seed the initial wishlist with 3 distinct demonstration products:
     - **Product 1 (Demonstrates `BUY NOW`)**: Price near 60-day low + Preferred size (M) has only 2 items left.
     - **Product 2 (Demonstrates `WAIT`)**: Stable stock across all sizes + Upcoming simulated Payday Sale in 4 days.
     - **Product 3 (Demonstrates `DECIDE SOON`)**: Wishlisted for 18 days + Stock steadily depleting on popular sizes.
4. **Simulated Event Data (`data/simulatedEvents.ts`)**:
   - Store mock promotional signals (e.g., "Myntra Payday Sale", "Weekend Brand Fest").

### Definition of Done
- Data models compile without type errors.
- Wishlist loads with the 3 distinct demonstration states pre-configured.

---

## Phase 3 — Core Shopping Experience

### Objectives & Tasks
1. **Home Screen (`HomeView.tsx`)**:
   - Display promotional banners, interactive category circles, and curated trending fashion feeds.
2. **Product Listing Page (`ProductListingView.tsx`)**:
   - Build a 2-column fashion catalog grid with brand headers, titles, price strikes, discount tags, and instant wishlist heart toggles.
3. **Product Detail Page (`ProductDetailView.tsx`)**:
   - High-resolution image gallery/carousel.
   - Detailed price breakdown and delivery timeline.
   - Interactive size selector displaying per-size stock alerts (`Only 2 left`, `In Stock`).
   - Sticky action bar featuring **"Wishlist"** and **"Add to Bag"** buttons.
4. **Interaction Wiring**:
   - Clicking any catalog card opens the corresponding PDP.
   - Toggling the heart icon adds/removes items from the global Wishlist state.
   - Selecting a size and tapping "Add to Bag" increments the cart count and adds the item.

### Definition of Done
- User can explore catalog, view PDP, toggle wishlist state, select sizes, and add products to Bag with instant visual feedback.

---

## Phase 4 — Wishlist Experience

### Objectives & Tasks
1. **Wishlist Grid (`WishlistView.tsx`, `WishlistItemCard.tsx`)**:
   - Render all saved items with brand, product title, current price, MRP, and selected size.
   - Provide direct item removal (cross icon) and move-to-bag shortcuts.
2. **Contextual Status Pills**:
   - Render subtle contextual badges on cards (e.g., `⚡ Low Stock in Size M`, `🏷️ Near Lowest Price`, `⏳ Sale Coming Soon`).
3. **Prominent Decision Assist Trigger (`DecisionAssistButton.tsx`)**:
   - Attach a high-visibility CTA to each wishlisted item: **"Help Me Decide"** / **"Why buy now?"**.
4. **Integrated Shopping Continuity**:
   - Ensure the wishlist feels deeply integrated into the core app rather than an isolated screen.

### Definition of Done
- Wishlist renders saved items, allows removals, displays contextual indicators, and launches the Decision Assist sheet on tap.

---

## Phase 5 — Decision Assist Engine

### Objectives & Tasks
1. **Deterministic Rule Engine (`lib/decisionEngine.ts`)**:
   - Implement transparent, explainable decision logic evaluating:
     - Current Price ($P_{\text{curr}}$) vs. 60-day Reference Range ($P_{\text{min}} - P_{\text{max}}$)
     - Size-specific stock availability ($S_{\text{count}}$) and depletion velocity
     - Upcoming promotional event proximity ($E_{\text{days}}$)
     - Dwell time in wishlist ($D_{\text{wishlist}}$)
2. **Recommendation Logic Rules**:
   - **`BUY NOW`**: Triggered when $P_{\text{curr}} \le P_{\text{min}} + 15\%$ AND size stock $\le 3$ items. (High Urgency).
   - **`WAIT`**: Triggered when stock $\ge 10$ items AND upcoming sale event $\le 5$ days. (Low Urgency).
   - **`DECIDE SOON`**: Triggered when $D_{\text{wishlist}} \ge 14$ days AND popular sizes are declining. (Medium Urgency).
3. **Explainability & Transparency**:
   - Generate structured, plain-language reasoning citing concrete figures (e.g., *"Current price ₹1,799 is ₹400 below typical average. Size M has only 2 items left."*).
   - Strict avoidance of fake urgency, opaque black-box AI claims, or manipulative countdowns.

### Definition of Done
- Decision engine produces deterministic, explainable recommendations for all test SKUs with zero runtime errors.

---

## Phase 6 — Decision Assist UI

### Objectives & Tasks
1. **Decision Sheet Container (`DecisionAssistPanel.tsx`)**:
   - Smooth animated bottom sheet / modal sliding over the wishlist.
2. **Visual Intelligence Modules**:
   - **Recommendation Banner (`RecommendationBadge.tsx`)**: High-contrast, color-coded recommendation pill (`BUY NOW` in Emerald Green, `WAIT` in Slate Blue, `DECIDE SOON` in Amber).
   - **Confidence Score (`ConfidenceIndicator.tsx`)**: AI Confidence badge (e.g., *High Confidence • 94% signal match*).
   - **Price Context Visualizer (`PriceContextCard.tsx`)**: Horizontal range bar comparing Current Price vs. 60-Day Low/High Range.
   - **Stock & Size Risk Card (`StockStatusCard.tsx`)**: Clear indicator of remaining units in the user's preferred size and stock depletion speed.
   - **Explainable Rationale (`RecommendationReason.tsx`)**: Bulleted summary explaining the exact trade-off between purchasing now vs. waiting.
3. **Action Footers**:
   - Prominent **"BUY NOW"** and **"I'LL WAIT"** action buttons.

### Definition of Done
- Users can view and understand the complete decision breakdown in less than 5 seconds without ambiguity.

---

## Phase 7 — Buy Now Flow

### Objectives & Tasks
1. **Size Validation & Selection (`SizeSelector.tsx`)**:
   - If a preferred size is already selected, pre-highlight it with its live stock status.
   - Allow seamless size changes with real-time stock feedback (disabling out-of-stock sizes).
2. **Add to Bag Execution**:
   - Tapping "Add to Bag" updates global bag state and increments bottom navigation bag counter.
   - Display a clean toast: *"Added to Bag successfully"*.
3. **Bag View & Checkout (`BagView.tsx`, `BagItem.tsx`, `BagSummary.tsx`)**:
   - Render cart items, selected sizes, quantities, delivery estimates, and price summary.
   - Provide a prominent **"Proceed to Buy"** button.
4. **Mock Checkout Confirmation (`ConfirmationState.tsx`)**:
   - Render an authentic order success screen (*"Prototype Order Placed — Wishlist Conversion Journey Complete"*).

### Definition of Done
- Evaluator can progress from Decision Assist `BUY NOW` $\rightarrow$ Size Select $\rightarrow$ Bag $\rightarrow$ Mock Checkout smoothly.

---

## Phase 8 — Wait and Watch Flow

### Objectives & Tasks
1. **Wait Trigger ("I'LL WAIT")**:
   - Transition smoothly to the Watch Preferences configuration sheet.
2. **Watch Preferences Checklist (`WatchPreferences.tsx`)**:
   - Present interactive, customizable tracking options:
     - `[x] Price Drops`: Alert if price drops below ₹X.
     - `[x] Preferred Size Availability`: Alert if size M runs out or restocks.
     - `[x] Upcoming Sale Events`: Alert 24h prior to Payday Sale.
3. **Save Watch Action (`WatchConfirmation.tsx`)**:
   - "Save My Watch" stores user preferences into the wishlist item state.
   - Render a reassuring confirmation banner: *"Watch Active — We'll track price & size changes for you"*.
   - Treat waiting as a positive, supported outcome that preserves user trust.

### Definition of Done
- Users can customize and save watch preferences with persistent confirmation in the wishlist.

---

## Phase 9 — State Management and Persistence

### Objectives & Tasks
1. **Unified State Context (`AppStateContext.tsx`)**:
   - Manage global state for `wishlist`, `bag`, `activeCategory`, `selectedProduct`, `activeDecisionProduct`, and `toastMessage`.
2. **Local Storage Synchronization (`lib/storage.ts`)**:
   - Automatically persist wishlist items, saved watch preferences, and bag items to `localStorage`.
   - Ensure session continuity across browser reloads.
3. **Defensive State Logic**:
   - Prevent duplicate bag items by incrementing quantities.
   - Synchronize wishlist removal actions across both PDP and Wishlist views.

### Definition of Done
- State persists across page refreshes; badge counts and item selections remain consistent across all screens.

---

## Phase 10 — Empty States and Error Handling

### Objectives & Tasks
1. **Empty State Handlers (`EmptyState.tsx`)**:
   - Render clean, friendly empty states with action triggers for:
     - Empty Wishlist $\rightarrow$ *"Your wishlist is empty — Explore Trending Styles"*.
     - Empty Bag $\rightarrow$ *"Your bag is empty — Check Saved Items"*.
     - Zero Search Results $\rightarrow$ *"No matching items found"*.
2. **Edge-Case Resilience**:
   - Handle out-of-stock sizes gracefully by disabling CTAs and offering size alternatives.
   - Handle invalid product IDs with fallback navigation to Home.
   - Implement storage fallback if `localStorage` is disabled.

### Definition of Done
- Application handles zero-states and edge cases gracefully without breaking layout or throwing uncaught exceptions.

---

## Phase 11 — UI Polish and Experience Quality

### Objectives & Tasks
1. **Visual Hierarchy & Micro-Interactions**:
   - Ensure typography, padding, and elevation match authentic Myntra mobile standards.
   - Add subtle hover/active states, smooth modal sheet animations, and animated heart toggles.
2. **Scannability & Accessibility**:
   - Format currency values cleanly with rupee symbol (`₹1,799`).
   - Ensure high contrast on recommendation badges and clear font sizes for mobile readability.
3. **Demo & Educational Disclaimer**:
   - Include a clean, non-intrusive header/footer tag: *"🎓 Academic PM Graduation MVP — Myntra Decision Assist Prototype"*.

### Definition of Done
- Interface feels like a production-ready mobile shopping experience with high visual polish.

---

## Phase 12 — Functional Testing & Verification

### Test Scenarios to Validate:
- **Scenario 1 (Buy Now Conversion Journey)**:
  `Home` $\rightarrow$ `Wishlist` $\rightarrow$ Tap "Help Me Decide" on Product 1 $\rightarrow$ Review `BUY NOW` recommendation $\rightarrow$ Select Size M $\rightarrow$ Tap "Add to Bag" $\rightarrow$ Open `Bag` $\rightarrow$ Tap "Proceed to Buy" $\rightarrow$ Verify mock checkout confirmation.
- **Scenario 2 (Wait & Watch Journey)**:
  `Wishlist` $\rightarrow$ Tap "Help Me Decide" on Product 2 $\rightarrow$ Review `WAIT` recommendation $\rightarrow$ Tap "I'll Wait" $\rightarrow$ Toggle Watch Preferences $\rightarrow$ Tap "Save My Watch" $\rightarrow$ Verify watch status in wishlist.
- **Scenario 3 (Decide Soon Journey)**:
  `Wishlist` $\rightarrow$ Tap "Help Me Decide" on Product 3 $\rightarrow$ Review `DECIDE SOON` recommendation $\rightarrow$ Review stock velocity warning.
- **Scenario 4 (Catalog & Wishlist Toggle Journey)**:
  `Home` $\rightarrow$ `Product Listing` $\rightarrow$ Open PDP $\rightarrow$ Toggle Wishlist Heart $\rightarrow$ Verify instant Wishlist badge update.

### Definition of Done
- All 4 end-to-end user journeys pass manual verification without errors or broken layouts.

---

## Phase 13 — Deployment Preparation

### Objectives & Tasks
1. **Codebase Hygiene**:
   - Remove unused test scripts and console logs.
   - Verify TypeScript compilation with zero type errors (`tsc --noEmit`).
   - Verify production build bundle (`npm run build`).
2. **Public Configuration**:
   - Ensure zero hardcoded secrets or mandatory external API keys.
   - Configure clean metadata, favicon, and SEO title (`Myntra Decision Assist — Wishlist Conversion MVP`).

### Definition of Done
- Production build succeeds locally with zero warnings or errors.

---

## Phase 14 — Public Deployment

### Objectives & Tasks
1. **Deploy to Vercel**:
   - Deploy build artifact directly to Vercel for public access.
2. **Live Production Smoke Testing**:
   - Open public URL on desktop (verify phone shell centering).
   - Open public URL on mobile (verify responsive full-bleed mobile experience).
   - Execute the 4 primary test scenarios on the live deployment.

### Definition of Done
- Publicly accessible, fast-loading URL suitable for graduation project submission.

---

## Final MVP Acceptance Criteria

The MVP is complete only when an evaluator can:
1. Open the public deployment URL without login, credentials, or API keys.
2. Experience a mobile-first Myntra-inspired shopping interface.
3. Navigate directly to the Wishlist with 1 tap.
4. Select a wishlisted product and trigger **"Help Me Decide"**.
5. Instantly understand the recommendation (`BUY NOW`, `WAIT`, `DECIDE SOON`) and clear supporting reasoning.
6. Evaluate simulated price benchmarks vs. size stockout risk.
7. Choose **BUY NOW** $\rightarrow$ select size $\rightarrow$ add to bag $\rightarrow$ complete mock checkout.
8. Choose **I'LL WAIT** $\rightarrow$ select watch preferences $\rightarrow$ save watch successfully.
9. Experience seamless state persistence across the entire session.

---

## Important Development Constraints

- **Never Pivot the Problem**: Stay strictly focused on reducing purchase postponement caused by decision uncertainty.
- **Strict Non-Monetary Rule**: Do not offer additional discounts, coupons, cashback, or price cuts.
- **Transparency**: Clearly treat price history, stock velocity, and event signals as simulated demonstration data.
- **Explainability**: Never display black-box AI outputs; always provide visible price and stock reasoning.
- **Working Prototype**: Prioritize a fully clickable, end-to-end user journey over unnecessary backend complexity.

---

## Implementation Sequence Summary

```
Phase 0: Documentation & Preparation
    │
    ▼
Phase 1: Application Foundation & Mobile Shell
    │
    ▼
Phase 2: Mock Data & TypeScript Models
    │
    ▼
Phase 3: Core Shopping Experience (Home, PDP, Catalog)
    │
    ▼
Phase 4: Wishlist Experience & Status Indicators
    │
    ▼
Phase 5: Deterministic Decision Engine
    │
    ▼
Phase 6: Decision Assist UI & Visual Context
    │
    ▼
Phase 7: Buy Now Conversion & Mock Checkout
    │
    ▼
Phase 8: Wait Flow & Watch Preferences
    │
    ▼
Phase 9: State Management & Session Persistence
    │
    ▼
Phase 10: Empty States & Error Handling
    │
    ▼
Phase 11: UI Polish & Design Refinement
    │
    ▼
Phase 12: Functional Testing & Verification
    │
    ▼
Phase 13: Deployment Preparation
    │
    ▼
Phase 14: Public Vercel Deployment
```
