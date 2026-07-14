# Ledgerlite — Official Marketing Website

**Ledgerlite** is automated accounting and bookkeeping software for small and medium businesses (SMBs). It auto-categorizes transactions, reconciles bank feeds, generates financial statements, tracks expenses and invoices, and prepares tax-ready books — replacing manual spreadsheet bookkeeping for founders and small finance teams.

**Sector:** Fintech / SaaS (Small Business Accounting & Bookkeeping)

---

## Tech Stack

- **HTML5** — Semantic, accessible, SEO-optimized markup
- **CSS3** — Custom properties (design tokens), responsive grid, mobile-first, print styles
- **Vanilla JavaScript (ES6+)** — No frameworks, no build step, zero external dependencies

All icons, logos, and product illustrations are **inline SVGs**. No external images, fonts, or libraries are loaded.

---

## Files

| File        | Description                                      |
|-------------|--------------------------------------------------|
| `index.html`| Main marketing page (hero, features, pricing, FAQ, footer, etc.) |
| `styles.css`| All styles with CSS custom properties in `:root`  |
| `script.js` | Vanilla JS: nav toggle, FAQ accordion, scroll effects, animated counters, IntersectionObserver reveals |
| `README.md` | This file                                        |

---

## Run Locally

Simply open `index.html` in any modern browser:

```bash
open index.html
```

Or serve with a local HTTP server (recommended):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

No build step, no package manager, no install required.

---

## Deploy

This is a fully static site and can be deployed to any static hosting:

- **Netlify** — Drag-and-drop the folder or `npx netlify deploy --prod --dir=.`
- **Vercel** — `vercel --prod` (zero-config)
- **AWS S3 + CloudFront** — Sync files to an S3 bucket configured for static website hosting
- **nginx / Apache** — Copy files to the document root

No server-side processing is needed.

---

## Customization

All colors, spacing, typography, and border radii are controlled via CSS custom properties in `:root` in `styles.css`. To rebrand for a different palette, update the `--color-*` variables:

```css
:root {
    --color-primary: #0e7c7b;
    --color-primary-light: #14a3a1;
    --color-accent: #d4944a;
    /* ... */
}
```

Content lives entirely in `index.html` — update copy, pricing, testimonials, and FAQ directly in the markup.
