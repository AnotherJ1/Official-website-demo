# Orbital — Geospatial Intelligence & Satellite Imagery Analytics

Orbital transforms raw satellite imagery into actionable geospatial intelligence. Our AI-powered platform detects change, classifies land use, monitors infrastructure, and delivers insights from optical, SAR, and multispectral data — all in real time.

This repository contains the complete static marketing website for Orbital.

## Site Sections

1. **Hero** — Full-viewport globe/orbit animation with rotating rings, satellite trail, and scanning arc over a gridded deep-space background. CTA buttons lead to pricing and platform sections.
2. **Trust Bar** — Client logo strip (AeroMap, TerraSight, GeoSphere, SatMap, OrbitInsight).
3. **Features Grid** — Six capability cards: Change Detection, Land-Use Classification, Infrastructure Monitoring, Agricultural Analytics, SAR Interferometry, Temporal Mosaics.
4. **How It Works** — Four-step pipeline: Ingest, Process, Analyze, Deliver, with connecting arrows.
5. **Platform Deep Dive (Layered Map Tiles)** — Interactive map visualization with base tile, data overlay, and vector annotation layers that reveal on hover/focus. Sub-features: Real-Time Tiling, Multi-Layer Fusion, STAC Catalog, Automated Workflows.
6. **Stats / Metrics** — Counter-animated figures: 120 PB+ imagery processed, 47 satellite sources, 12 min avg time to insight, 99.7% uptime.
7. **Testimonials** — Three quotes from sector professionals (energy, defense, agriculture).
8. **Pricing** — Three-tier: Starter (free), Professional ($299/mo, featured), Enterprise (custom). Each with feature list and CTA.
9. **FAQ Accordion** — Five questions answering common inquiries about data sources, accuracy, deployment, formats, and trials.
10. **Final CTA Band** — Closing call-to-action with link to trial.
11. **Footer** — Multi-column with logo, platform links, company links, legal links, social icons, and dynamic copyright year.

## How to Run Locally

This is a fully static site with no build step. Open the file directly in a browser:

```bash
start index.html
```

Or serve it via Python's built-in HTTP server for proper relative paths:

```bash
# Python 3
python -m http.server 8000
```

Then navigate to `http://localhost:8000` in your browser.

## How to Deploy

The site consists of three files (index.html, styles.css, script.js) plus a README. Deploy to any static host:

| Host | Instructions |
|------|-------------|
| **Netlify** | Drag the folder onto `https://app.netlify.com/drop` |
| **Vercel** | `npx vercel` from this directory |
| **GitHub Pages** | Push folder contents to a `gh-pages` branch |
| **AWS S3** | `aws s3 sync . s3://your-bucket/ --acl public-read` |
| **Cloudflare Pages** | Connect repo or drag folder to Cloudflare Dashboard |

No server-side runtime is required.

## How to Customize

### Colors

All colors are defined as CSS custom properties in `:root` within `styles.css`. Edit them to rebrand:

```css
:root {
  --primary: #0ea5e9;       /* Main brand blue */
  --accent: #22d3ee;        /* Cyan accent */
  --bg-dark: #060b18;       /* Deep space background */
  --bg-card: #0c1427;       /* Card surface */
  --text-light: #f1f5f9;    /* Primary text */
  --text-muted: #94a3b8;    /* Secondary text */
  /* ... */
}
```

### Content

All marketing copy resides in `index.html`. Each section is clearly labeled with semantic HTML5 elements (header, section, footer) and `id` attributes.

### Icons & Illustrations

All graphics are inline SVGs — no external image files or icon libraries. Replace or modify any SVG directly in the HTML.

### Adding FAQ Items

Duplicate a `<details class="faq-item">` block inside the `.faq-list` element. The accordion behavior is handled automatically by `script.js`.

### Analytics / Third-Party Scripts

Because the site is fully self-contained by design, no analytics are included. To add tracking, insert your script tag before the closing `</body>` tag in `index.html`.

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA attributes, JSON-LD schema, Open Graph / Twitter Card meta.
- **CSS3** — Custom properties, Grid, Flexbox, clamp(), prefers-reduced-motion, :focus-visible, responsive breakpoints (320px to large desktop).
- **ES6 JavaScript** — Mobile nav toggle, FAQ accordion, smooth scrolling, scroll-aware header, IntersectionObserver reveal animations, counter animation, dynamic year.
- **No frameworks, no build step, no CDN dependencies.**

## Accessibility

- WCAG AA targets: sufficient contrast ratios, skip link, semantic landmarks, ARIA on interactive elements, keyboard-navigable mobile nav and FAQ accordion, visible focus indicators, prefers-reduced-motion support.

## License

All rights reserved. Orbital Technologies Inc.
