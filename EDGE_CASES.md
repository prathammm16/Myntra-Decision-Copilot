# Edge Cases & Failure Recovery Specification: Myntra Decision Assist

---

## Edge Cases Overview

This document defines how the **Myntra Decision Assist** MVP handles unusual, incomplete, invalid, conflicting, or edge-case states across the shopping and decision flow.

Because this is a functional, interactive prototype intended for evaluator walkthroughs and public testing, the system must remain resilient, defensive, and clear at all times. The application must never crash, show broken layout artifacts, display fabricated/hallucinated decision signals, or trap the user in dead ends.

---

## 1. Wishlist Edge Cases

### 1.1 Empty Wishlist
- **Scenario**: The user opens the Wishlist tab with zero saved products (either by starting fresh or removing all items).
- **Expected Behavior**:
  - Render a clean, illustrated empty state: *"Your Wishlist is Empty — Save items you like to see price trends, stock alerts, and personalized decision recommendations."*
  - Provide a prominent CTA: **"Explore Catalog"** / **"Discover Trending Styles"** routing back to the main feed.
  - Do not render Decision Assist triggers or empty recommendation containers.

### 1.2 Last Wishlist Item Removed
- **Scenario**: The user removes the final remaining product from their wishlist.
- **Expected Behavior**:
  - Immediately transition the UI to the Empty Wishlist state without requiring a page refresh.
  - Update the bottom navigation Wishlist badge counter from `1` to `0` (or hide badge).
  - Ensure all stale product context is cleared from memory.

### 1.3 Product Removed While Viewing Decision Assist
- **Scenario**: The user opens Decision Assist for an item, but the item is simultaneously removed or marked inactive.
- **Expected Behavior**:
  - Gracefully close the Decision Assist bottom sheet/modal.
  - Display a brief toast notification: *"Item removed from Wishlist."*
  - Return the user to the Wishlist view.

---

## 2. Product Availability Edge Cases

### 2.1 Product No Longer Available (Entire SKU Out of Stock)
- **Scenario**: An item is saved in the wishlist, but all inventory has depleted across all sizes.
- **Expected Behavior**:
  - Clearly display an **"Out of Stock"** status badge on the card.
  - Disable the **"BUY NOW"** and **"Add to Bag"** buttons.
  - In Decision Assist, explicitly explain: *"This item is currently out of stock. You can track restocks by saving a watch preference."*
  - Shift primary CTA to **"Notify When Available"** / **"Watch Restock"**.
  - Do not create false buying urgency on unavailable items.

### 2.2 No Sizes Available
- **Scenario**: Product detail page or Decision Assist is loaded for a product where every size option has `inventoryCount: 0`.
- **Expected Behavior**:
  - Grey out all size chips with diagonal strike-through styling.
  - Display alert: *"Currently unavailable in all sizes."*
  - Prevent progression to the Bag or Checkout.

### 2.3 Preferred Size Unavailable
- **Scenario**: The user saved the product with a preferred size (e.g., Size `M`), but size `M` has sold out while sizes `S` and `L` remain available.
- **Expected Behavior**:
  - Surface a prominent notification: *"Size M is currently out of stock. Nearby sizes (S, L) are available."*
  - The Decision Engine must factor this directly into its output: recommendation switches from `BUY NOW` to `DECIDE SOON` or `WAIT (Restock Watch)`.
  - Do not auto-select an alternative size without the user's explicit consent.

### 2.4 Selected Size Becomes Unavailable During Session
- **Scenario**: A user selects a size, but stock simulation marks it as depleted prior to bag addition.
- **Expected Behavior**:
  - Deselect the invalid size chip and mark it as "Out of Stock".
  - Surface a clear inline message: *"Size M just sold out. Please select another available size."*
  - Re-enable the "Add to Bag" button only after a valid alternative size is selected.

---

## 3. Decision Assist Edge Cases

### 3.1 Missing Decision Data
- **Scenario**: A product lacks simulated pricing history or stock velocity metadata in the catalog dataset.
- **Expected Behavior**:
  - Never fabricate synthetic or hallucinated recommendations.
  - Render a graceful fallback banner: *"Decision insights are currently unavailable for this item. Check size availability and product details below."*
  - Allow standard "Add to Bag" or "Keep in Wishlist" actions without blocking the user.

### 3.2 Incomplete Decision Signals
- **Scenario**: Certain signals are present (e.g., Current Price and Stock Level), but others are missing (e.g., No upcoming promotional event data or 60-day price history).
- **Expected Behavior**:
  - Compute recommendations using available high-confidence signals only.
  - Explicitly label missing data fields (e.g., *"Price trend data accumulating"*).
  - Lower the AI confidence level from `High` to `Medium` to maintain transparency.

### 3.3 Conflicting Signals
- **Scenario**: Multiple signals point in contradictory directions (e.g., Current price is at its 60-day low, but an upcoming major Payday Sale is scheduled in 3 days with stable stock).
- **Expected Behavior**:
  - Avoid oversimplified binary answers.
  - Output **`DECIDE SOON`** or a balanced recommendation.
  - Transparently state the trade-off in the reasoning: *"The price is currently attractive (₹1,799), but the Payday Sale in 3 days may offer additional brand promotions. Because stock is stable (15+ units), waiting carries low stockout risk."*

### 3.4 Low Confidence Recommendation
- **Scenario**: The Decision Engine evaluates signals and determines the confidence score is below threshold.
- **Expected Behavior**:
  - Display the `Confidence: Medium` indicator.
  - Present neutral, balanced advice rather than high-pressure conversion commands.
  - Reinforce that both "Buy Now" and "I'll Wait" are equally valid choices.

### 3.5 User Reopens Decision Assist
- **Scenario**: A user opens "Help Me Decide" multiple times across the same session without underlying data changes.
- **Expected Behavior**:
  - The Decision Engine must remain 100% deterministic and return the exact same recommendation, price benchmark, and explanation.
  - Never randomize outputs between clicks.

---

## 4. Buy Now Flow Edge Cases

### 4.1 Buy Now Without Size Selection
- **Scenario**: The user clicks **"BUY NOW"** in Decision Assist, but no size was previously selected or confirmed.
- **Expected Behavior**:
  - Automatically expand the Size Selection sheet / modal.
  - Highlight the size chips with a gentle focus animation.
  - Display prompt: *"Please select a size to proceed."*
  - Disable "Add to Bag" until a size chip is tapped.

### 4.2 Invalid / Out-of-Stock Size Selection
- **Scenario**: User clicks on a disabled/out-of-stock size chip.
- **Expected Behavior**:
  - Prevent selection of the disabled size.
  - Display a tooltip: *"Size L is sold out. Tap 'Watch' to be notified when restocked."*

### 4.3 Product Already in Bag
- **Scenario**: The user adds a product and size combination that is already present in the Bag.
- **Expected Behavior**:
  - Increment the quantity of the existing item in the Bag (e.g., Qty `1` $\rightarrow$ `2`).
  - Display toast notification: *"Updated quantity in your Bag."*
  - Avoid duplicate distinct line items for the exact same SKU and size.

### 4.4 Same Product, Different Size Added
- **Scenario**: The user has the product in Bag in Size `M`, and proceeds to add the same product in Size `L`.
- **Expected Behavior**:
  - Treat the new size as a separate valid line item in the Bag (e.g., `Item 1: Size M, Qty 1` and `Item 2: Size L, Qty 1`).
  - Correctly recalculate the subtotal and total bag item count.

---

## 5. Bag & Checkout Edge Cases

### 5.1 Empty Bag
- **Scenario**: User opens the Bag tab with zero items.
- **Expected Behavior**:
  - Render an authentic Myntra-style empty bag state: *"Hey, it feels so light! There is nothing in your bag. Let's add some items."*
  - Provide CTA: **"Add Items From Wishlist"** (routing directly to Wishlist).
  - Hide or disable checkout summary and "Proceed to Buy" CTA.

### 5.2 Remove Product From Bag
- **Scenario**: User removes an item from the Bag screen.
- **Expected Behavior**:
  - Immediately remove the item from the Bag state.
  - Recalculate price summary (Total MRP, Discount on MRP, Delivery Fee, Total Amount).
  - Decrement the Bag badge counter across the navigation header and bottom bar.

### 5.3 Last Bag Item Removed
- **Scenario**: The user removes the final item from their cart.
- **Expected Behavior**:
  - Instantly transition to the Empty Bag view.
  - Disable checkout actions.

### 5.4 Attempted Checkout with Empty Bag
- **Scenario**: A user attempts to trigger checkout through an invalid action while the bag is empty.
- **Expected Behavior**:
  - Prevent navigation to the confirmation screen.
  - Redirect the user back to the catalog or wishlist with a helpful notice.

---

## 6. Wait and Watch Edge Cases

### 6.1 Wait Without Selecting Preferences
- **Scenario**: The user clicks "I'LL WAIT" but unchecks all preference boxes before clicking "Save My Watch".
- **Expected Behavior**:
  - *Standard Chosen Behavior*: Default all 3 preferences (`Price Drops`, `Size Availability`, `Upcoming Sale Events`) to checked. If the user unchecks all boxes, require at least one selection: *"Please select at least one alert to enable watch notifications."*

### 6.2 All Watch Preferences Disabled
- **Scenario**: The user intentionally disables all tracking preferences.
- **Expected Behavior**:
  - Show inline validation explaining that no alerts will be configured.
  - Keep "Save My Watch" disabled until at least one preference is selected.

### 6.3 Watch Preferences Already Saved
- **Scenario**: The user revisits a wishlisted product where a watch was previously configured.
- **Expected Behavior**:
  - Display a prominent **"Watch Active"** pill on the wishlist card (`🔔 Tracking Price & Size`).
  - When opening Decision Assist, pre-populate their existing watch selections and offer an **"Update Watch"** option.
  - Avoid generating duplicate watch records in state.

### 6.4 Wait for Unavailable Product
- **Scenario**: User triggers the Wait flow on a product that is currently out of stock in their size.
- **Expected Behavior**:
  - Pre-select `[x] Preferred Size Restock Alert` by default.
  - Clearly communicate: *"We'll monitor restocks for Size M and notify you if inventory returns."*
  - Do not promise guaranteed price drops for unavailable items.

---

## 7. Navigation & Session Edge Cases

### 7.1 Deep Back Navigation
- **Scenario**: The user navigates through `Home` $\rightarrow$ `Catalog` $\rightarrow$ `PDP` $\rightarrow$ `Wishlist` $\rightarrow$ `Decision Assist` $\rightarrow$ `Bag` and taps the back button repeatedly.
- **Expected Behavior**:
  - Maintain a clean view history stack.
  - Ensure backward navigation cleanly restores the previous view without resetting Wishlist, Bag, or Watch preferences.

### 7.2 Direct Route / Deep Link Access
- **Scenario**: An evaluator navigates directly to a specific URL or refreshes while on an internal screen.
- **Expected Behavior**:
  - Validate required product data.
  - If state is uninitialized, seed default demo products and restore valid state.
  - Fall back gracefully to `Home` or `Wishlist` rather than rendering a blank white screen.

### 7.3 Browser Refresh During Active Flow
- **Scenario**: The browser is refreshed while viewing Decision Assist or Bag.
- **Expected Behavior**:
  - Load persisted state from `localStorage`.
  - Restore Wishlist items, active bag items, and saved watch preferences.
  - If `localStorage` is unavailable, initialize with the default 3 demo products.

---

## 8. State Consistency & Data Integrity Edge Cases

### 8.1 Wishlist State Mismatch
- **Scenario**: An item is added to Wishlist from PDP, but Wishlist screen is rendered from a stale cache.
- **Expected Behavior**:
  - Enforce a single source of truth (`AppStateContext`).
  - Any mutation in Wishlist state immediately updates all UI components (PDP heart icon, Catalog heart icon, Bottom bar badge, Wishlist grid).

### 8.2 Bag Count Mismatch
- **Scenario**: Item added to bag, but header and bottom bar counters show different numbers.
- **Expected Behavior**:
  - Derive all bag counts reactively from `bag.reduce((total, item) => total + item.quantity, 0)`.
  - Never store independent, un-synchronized counter variables.

### 8.3 Stale Selected Product
- **Scenario**: The app attempts to render Decision Assist for a product ID that was deleted or does not exist in `products.ts`.
- **Expected Behavior**:
  - Catch missing product lookup gracefully.
  - Close the modal and surface toast: *"Product information is no longer available."*
  - Route user safely back to the Wishlist.

---

## 9. UI & Responsive Rendering Edge Cases

### 9.1 Long Product Names & Brand Titles
- **Scenario**: A product title contains 60+ characters (e.g., *"Women Navy Blue & Gold-Toned Foil Printed Maxi Dress with Attached Dupatta"*).
- **Expected Behavior**:
  - Gracefully truncate with CSS line-clamping (`line-clamp-2`) in cards and allow full wrapping in PDP/Decision Assist.
  - Never allow text to overflow or clip buttons.

### 9.2 Large Price Figures
- **Scenario**: Price values formatted in INR with commas (e.g., `₹14,999` vs `₹1,799`).
- **Expected Behavior**:
  - Ensure currency strings use standardized formatting (`formatINR()`).
  - Ensure price tags and percentage discount badges do not wrap awkwardly.

### 9.3 Broken / Slow Image Loading
- **Scenario**: A product image URL fails to load or experiences slow network latency.
- **Expected Behavior**:
  - Display a clean, styled placeholder with a subtle shimmer animation.
  - Never display broken image icon artifacts.

### 9.4 Rapid Multi-Clicking
- **Scenario**: User rapidly clicks "Add to Bag", "Wishlist", or "Save Watch" 5 times in 1 second.
- **Expected Behavior**:
  - Implement action debouncing or disable buttons during execution.
  - Prevent race conditions or unintended duplicate state dispatches.

---

## 10. Mobile Viewport & Accessibility Edge Cases

### 10.1 Small Screen Viewports ($< 360\text{px}$ Width)
- **Scenario**: Prototype tested on compact mobile devices (e.g., iPhone SE / 320px–375px screens).
- **Expected Behavior**:
  - Responsive padding shrinks gracefully (`p-3` vs `p-4`).
  - No horizontal scrolling on the page body.
  - Action buttons stack vertically if horizontal width is insufficient.

### 10.2 Desktop Centered Mobile Shell
- **Scenario**: Evaluator opens the prototype on a 1080p / 4K desktop monitor.
- **Expected Behavior**:
  - Restrict the interactive shopping experience inside the centered `390px` mobile container.
  - Keep the outer desktop background clean and neutral with prototype info badges.

### 10.3 Accessibility & Non-Color Reliance
- **Scenario**: Evaluator with color vision deficiency views recommendation badges.
- **Expected Behavior**:
  - Every recommendation (`BUY NOW`, `WAIT`, `DECIDE SOON`) must include distinct text labels, prominent icons (`⚡`, `⏳`, `🕒`), and high-contrast typography in addition to color coding.
  - Disabled buttons must use both opacity reduction and `cursor-not-allowed` / `aria-disabled`.

---

## 11. Simulated Data Integrity Guidelines

To maintain complete credibility during PM evaluations:
1. **Never Claim Real APIs**: Never imply that real-time Myntra scrapers or live inventory APIs are connected.
2. **Internal Data Consistency**:
   - If a product is marked `BUY NOW`, its simulated price must realistically sit near the bottom of its reference range and its size stock must indicate limited units.
   - If a product is marked `WAIT`, its stock must be healthy and an upcoming promotional event must be explicitly listed.
   - If a product is marked `DECIDE SOON`, its wishlist dwell time must reflect a prolonged period ($>14$ days) with declining stock.
3. **No Phantom Discounts**: The Decision Assist feature must never invent fake price discounts or coupon codes.

---

## 12. Critical Testing Matrix

| ID | Area | Scenario | Expected Result | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Wishlist | Empty Wishlist state | Clean empty screen with "Explore Catalog" CTA; no broken UI | **Critical** |
| **TC-02** | Wishlist | Remove last wishlist item | Instant transition to Empty Wishlist; badge updates to 0 | **Critical** |
| **TC-03** | Availability | Out of stock product | Buy Now disabled; "Watch Restock" CTA offered; no fake urgency | **Critical** |
| **TC-04** | Availability | Preferred size unavailable | Clear stockout warning; recommendation adjusted; no auto-select | **High** |
| **TC-05** | Decision Assist | Missing decision metadata | Graceful fallback banner; no hallucinated recommendations | **Critical** |
| **TC-06** | Decision Assist | Conflicting signals | Transparent trade-off explanation; balanced `DECIDE SOON` advice | **High** |
| **TC-07** | Decision Assist | Deterministic evaluation | Repeated views on same item return identical recommendation | **Critical** |
| **TC-08** | Buy Now Flow | Buy without size selection | Prompts size selector modal; highlights chips; blocks invalid add | **Critical** |
| **TC-09** | Buy Now Flow | Duplicate item added to Bag | Increments item quantity; prevents duplicate cart rows | **High** |
| **TC-10** | Bag Flow | Empty Bag checkout attempt | Clean empty bag view; checkout CTA disabled; redirects to Wishlist | **Critical** |
| **TC-11** | Wait Flow | Save watch with 0 options | Requires at least 1 tracking preference before saving | **Medium** |
| **TC-12** | Wait Flow | Revisit watched item | Displays active watch badge; pre-selects saved preferences | **High** |
| **TC-13** | Navigation | Page refresh during session | Restores Wishlist and Bag state from `localStorage` without crash | **Critical** |
| **TC-14** | UI / Layout | Long product titles & prices | Clean 2-line clamp; standard INR currency formatting; no overflow | **Medium** |
| **TC-15** | Performance | Rapid multi-tapping on buttons | Action debouncing prevents duplicate state dispatches | **Medium** |
| **TC-16** | Responsive | Desktop viewport framing | Clean centered 390px mobile frame with authentic status bar | **Critical** |

---

## 13. Final Edge Case Principles

1. **Never Fail to Blank**: The MVP must never render a blank screen, throw unhandled exceptions, or get stuck in unrecoverable states.
2. **Never Fabricate Data**: Never generate synthetic recommendations if required contextual signals are missing.
3. **Zero Fake Urgency**: Never employ dark patterns, artificial countdown clocks, or false scarcity claims.
4. **Transparent Trade-offs**: Always explain *why* an item should be bought now or waited on with visible price and stock reasoning.
5. **Empower User Agency**: Buying now and waiting are both first-class, supported outcomes with dedicated flows.
6. **Unified State Consistency**: Wishlist, Decision Assist, Bag, and Watch preferences must always share a single reactive source of truth.
7. **Defensive Simplicity**: Prioritize clean, defensive state fallbacks and graceful recovery over unnecessary architectural complexity.
8. **Aligned with the Core Problem**: Every edge-case behavior must support the primary goal: **helping deal-seeking shoppers overcome decision uncertainty to make confident, informed choices.**
