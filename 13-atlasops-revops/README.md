# Atlas Ops — Revenue Operations Platform

**Unify your CRM, marketing, and product-usage data into a single revenue command center.**  
Atlas Ops provides pipeline analytics, AI-powered forecasting, funnel attribution, and territory/quota planning for B2B GTM teams.

## Sector

Revenue Operations (RevOps) / B2B SaaS Analytics

## Tech Stack

- **Static HTML5** — semantic landmarks, ARIA, SEO meta, JSON-LD schema
- **CSS3** — custom properties, responsive grid, animations, dark theme
- **Vanilla JavaScript (ES6+)** — mobile nav, FAQ accordion, smooth scroll, scroll-aware header, IntersectionObserver reveal animations, animated stat counters
- **Zero dependencies** — no frameworks, no CDN, no build step, no external fonts or images

## Files

| File | Description |
|------|-------------|
| `index.html` | Complete marketing site: header, hero, trust bar, features, how-it-works, product deep-dive, stats, testimonials, pricing, FAQ, CTA, footer |
| `styles.css` | Full responsive stylesheet with CSS custom properties for theming |
| `script.js` | Vanilla JS: nav toggle, FAQ accordion, smooth scroll, reveal animations, stat counters, form validation, dynamic footer year |
| `README.md` | This file |

## Run Locally

Open `index.html` in any modern browser:

```bash
# Option 1: Direct open
open index.html
```

```bash
# Option 2: Local server (Python)
python -m http.server 8000
# → http://localhost:8000
```

```bash
# Option 3: Local server (Node)
npx serve .
# → http://localhost:3000
```

## Deploy

Since the site is fully static, it can be deployed to any static hosting provider:

- **Netlify** — drag `index.html` + `styles.css` + `script.js` into the browser or connect a git repository
- **Vercel** — deploy via CLI (`vercel`) or import your repo
- **AWS S3 + CloudFront** — upload files to an S3 bucket, enable static website hosting
- **nginx / Apache** — copy the files to your web server's document root

No build commands needed.

## Customization

All brand colors are exposed as CSS custom properties in `:root` in `styles.css`:

- `--color-bg` — page background (midnight navy: `#0b1020`)
- `--color-accent` — primary accent (amber/gold: `#f5a623`)
- `--color-secondary` — secondary accent (coral: `#f9735c`)
- `--font-sans` — system font stack

Edit these values to match your brand identity. The gradient accent is defined as `--gradient-accent` and uses the accent + secondary colors.

## License

© Atlas Ops, Inc. All rights reserved.
