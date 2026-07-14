# Cortex — Vector Database & AI Data Infrastructure

**Cortex** is a purpose-built vector database for production AI workloads. It provides high-dimensional vector indexing (HNSW, IVF, PQ), hybrid search with metadata filtering, real-time streaming ingestion, multi-tenant isolation, and built-in embedding pipelines — all served through a unified REST/gRPC API with SDKs for Python, JavaScript, Go, and Java.

This repository contains the official Cortex marketing website — a fully static, single-page site.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Headline, CTA buttons, live metrics (p99 latency, vector count, uptime), and an animated node-graph SVG illustration |
| **Trust Bar** | Logos of fictional early customers (Aethon AI, Meridian Labs, Synthwave, Pulse Robotics, NovaScale) |
| **Features** | Six feature cards: high-dimensional indexing, hybrid search, real-time ingestion, multi-tenant architecture, built-in embedding pipeline, filtering and aggregation |
| **How It Works** | Three-step pipeline: Connect & Embed, Index & Optimize, Query & Scale |
| **Product Deep Dive** | Interactive code tabs (Python, JavaScript, cURL) showing real API usage; architecture diagram; feature comparison table vs. Pinecone, Qdrant, Weaviate |
| **Stats** | Animated counter metrics: 500+ deployments, 99.99% uptime, 10B+ vectors indexed, 50+ integrations |
| **Testimonials** | Three customer quotes with star ratings and avatar illustrations |
| **Pricing** | Three tiers: Starter (free), Pro ($149/mo), Enterprise (custom) |
| **FAQ** | Keyboard-accessible accordion with six common questions |
| **Final CTA** | Call-to-action band with "Start Free" and "Book a Demo" buttons |
| **Footer** | Multi-column footer with navigation links, social icons, and dynamic copyright year |

## How to Run Locally

This is a purely static site with **zero build step**. Open it directly in a browser or serve it with any static file server.

### Option A — Open directly

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option B — Python HTTP server

```bash
python -m http.server 8000 --directory .
# -> http://localhost:8000
```

### Option C — Node.js (if you have it)

```bash
npx serve .
# -> http://localhost:3000
```

## How to Deploy

The site is fully static (HTML + CSS + JS) with no server-side dependencies. Deploy to any static hosting provider:

| Host | Instructions |
|---|---|
| **Netlify** | Drag `index.html`, `styles.css`, `script.js` into the deploy UI, or connect a Git repo |
| **Vercel** | `vercel --prod` from this directory |
| **Cloudflare Pages** | Drag the files or connect a Git repo |
| **GitHub Pages** | Push the files to a `gh-pages` branch or a `docs/` folder |
| **AWS S3 + CloudFront** | `aws s3 sync . s3://your-bucket/` and enable static website hosting |
| **Any web server** | Copy the three files to your server's document root |

No build command needed. Set the publish directory to the folder containing these files.

## How to Customize

### Colors

All colors are defined as CSS custom properties in `:root` inside `styles.css`. Override them to rebrand:

```css
:root {
  --primary: #06b6d4;        /* Cyan — main brand color */
  --accent: #3b82f6;         /* Blue — accent */
  --bg: #0b1220;             /* Dark slate background */
  --text-primary: #e2e8f0;   /* Light text */
  /* ... see styles.css for full list */
}
```

### Content

Edit `index.html` directly. The site uses semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) with ARIA attributes for accessibility. All copy is in plain English — no templates or data files.

### Scripts

`script.js` covers:
- Mobile nav toggle with `aria-expanded`
- FAQ accordion (keyboard accessible with Enter/Space)
- Smooth in-page scroll with header offset
- Scroll-aware sticky header (adds `.scrolled` class)
- IntersectionObserver reveal-on-scroll (respects `prefers-reduced-motion`)
- Animated stat counters on scroll into view
- Dynamic footer year

## File Structure

```
08-cortex-vectordb/
  index.html    # Main HTML page (all content)
  styles.css    # All styles (custom properties, responsive, animations)
  script.js     # All JS (nav, accordion, scroll, counters, observer)
  README.md     # This file
```

## Tech Stack

- **HTML5** — Semantic landmarks, WAI-ARIA, Open Graph / Twitter cards, JSON-LD schema
- **CSS3** — Custom properties, Grid, Flexbox, `clamp()`, mobile-first responsive, reduced-motion support
- **ES6 JavaScript** — Vanilla, no frameworks, no build step, no external dependencies
- **Inline SVG** — All icons, logos, and illustrations (node graph, architecture diagram, avatars)
- **Zero network requests** — Fully self-contained; no CDN, no fonts, no external images

## Accessibility

- WCAG AA target
- Skip-to-content link
- Semantic landmarks (`<html lang>`, `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA on interactive widgets (mobile nav, FAQ accordion, code tabs)
- Keyboard-navigable mobile nav and FAQ accordion
- Visible `:focus-visible` styles
- Sufficient color contrast (Cyan on dark slate)
- `prefers-reduced-motion` respected throughout

## License

Cortex, Inc. — All rights reserved.
