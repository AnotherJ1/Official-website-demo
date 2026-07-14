# Vitalis — Static Marketing Website

[Vitalis](https://vitalis-health.com) is a preventive health and longevity platform that combines biomarker tracking, AI-driven insights, and expert coaching to help people extend their healthspan, not just their lifespan.

This repository contains the complete, fully static marketing site for Vitalis — built with plain semantic HTML5, modern CSS, and vanilla ES6 JavaScript. No frameworks, no build step, no external dependencies.

## Site Sections

1. **Header** — Sticky navigation with mobile hamburger menu, primary CTA.
2. **Hero** — Call-to-action with heart/biomarker SVG illustration and early-access signup prompt.
3. **Trust Bar** — Logo strip showing institutional affiliations (Stanford, Mayo, Johns Hopkins, Harvard, Cell).
4. **Features Grid** — Six feature cards: Biomarker Tracking, AI Insights, Personalized Protocols, Longevity Score, Expert Coaching, Community & Accountability.
5. **How It Works** — Three-step numbered journey: Connect Data, Get Analysis, Act & Improve.
6. **Deep Dive** — Side-by-side product dashboard mockup SVG with detailed feature breakdown (Biomarker Lab, Intervention Engine, Longevity Score v2, Weekly Briefing).
7. **Stats / Metrics** — Counter strip: 94 biomarkers tracked, 10,250 studies referenced, 3,400 beta members, 4.7 avg score improvement.
8. **Testimonials** — Three quote cards with star ratings from beta members.
9. **Pricing** — Three-tier pricing (Essentials $29/mo, Pro $59/mo featured, Enterprise Custom) with 14-day free trial.
10. **FAQ Accordion** — Five expandable questions about the platform, keyboard accessible.
11. **CTA Band** — Final call-to-action with email signup form.
12. **Footer** — Multi-column footer with brand, platform links, company links, support links, social icons, and dynamic copyright year.

## How to Run Locally

### Option 1: Direct file open
Open `index.html` in any modern browser. All assets are self-contained (inline SVG, system font stack, local CSS/JS).

### Option 2: Local HTTP server (recommended for full feature testing)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (with npx)
npx serve .
```

Then visit `http://localhost:8000`.

## How to Deploy

The site is fully static and can be hosted on any static host:

- **Netlify** — Drag `index.html`, `styles.css`, `script.js`, `README.md` into the deploy area.
- **Vercel** — Point to this folder, framework preset "Other".
- **GitHub Pages** — Push the folder contents to a `gh-pages` branch or use `/docs` folder.
- **AWS S3 / CloudFront** — Sync the folder to an S3 bucket configured for static hosting.
- **Firebase Hosting** — `firebase init` then `firebase deploy`.

No build command is needed. The only required files are `index.html`, `styles.css`, and `script.js`.

## How to Customize

### Colors
Edit the `:root` CSS custom properties in `styles.css`:
```css
--primary: #4d7c5a;
--accent: #d97757;
--ink: #22302a;
--cream: #f6f4ec;
```

### Content
All marketing copy lives in `index.html` — no templates, no data files. Search and replace for company-specific terms.

### Images / Illustrations
All graphics are inline SVGs in `index.html`. Replace the `d` path attributes or entire `<svg>` blocks to update illustrations.

### Typography
The site uses the system font stack (`system-ui, -apple-system, ...`). To use a custom font, add a `@font-face` declaration in `styles.css` and update `--font-sans` — but note this introduces an external dependency.

## Tech Stack

- HTML5 semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- CSS3 custom properties, Grid, Flexbox, `clamp()` fluid typography
- Vanilla ES6 JavaScript (IIFE pattern, no polyfills needed for modern browsers)
- All icons/logos/illustrations: inline SVG
- JSON-LD structured data (Organization schema)
- Open Graph + Twitter Card meta tags

## Browser Support

Modern browsers only: Chrome, Firefox, Safari, Edge (last 2 major versions). IE11 is not supported.

## Accessibility

- WCAG AA target: skip link, semantic landmarks, ARIA attributes on interactive widgets, keyboard navigability, visible `:focus-visible` outlines, `prefers-reduced-motion` support.
- Lighthouse score target: 95+ across all categories.

## License

Proprietary. All rights reserved. Vitalis Health, Inc.
