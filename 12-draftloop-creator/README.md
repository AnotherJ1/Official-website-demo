# Draftloop — Creator Content Workflow & Scheduling

Draftloop helps creators plan, draft, review, and schedule content across multiple platforms in one playful, unified workspace. Stop juggling a dozen tabs — Draftloop is your content rhythm, perfected.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Brand tagline, CTA buttons, and an inline SVG content-calendar illustration with floating draft cards |
| **Trust Bar** | Logos of creator brands (made-up / representative) to build social proof |
| **Features** | Six tilted cards in an asymmetric grid: Visual Calendar, Smart Drafts, Auto-Schedule, Analytics Snapshot, Collab Review, Cross-Platform Publish |
| **How It Works** | Four-step numbered flow: Capture your idea, Draft and refine, Review and approve, Schedule and ship |
| **Product Deep-Dive** | Three detailed cards: AI-assisted captioning, Batch processing, Unified inbox |
| **Stats** | Four animated metrics counters (hours saved, platforms supported, active creators, uptime) on a gradient background |
| **Testimonials** | Three review cards with star ratings and author avatars |
| **Pricing** | Three-tier grid (Starter/Free, Pro/$19, Team/$49) with a featured "Most popular" badge on Pro |
| **FAQ** | Six-item keyboard-accessible accordion covering platforms, collaboration, mobile app, cancellation, billing, and AI captions |
| **Final CTA** | Dark-themed call-to-action band with dual buttons |
| **Footer** | Four-column link grid (Product, Company, Support, Legal) with dynamic copyright year |

## How to Run Locally

Because this is a fully static site with no build step, you have two options:

**Option 1 — Open directly**
Open `index.html` in your browser by double-clicking the file or dragging it into a browser window.

**Option 2 — Local HTTP server (recommended for accurate relative links)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

## How to Deploy

The site is fully static and can be deployed to any static hosting provider:

- **Vercel** — Connect your repo, Vercel auto-detects it as a static project. Zero config needed.
- **Netlify** — Drag `index.html` (alongside `styles.css` and `script.js`) into the Netlify Drop zone, or connect via Git.
- **GitHub Pages** — Push to a `gh-pages` branch or use the `docs/` folder option.
- **Cloudflare Pages** — Connect your Git repository, set build command to empty / "None".
- **Any S3/static bucket** — Upload all four files, point your DNS.

No build step required for any of these.

## How to Customize

### Colors

All brand colors are exposed as CSS custom properties in the `:root` block of `styles.css`:

```css
--pink: #ec4899;
--amber: #f59e0b;
--ink: #241726;
--pink-light: #fdf2f8;
--amber-light: #fefce8;
```

Edit these values to rebrand the entire site. The gradient tokens (`--grad-primary`, `--grad-light`) derive from `--pink` and `--amber` automatically.

### Content

All page copy lives in `index.html` as semantic HTML. Edit section headings, descriptions, pricing, testimonials, FAQ answers, and footer links directly. The JavaScript handles only behavior (nav, accordion, scroll, counters, year), so no need to touch it for content changes.

### Typography / Spacing

- Font family: system UI stack (set via `--font` in `:root`)
- Spacing: a numeric scale via `--space-*` tokens
- Radii and shadows: `--radius-*` and `--shadow-*` tokens in `:root`

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA, Open Graph / Twitter meta, JSON-LD schema
- **CSS3** — Custom properties, Grid, Flexbox, `clamp()`, transforms, animations, responsive breakpoints
- **ES6 JavaScript** — Vanilla, no frameworks, no build step, no external dependencies

## Accessibility

- Skip-to-main link
- ARIA `aria-expanded` on mobile nav and FAQ accordion
- Keyboard-navigable mobile nav (Escape to close)
- Keyboard-navigable FAQ accordion (Enter/Space to toggle)
- `:focus-visible` outlines on all interactive elements
- Sufficient contrast ratios throughout
- `prefers-reduced-motion` respected (disables all animations and reveal effects)
- `prefers-reduced-motion` disables scroll-triggered reveal and stat counter animations

## License

Proprietary. All rights reserved. Draftloop, Inc.
