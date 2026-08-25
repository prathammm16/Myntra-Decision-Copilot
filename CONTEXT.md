# Master Project Context: Myntra Decision Assist (Wishlist Conversion MVP)

---

## Project Overview

This project is a functional, user-facing MVP (Minimum Viable Product) and deployed interactive prototype developed for a Product Management graduation project. The initiative focuses directly on improving Myntra's **30-Day Wishlist-to-Purchase Conversion**.

### Distinction from the AI Discovery Engine
- **AI Discovery Engine (Pre-MVP / Opportunity Discovery Tool)**: An analytical system that synthesized and analyzed 1,123+ public user reviews, ratings, and discussions across Google Play Store, Apple App Store, and Reddit to surface, quantify, and prioritize user friction points across the Myntra shopping funnel. The top-ranking identified opportunity was **"Dynamic Price & Promotional Timing Transparency"** (Prioritization Score: 87.8 / 100).
- **Myntra Decision Assist (This Project / Deployed MVP)**: The functional, user-facing mobile shopping prototype that solves this validated opportunity. It brings proactive, explainable contextual decision support directly to the Myntra wishlist and shopping journey.

---

## Business Goal

### Primary Business Goal
**Increase the percentage of users who purchase at least one item from their wishlist within 30 days of adding it.**

### Core Metric
- **30-Day Wishlist-to-Purchase Conversion**: $\frac{\text{Users who purchase } \ge 1 \text{ wishlisted product within 30 days}}{\text{Users who add } \ge 1 \text{ product to their wishlist}} \times 100$

### Non-Monetary Constraint
The solution **must not use monetary incentives** such as additional direct discounts, artificial markdowns, cashback schemes, coupon giveaways, or margin-eroding price reductions. Conversion gains must be achieved purely through decision clarity, contextual transparency, and confidence-building product design.

---

## Research Context

Synthesized from the AI Discovery Engine analysis (1,123 data points) and primary qualitative research with active Myntra wishlist shoppers:

- **Key Research Insights**:
  - **4 out of 5** eligible participants cited high price or waiting for a promotional sale as their primary reason for not buying wishlisted items immediately.
  - **60%** specifically reported actively waiting for an anticipated price drop or sale event.
  - High-intent users genuinely love the products they save, but experience high friction deciding *when* to execute the purchase.
  - Users are chronically uncertain about whether the current price is fair, whether a weekend/payday sale or coupon event is imminent, or if a better promotional window is around the corner.
  - While waiting indefinitely for a theoretical discount, users face the **Postponement–Stockout Trap**: popular sizes or variants run out of stock, leading to abandoned intent and zero conversion.

```
SAVE PRODUCT ──► LIKE PRODUCT ──► WAIT FOR SALE / PRICE DROP ──► POSTPONE PURCHASE ──► SIZE GOES OUT OF STOCK ──► NO PURCHASE
```

- **The Core Insight**: This is fundamentally a **decision-confidence problem**, not simply a discount problem. Users lack the contextual intelligence needed to evaluate the trade-off between buying today versus waiting for tomorrow.

---

## Target User

### Primary Segment
**Deal-Seeking and Sale-Driven Myntra Shoppers**

### User Profile & Behavioral Traits:
- Frequently browse fashion catalogs and actively save items to their wishlist.
- Possess genuine purchase intent (not just casual window shopping).
- Highly price-conscious and value-driven.
- Habitually wait for payday, weekend promotional events, major sales (e.g., EORS), or price drops.
- Repeatedly revisit their wishlist to monitor price tags and product availability.
- Regularly face disappointment when preferred sizes/variants go out of stock during the waiting period.
- Use the wishlist simultaneously as a consideration bucket, a bookmarking tool, and a postponement holding area.

---

## Core Problem

Wishlist users with genuine purchase intent lack enough contextual information to confidently decide whether to purchase a saved product now or wait.

### The Two Competing Risks
1. **The Price Risk (Buying Now)**: Buying immediately might mean missing a potentially lower price, upcoming promotional event, or sale discount.
2. **The Availability Risk (Waiting)**: Waiting for a hypothetical discount introduces the high probability that their preferred size, color variant, or the entire inventory becomes completely unavailable / out of stock.

### The Flaw in Existing Experiences
Current ecommerce wishlists act as **passive bookmarking buckets**. They store items statically without offering any guidance, signals, or decision intelligence on whether waiting is advantageous or risky, trapping users in perpetual hesitation and postponement.

---

## Product Hypothesis

> **Hypothesis**: If Myntra provides contextual decision support for wishlisted products — leveraging price context, promotional timing signals, size-specific availability, stock risk, and a clear, transparent recommendation — then high-intent, deal-seeking users will make faster and more confident purchase decisions without requiring monetary incentives.

### Expected Behavioral Shift

$$\text{Wishlist} \longrightarrow \text{Uncertainty} \longrightarrow \text{Decision Assist} \longrightarrow \text{Confident Decision} \longrightarrow \text{Add to Bag} \longrightarrow \text{Purchase Intent}$$

---

## MVP Solution: Myntra Decision Assist

**Myntra Decision Assist** transforms the passive wishlist into an active decision-support hub. For any wishlisted item, users can access transparent, AI-driven guidance that answers: *"Should I buy this now or should I wait?"*

### Core Recommendation Types:
1. **BUY NOW**: Recommended when the current price is near its historical/recent lower bound and the user's preferred size has limited stock or high depletion risk.
2. **WAIT**: Recommended when inventory and size availability are healthy and an upcoming promotional event or sale is anticipated.
3. **DECIDE SOON**: Recommended when an item has lingered in the wishlist, stock is steadily declining across popular sizes, and waiting further poses high stockout risk.

### Core Principles of the Assistant:
- **Transparent Reasoning**: Every recommendation must be paired with clear, human-readable explanations (no black-box or arbitrary labels).
- **Zero Pressure / No Manipulation**: The assistant does not push false urgency or force sales. Both buying now and waiting are treated as completely valid, supported outcomes.
- **Dedicated Watch Preferences (Wait Flow)**: For users who choose to wait, the system enables them to set custom watch preferences for:
  - Price changes
  - Preferred size availability / restocks
  - Upcoming sale events and promotional windows

---

## MVP Experience & User Journey

The prototype delivers a realistic, responsive, Myntra-inspired mobile shopping experience rendered inside a centered mobile viewport on desktop.

```
[Home Screen]
     │
     ▼
[Product Listing / Catalog]
     │
     ▼
[Product Detail Page (PDP)] ──► [Add to Wishlist]
     │                                │
     └────────────────────────────────┘
                     │
                     ▼
             [Wishlist Screen]
                     │
         ("Help Me Decide" CTA)
                     │
                     ▼
          [Decision Assist Screen]
             ├── Current Price Context
             ├── Recent/Reference Price Range
             ├── Size Availability & Stock Urgency
             ├── AI Recommendation & Clear Reasoning
             │
             ├──► [I'LL WAIT] ──► [Save Watch Preferences] ──► [Confirmation]
             │
             └──► [BUY NOW]
                     │
                     ▼
             [Size Selection]
                     │
                     ▼
             [Add to Bag]
                     │
                     ▼
                [Bag Screen]
                     │
                     ▼
          [Proceed to Buy (Mock)]
```

*Note: The MVP is intentionally focused on the wishlist-to-purchase decision loop and does not attempt to replicate the entire Myntra ecosystem.*

---

## Core MVP Capabilities

1. **Browse Catalog**: Explore realistic fashion products across multiple categories.
2. **Product Detail View**: View high-resolution imagery, pricing details, discount badges, size options, and delivery info.
3. **Wishlist Management**: Add, view, and toggle items in the user's wishlist.
4. **Pre-populated Demo State**: Seeded default wishlist items illustrating distinct decision states (`BUY NOW`, `WAIT`, `DECIDE SOON`).
5. **Decision Assist Trigger**: Clear entry points ("Help Me Decide" / "Why buy now?") on wishlisted items.
6. **AI Decision Assist Screen/Modal**:
   - Clear recommendation badge (`BUY NOW`, `WAIT`, `DECIDE SOON`).
   - Confidence indicator (e.g., High / Medium).
   - Plain-language explanation of the trade-off.
   - Current price vs. recent reference price range indicator.
   - Size-specific stock level and urgency status.
7. **Actionable Decision Paths**:
   - **Buy Now Path**: Seamless size confirmation $\rightarrow$ Add to Bag $\rightarrow$ Success toast / confirmation.
   - **Wait Path**: Preference checklist (Price drops, Size availability, Sale alerts) $\rightarrow$ "Save My Watch" $\rightarrow$ Confirmation.
8. **Interactive Bag / Cart**: Real-time bag count badge, selected size/quantity display, price summary, and delivery info.
9. **Mock Checkout Completion**: "Proceed to Buy" action completing the simulated purchase journey.
10. **State Management**: Session-persistent wishlist state, bag state, watch preferences, and badge counts.

---

## Decision Engine Context

The MVP uses deterministic, explainable rule logic backed by realistic simulated fashion product datasets (no live Myntra production APIs or external keys required).

### Input Signals Evaluated:
- **Current Price ($P_{\text{curr}}$)**
- **Recent / Reference Price Range ($P_{\text{min}} - P_{\text{max}}$)**
- **Preferred Size Availability** (e.g., Available, Only 2 left, Limited availability)
- **Stock Depletion Velocity & Overall Inventory Status**
- **Upcoming Promotional / Sale Signals** (e.g., Weekend Brand Fest in 3 days, No major sale expected)
- **Wishlist Dwell Time** (Days elapsed since saving item)

### Rule Logic Matrix Examples:

| Scenario | Conditions | Recommendation | Stock Urgency | System Reasoning Example |
| :--- | :--- | :--- | :--- | :--- |
| **Case A** | $P_{\text{curr}}$ is near $P_{\text{min}}$ + Preferred size is in limited stock | **BUY NOW** | High | *"The current price (₹1,799) is near the lowest 60-day price (₹1,699–₹2,199). Size M has only 2 items left in stock. Waiting risks size stockout."* |
| **Case B** | Stock is healthy across all sizes + Upcoming sale event detected within 5 days | **WAIT** | Low | *"Stock is healthy across all sizes, and Myntra Payday Sale starts in 4 days. You are likely to find a better deal by waiting."* |
| **Case C** | Item in wishlist $>14$ days + Stock steadily dropping on popular sizes | **DECIDE SOON** | Medium | *"This item has been saved for 18 days. Size L has entered limited stock. If you plan to buy, decide soon before your size runs out."* |

---

## UX Principles

- **Mobile-First Realism**: Tailored for mobile ergonomics, touch targets, and visual hierarchy.
- **Helpful, Never Manipulative**: Provides objective trade-off clarity rather than high-pressure conversion tactics.
- **Explainable by Design**: Every AI insight is backed by visible context (price benchmarks, stock status).
- **Anti-Dark Patterns**: No fake countdown timers, fake stock alerts, or forced checkout funnels.
- **Empowered Decision Making**: Buying and waiting are both first-class, supported outcomes.
- **Reduced Cognitive Load**: Clear visual badges, intuitive comparison bars, and simple copy.

---

## Design Direction

- **Aesthetic**: Clean, modern, high-trust fashion ecommerce interface with a crisp white foundation and signature Myntra-inspired accents (vibrant pink/coral highlights, clean neutral greys, high-contrast typography).
- **Desktop Framing**: On desktop browsers, the mobile interface is cleanly framed within an elegant mobile device container / viewport simulator to maintain mobile fidelity.
- **Visual Assets**: Crisp, realistic apparel and footwear imagery with realistic mock brand and product metadata.
- **Micro-Interactions**: Smooth modal sheet transitions, interactive size selectors, animated bag counters, and state change feedback.
- **Educational MVP Disclaimer**: Clear, non-intrusive badge/footer identifying the application as an academic PM graduation prototype (not an official Myntra release).

---

## Scope

### In Scope
- Interactive, responsive Myntra-inspired mobile web application.
- Product browsing, category exploration, and product detail views.
- Dynamic wishlist with pre-seeded demo items showcasing various decision states.
- Decision Assist drawer/modal with full decision breakdown, price benchmarking, and stock signals.
- Complete Buy Now flow (Size selection $\rightarrow$ Add to Bag $\rightarrow$ Bag view $\rightarrow$ Mock checkout confirmation).
- Complete Wait flow (Watch preference configuration $\rightarrow$ Save watch confirmation).
- In-memory/session state management (Wishlist, Bag, Watchlists, Active Filters).
- Production-ready public web deployment (e.g., Vercel-ready).

### Out of Scope
- Integration with live Myntra proprietary backend APIs or real user accounts.
- Real payment gateways or actual credit card processing.
- Real-time scrapers or live inventory synchronization.
- Backend push notification / SMS delivery services.
- Monetary incentives, coupon generation, or real price discounts.

---

## Success Definition

The MVP successfully fulfills its objective when an evaluator can:
1. Open the live application on desktop or mobile.
2. Browse products and navigate to the Wishlist.
3. Select any wishlisted product and trigger **"Help Me Decide"**.
4. Clearly review the AI recommendation, price context, and stock signals with zero confusion.
5. Evaluate both sides of the trade-off (Price vs. Stock risk).
6. Successfully execute either decision path:
   - **Path 1 (Buy Now)**: Choose size $\rightarrow$ Add to Bag $\rightarrow$ View Bag $\rightarrow$ Complete mock checkout.
   - **Path 2 (Wait)**: Select watch preferences $\rightarrow$ Save watch.
7. Experience a smooth, functional, and believable product journey from start to finish.

---

## Important Development Rules

1. **Adhere to Source Documents**: Maintain strict fidelity to `problemStatement.txt` and `mvpRequirements.txt`.
2. **Never Pivot the Problem**: Do not convert this into a generic discovery feed, coupon finder, or automated cart aggregator.
3. **No Monetary Incentives**: Do not introduce price cuts, extra discount codes, or cashback features.
4. **Data Transparency**: Explicitly treat price trends, inventory counts, and event signals as simulated demonstration data.
5. **Functional Over Static**: Every screen, button, and toggle in the core user flow must be functional and interactive.
6. **Alignment**: Keep hypothesis, user journey, decision logic, and visual UI strictly aligned with the core problem: **reducing purchase postponement caused by decision uncertainty**.
