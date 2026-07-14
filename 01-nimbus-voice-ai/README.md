# Nimbus — AI Voice Agents for Customer Support

**Nimbus** builds human-like AI voice agents that handle customer support calls 24/7. This repository contains the official marketing website.

## Company

Nimbus is an early-stage startup (<10 people) in the AI voice agent space, focused on transforming customer support with natural, intelligent, and empathetic voice conversations. Our agents handle everything from tier-1 support to complex triage, handing off to humans only when it matters.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Centered gradient headline with animated waveform SVG badge |
| **Trust/Logo Bar** | Inline SVG company logos of pilot customers |
| **Features** | 3-column symmetric card grid (6 features) |
| **How It Works** | Vertical step-by-step guide (3 steps) |
| **Deep Dive** | 3-column product detail cards with indigo accent borders |
| **Stats/Metrics** | 4-column dark gradient metrics bar (CSAT, deflection, resolution, uptime) |
| **Testimonials** | 3-column customer quote cards with inline star SVGs |
| **Pricing** | 3-tier cards (Starter, Growth featured, Enterprise) |
| **FAQ** | Accessible accordion with keyboard support |
| **CTA** | Email signup band with gradient glow background |
| **Footer** | 5-column layout with branding, product/company/resources/legal links |

## Tech Stack

- **Plain HTML5** — semantic landmarks, ARIA, WCAG AA accessible
- **Vanilla CSS** — custom properties, Grid, Flexbox, `clamp()` fluid sizing
- **Vanilla ES6 JS** — no frameworks, no build step

All icons, logos, and illustrations are **inline SVGs**. Zero external dependencies.

## Color Palette

| Role | Hex |
|---|---|
| Primary | `#4f46e5` (indigo) |
| Accent | `#8b5cf6` (violet) |
| Dark Ink | `#1e1b2e` |
| Soft Lilac | `#f5f3ff` |

Exposed as CSS custom properties in `:root` within `styles.css`.

## Layout Archetype

- **Centered hero** with large gradient headline and animated waveform SVG
- **Symmetric feature cards** in a 3-column grid
- Full-width sections with consistent container max-width (1200px)

## How to Run Locally

### Option A — Direct open (no server needed)

Open `index.html` in any modern browser. All assets are self-contained.

### Option B — HTTP server (recommended for proper routing)

```bash
# Python 3
python -m http.server 8000

# Node.js (if you have it)
npx serve .
```

Then open `http://localhost:8000` in your browser.

## How to Deploy

Since the site is fully static, deploy to any static host:

- **Netlify** — drag `index.html`, `styles.css`, and `script.js` into the deploy zone
- **Vercel** — `vercel --prod`
- **GitHub Pages** — push the folder to a `gh-pages` branch
- **AWS S3 / CloudFront** — sync the folder to an S3 bucket
- **Any web server** — copy the three files into the document root

## How to Customize

1. **Colors** — Edit the `:root` variables in `styles.css`:
   ```css
   :root {
     --color-primary: #4f46e5;
     --color-accent: #8b5cf6;
     --color-dark: #1e1b2e;
     --color-lilac: #f5f3ff;
   }
   ```

2. **Content** — Edit `index.html` section by section. Each section is clearly commented.

3. **Animations** — The waveform animation and scroll-reveal effects can be tuned or disabled. Scroll reveals respect `prefers-reduced-motion`.

4. **Pricing** — Update amounts, feature lists, and plan names in the `.pricing` section of `index.html`.

## Accessibility

- Skip navigation link
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA attributes on mobile menu (`aria-expanded`, `aria-controls`)
- Keyboard-navigable FAQ accordion
- `:focus-visible` visible outline styles
- `prefers-reduced-motion` respected (disables all animation)
- Sufficient color contrast throughout

## License

Proprietary — Nimbus Voice AI, Inc.
