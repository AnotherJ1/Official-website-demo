# Verdex — Carbon Accounting & ESG Reporting

**Verdex** is an audit-grade carbon accounting and ESG reporting platform for mid-market companies. We help businesses measure Scope 1, 2, and 3 emissions, generate regulatory-compliant reports (CSRD, TCFD, SEC, GRI), and track progress toward net-zero targets.

## Site Sections

| Section         | Description |
|-----------------|-------------|
| **Header**      | Sticky navigation with mobile hamburger toggle and primary CTA |
| **Hero**        | Split layout — copy left, inline SVG emissions dashboard right |
| **Trust Bar**   | Logo row of reporting frameworks and partners |
| **Features**    | 6-card grid covering data collection, Scope 1-3 tracking, dashboards, report builder, net-zero planning, and audit trail |
| **How It Works** | 4 alternating left/right bands (Steps 1-4) |
| **Deep Dive**   | Three-column product architecture cards (Ingestion, Calculation, Reporting) |
| **Stats**       | Key metrics (200+ connectors, 50K+ factors, 99.7% accuracy, 60% faster) |
| **Testimonials** | Customer quotes |
| **Pricing**     | 3-tier pricing (Starter EUR 299/mo, Professional EUR 799/mo, Enterprise custom) |
| **FAQ**         | Keyboard-accessible accordion |
| **CTA**         | Final call-to-action band |
| **Footer**      | Multi-column footer with dynamic year |

## Run Locally

Because the site is 100% static with no build step, you can open it directly in a browser:

```bash
# Option 1 — open directly
open index.html

# Option 2 — local HTTP server (recommended for proper asset loading)
python3 -m http.server 8000
# then visit http://localhost:8000
```

No npm install, no bundler, no frameworks required.

## Deploy

This is a fully static site. Deploy to any of these hosts with zero configuration:

- **Netlify** — drag and drop the folder
- **Vercel** — `vercel --prod`
- **Cloudflare Pages** — connect the repo, build command is empty, publish directory is `.`
- **GitHub Pages** — push to `gh-pages` branch or use Actions
- **Any S3/CDN** — upload the four files

## Customization

### Colors

Edit the CSS custom properties in `:root` inside `styles.css`:

```css
:root {
  --primary: #15803d;       /* Forest green */
  --accent: #84cc16;        /* Lime green */
  --ink: #14261a;           /* Dark text */
  --warm: #f7f6f1;          /* Off-white background */
  /* ... */
}
```

### Content

All marketing copy lives in `index.html`. Each section is clearly labelled with `id` attributes and semantic HTML5 elements.

### Script Behavior

`script.js` handles:
- Mobile nav toggle (with `aria-expanded` management)
- FAQ accordion keyboard accessibility (Enter/Space, `aria-expanded` sync)
- Smooth scroll to anchors with header offset
- Scroll-aware sticky header shadow
- IntersectionObserver reveal-on-scroll (disabled when `prefers-reduced-motion: reduce`)
- Dynamic footer year

## Technology

- **HTML5** — semantic landmarks, JSON-LD schema, Open Graph + Twitter Card meta
- **CSS** — custom properties, Grid, Flexbox, `clamp()`, mobile-first responsive, prefers-reduced-motion support
- **JavaScript** — vanilla ES6, no frameworks, IntersectionObserver, no console errors
- **Icons** — all inline SVG (no external assets, zero network requests)

## Accessibility

This site targets WCAG AA:
- `lang="en"` on `<html>`
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Skip-to-content link
- `aria-expanded` on mobile nav and FAQ items
- `:focus-visible` styles on all interactive elements
- Keyboard-navigable mobile nav and FAQ accordion
- `prefers-reduced-motion` respected in animations and scroll behavior
- Sufficient contrast ratios throughout
