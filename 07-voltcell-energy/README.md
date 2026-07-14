# Voltcell — Battery & Energy-Storage Analytics Platform

Voltcell monitors, predicts, and optimizes battery performance across every chemistry. Our platform gives battery manufacturers, EV fleet operators, and grid-storage teams real-time analytics to extend battery life, prevent failures, and reduce costs.

**Sector:** Battery & energy-storage analytics
**Stage:** Early-stage startup (<10 people)
**Status:** Now in Public Beta

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Data-dashboard aesthetic with inline SVG charts (degradation curve, metric cards, cost-savings bar) |
| **Stats Strip** | Animated counters showing prediction accuracy, chemistries supported, data points processed, and cost reduction |
| **Trust Bar** | Logo wall of energy-industry brands |
| **Features** | 6-card grid: health monitoring, degradation forecasting, thermal anomaly detection, charge optimization, fleet dashboard, API-first integration |
| **How It Works** | 3-step vertical timeline: Connect, Analyze, Optimize |
| **Product Deep-Dive** | Digital twin platform with visual SVG mockup showing cell-layer visualization, twin state metrics, and degradation forecast |
| **Testimonials** | 3 customer quotes from energy industry leaders |
| **Pricing** | 3-tier cards: Starter ($199/mo), Professional ($999/mo, featured), Enterprise (Custom) |
| **FAQ** | Keyboard-accessible accordion with 6 common questions |
| **Final CTA** | Conversion band with trial and contact buttons |
| **Footer** | Multi-column footer with product, company, resources, and connect columns + social icons |

## How to Run Locally

Since the site is fully static with no build step, you have two options:

**Option 1 — Direct file open:**
```
open index.html
```
or double-click `index.html` in your file explorer.

**Option 2 — Local HTTP server (recommended for full functionality):**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have npx)
npx serve .
```
Then open `http://localhost:8000` in your browser.

## How to Deploy

The site is fully static — no server-side code, no build step. Deploy to any static host:

- **Vercel:** `vercel --prod` (auto-detects static project)
- **Netlify:** drag `index.html` + `styles.css` + `script.js` to the deploy zone, or connect your Git repo
- **GitHub Pages:** push to a `gh-pages` branch or use the `docs/` folder
- **Cloudflare Pages:** connect your repo or upload via drag-and-drop
- **AWS S3 + CloudFront:** sync the folder to an S3 bucket configured for static hosting
- **Any web server:** copy the three files to your server's document root

No environment variables, no API keys, no server configuration needed.

## How to Customize

### Brand Colors

Edit the `:root` CSS custom properties in `styles.css`:

```css
:root {
  --color-primary:    #f59e0b;  /* Amber/orange brand */
  --color-primary-h:  #d97706;  /* Hover state */
  --color-accent:     #ef4444;  /* Accent / alerts */
  --color-ink:        #1f2933;  /* Text color */
  --color-surface:    #f8fafc;  /* Page background */
  --color-card:       #ffffff;  /* Card background */
  --color-border:     #e2e8f0;  /* Borders */
}
```

### Typography

The site uses the system font stack. To use a custom font, update `--font-sans` in `:root` and add a `@font-face` declaration at the top of `styles.css`.

### Content

All marketing copy lives in `index.html`. Each section is clearly labeled with comments:
- Hero copy (headline, subtitle, badge)
- Feature cards (title, description)
- Testimonials (quote, name, role)
- Pricing (tier name, price, features list)
- FAQ (question + answer pairs)

### Layout Configuration

Key layout variables in `styles.css`:
```css
--max-width: 1200px;    /* Content max-width */
--header-height: 64px;  /* Sticky header height */
```

## File Structure

```
07-voltcell-energy/
  index.html    — Semantic HTML5 with inline SVG throughout
  styles.css    — Mobile-first CSS with custom properties
  script.js     — Vanilla ES6 JS (no dependencies)
  README.md     — This file
```

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA attributes, JSON-LD structured data
- **CSS** — Custom properties, Grid, Flexbox, `clamp()`, backdrop-filter, responsive breakpoints
- **JavaScript** — Vanilla ES6, IntersectionObserver, requestAnimationFrame, no external dependencies
- **Icons** — All inline SVG (no external requests)

## Accessibility

- Skip-to-content link
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
- ARIA attributes on interactive widgets (`aria-expanded`, `aria-controls`, `aria-label`)
- Keyboard-navigable mobile nav and FAQ accordion (arrow keys, Home, End, Escape)
- Visible `:focus-visible` styles
- `prefers-reduced-motion` respected for all animations and scroll reveals
- Sufficient color contrast ratios

## SEO

- Unique `<title>` and `<meta name="description">`
- Canonical URL
- Open Graph tags (title, description, image, type)
- Twitter Card tags
- JSON-LD Organization schema

## License

Proprietary — Voltcell, Inc.
