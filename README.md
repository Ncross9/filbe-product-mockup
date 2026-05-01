# FILBE Rucksack Product Page — Mockup

A mobile-first product page mockup for the **USMC Issue FILBE Rucksack** at [armynavyoutdoors.com](https://armynavyoutdoors.com), with a design language inspired by Mizuno's running product pages (e.g. [Neo Zen 2](https://usa.mizuno.com/running-mizuno-neo-zen-2-mens)).

The existing Army Navy Outdoors top navigation (phone strip, logo, primary nav, breadcrumbs) is preserved. Everything below the breadcrumbs is the new design.

## Two ways to view it

### 1. Standalone HTML — no build needed

Open [`index.html`](./index.html) (or the identical [`mockup.html`](./mockup.html)) directly in any browser. Pure HTML + Tailwind CDN + a small amount of vanilla JS. Easiest way to share with someone else — just send them the file.

It's also live on GitHub Pages at **https://ncross9.github.io/filbe-product-mockup/**.

### 2. React / Vite version

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). Source lives in [`src/ProductPage.jsx`](./src/ProductPage.jsx).

To build a static deployable copy:

```bash
npm run build
# outputs to ./dist
```

## What's in the design

Mizuno DNA carried over:

- Clean white canvas with bold full-bleed sectional feature blocks
- Image gallery with `1 / 5` counter pill, animated dot indicators, "Certified Surplus" badge
- Buy box rhythm: brand kicker → big title → stars + SKU → bold price with strikethrough
- Chip-style configuration selector (Un-Assembled / Assembled / Gen2 Frame) with "Most Popular" tag
- Sustainment-pouch upsell add-on toggle with live cart total
- Quantity stepper + full-width black `ADD TO CART` button
- Three named tech callout blocks (1000D CORDURA®, MOLLE INTEGRATION, INTERNAL FRAME SYSTEM)
- "By the numbers" 4-stat spec grid (81L / 125 lb / 9.25 lb / 24×16)
- Certified-surplus 3-step trust block (Sourced → Inspected → Guaranteed)
- Accordion details (What's Included, Dimensions, Materials, Condition, Shipping)
- Reviews section
- Sticky mobile add-to-cart bar

Adapted for surplus / tactical:

- Emerald + coyote + olive palette in place of running blue
- Used-surplus condition badge and lifetime-repair trust signals
- Real product specs and NSN-tagged components from the actual FILBE listing

## Notes

- Product images are stylized placeholder panels in the mockup. Drop in real photography by replacing the `<PlaceholderImage>` components (React) or the gradient divs (HTML).
- This is a design mockup, not a production page — no backend, cart, or checkout wiring.
