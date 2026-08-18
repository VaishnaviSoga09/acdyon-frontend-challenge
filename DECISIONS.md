# Architectural & Design Decisions (DECISIONS.md)

### 1. Why this product strategy over the obvious alternative?
* **Honest Craft over Artificial Polish:** Rather than building a generic landing page with stock photo carousels and fabricated testimonials (e.g., "50,000 Happy Readers!"), I designed an authentic digital storefront for "Chapter & Crust" (an independent bookshop & micro-bakery). 
* **Interactive Pairing Station:** Instead of passive static text, the page features a live interactive Sommelier & Baker Pairing station allowing users to inspect real literary specifications and wild-fermentation profiles in real time.

### 2. One trade-off under the time limit vs. What I'd do with a real week
* **Current Trade-off:** Cart reservations trigger client-side notifications with in-memory state rather than writing to a backend database.
* **With a full week:**
  1. Integrate a Headless CMS (like Sanity.io or Strapi) so store staff can update daily baking batches and small-press book inventory without redeploying code.
  2. Implement an animated SVG stone-mill visualizer driven by scroll position.
  3. Add a real checkout integration via Stripe Elements with pickup timeslot reservation.

### 3. Where AI tools were used and what was verified/changed manually
* **AI Assistance:** Generated initial Tailwind layout color palettes (warm stone & amber tones) and baseline copy ideas for artisanal bread fermentation.
* **Personal Verification:**
  - Manually refactored responsive viewport constraints to guarantee clean text wrapping with zero horizontal overflow on 390px mobile screens.
  - Implemented and verified the full dark-mode palette using Tailwind’s `dark:` classes to ensure WCAG AA contrast compliance across both themes.
  - Wrote and debugged the keyboard buffer event listener (`BAKE` / `BOOK` keystroke secret) ensuring event listener cleanup upon React component unmount to prevent memory leaks.