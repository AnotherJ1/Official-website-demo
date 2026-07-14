# Lexi — AI-Powered Contract Review & Legal Analysis

## About Lexi

Lexi is an AI-powered platform that analyzes contracts in seconds, not hours. It provides instant clause detection (200+ clause types), quantified risk scoring, plain-language summaries, redline comparison, and obligation tracking — purpose-built for legal teams and businesses who need speed without compromising accuracy. Lexi's ensemble model approach and jurisdiction-aware analysis (US, UK, EU, APAC) make it suitable for organizations of any size, from solo practitioners to multinational legal departments.

## Site Sections

| Section | Description |
|---------|-------------|
| **Header** | Sticky navigation with logo, primary links, Sign In and Get Started buttons, and mobile hamburger toggle |
| **Hero** | Serif display headline over a subtle document-lines SVG background, tagline, dual CTAs |
| **Trust Bar** | Logo row of fictional legal-industry clients |
| **Features** | Six-column grid covering clause detection, risk scoring, summaries, redline comparison, obligation tracking, and team workspaces |
| **How It Works** | Three-step editorial layout (Upload, Analyze, Act) with connecting arrows on desktop |
| **Product Deep-Dive** | Two-column prose + SVG illustration section explaining Lexi's architecture and differentiators |
| **Stats** | Dark navy metrics bar with animated counters (contracts analyzed, accuracy %, speed multiplier, rating) |
| **Testimonials** | Three-column quote grid from fictional legal professionals |
| **Pricing** | Three-tier pricing (Free, Professional $79/mo, Enterprise) with feature lists and CTAs |
| **FAQ** | Keyboard-accessible accordion covering common questions |
| **CTA Band** | Final call-to-action on dark background with accent gold CTA button |
| **Footer** | Multi-column footer with product links, company info, legal, resources, and dynamic copyright year |

## Color Palette

The site uses a strict navy + gold palette defined as CSS custom properties in `:root`:

| Role | Hex | Usage |
|------|-----|-------|
| Primary | `#1e3a5f` | Buttons, headings, brand elements |
| Accent | `#c8a24a` | Gold highlights, icons, badges |
| Ink | `#16202e` | Body text, dark footer/CTA backgrounds |
| Ivory | `#faf8f3` | Page background, light card surfaces |

## Run Locally

This is a fully static site with zero dependencies. Open it directly in any modern browser:

```
open index.html
```

Or serve it via a local HTTP server (recommended for proper relative-path resolution):

```bash
# Python 3
python -m http.server 8000 --directory .

# Node.js (requires npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## Deploy

This is a standard static site. Deploy to any static hosting provider:

- **Vercel**: Connect your repo, set output directory to the site folder, deploy.
- **Netlify**: Drag-and-drop the site folder or connect via Git.
- **GitHub Pages**: Push the site folder contents to a `gh-pages` branch or use a docs folder.
- **AWS S3 / Cloudflare Pages / CloudFront**: Upload the folder contents to your bucket.

No build step is required.

## Customize

All brand colours, fonts, and spacing are driven by CSS custom properties in `:root` inside `styles.css`. To adapt the site for a different brand:

1. Open `styles.css` and edit the `--color-*` variables.
2. Replace the logo SVG in `index.html` (search for the `<svg>` inside the `.logo` element).
3. Update the JSON-LD block in the `<head>` with your actual organization details.
4. Swap the copy text throughout `index.html` to match your product.

For deeper structural changes, edit the HTML sections directly — the layout is pure semantic HTML5 with no framework overhead.

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA attributes, structured JSON-LD
- **CSS3** — Custom properties, Grid, Flexbox, `clamp()`, media queries, `prefers-reduced-motion`
- **Vanilla ES6 JS** — No frameworks, no build tools, no external dependencies
- **Assets** — All icons and illustrations are inline SVGs; zero external requests

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) — latest two major versions.
