# Forge — Autonomous AI Coding Agent for Engineering Teams

**Forge** is an autonomous AI coding agent that integrates directly into your engineering workflow. It writes production code, reviews pull requests, refactors legacy modules, generates tests, and keeps documentation in sync — all without leaving your existing toolchain.

---

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Full-bleed dark hero with a faux terminal/code display showing Forge CLI output |
| **Trust Bar** | Logo row of engineering teams that use Forge |
| **Features (Bento Grid)** | Six key capabilities: autonomous PR generation, deep code review, legacy refactoring, intelligent test generation, and living documentation |
| **How It Works** | Four-step process: connect repos, interpret intent, autonomous execution, review and merge |
| **Product Deep-Dive** | Four detailed cards covering codebase-aware context, multi-file edits, deterministic core, and CI/CD native integration |
| **Stats / Metrics** | Animated counters showing lines of code written, PRs reviewed, velocity improvement, and hours saved |
| **Testimonials** | Three quotes from engineering leaders |
| **Pricing** | Three tiers: Starter (free), Team ($49/seat/mo), Enterprise (custom) |
| **FAQ** | Six common questions in a keyboard-accessible accordion |
| **CTA Band** | Email signup form for early access |
| **Footer** | Multi-column footer with product, company, legal, and connect links |

---

## How to Run Locally

This is a fully static site. No build step required.

### Option 1: Open directly

```bash
open index.html
```

### Option 2: Local HTTP server (recommended for live testing)

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

---

## How to Deploy

Since the site is fully static with zero external dependencies, it can be deployed to any static host:

- **Vercel** — `vercel --prod` (zero-config)
- **Netlify** — drag the folder or `netlify deploy --prod --dir=.`
- **GitHub Pages** — push to `docs/` or set up a GitHub Actions workflow
- **Cloudflare Pages** — connect your Git repository
- **Any S3/static bucket** — upload the four files

---

## Customization

All design tokens are exposed as CSS custom properties in `styles.css`. Edit the `:root` block to change the look:

```css
:root {
  --clr-bg: #0a0a0b;          /* Page background      */
  --clr-accent: #a3e635;      /* Electric lime accent */
  --clr-secondary: #22d3ee;   /* Cyan secondary       */
  --clr-text: #e4e4e7;        /* Light gray text      */
  /* ... */
}
```

### Content Changes

Edit `index.html` directly. Key areas:

- **Hero copy** — the `<section class="hero">` block
- **Features** — each `<article class="bento-card">` inside the `.bento-grid`
- **Pricing** — each `<article class="pricing-card">` in the `.pricing-grid`
- **FAQ** — each `<details class="faq-item">` in the `.faq-list`

### Inline SVG Assets

All logos, icons, and illustrations are inline SVG in `index.html`. Replace them as needed without external file dependencies.

---

## Tech Stack

- HTML5 (semantic landmarks, ARIA, JSON-LD, Open Graph)
- CSS3 (custom properties, Grid, Flexbox, clamp(), mobile-first responsive)
- Vanilla ES6 JavaScript (no frameworks, no build step)
- Zero external network requests — fully self-contained

---

## License

Proprietary. Forge DevTools, 2024.
