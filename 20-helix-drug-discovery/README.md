# Helix — AI-Driven Drug Discovery Platform

[Helix](https://helix.bio) is an AI-powered drug discovery platform that combines generative AI, deep learning, and wet-lab validation to design novel therapeutics from target identification through preclinical development. The platform accelerates every stage of the drug discovery pipeline, enabling biopharma teams to identify development-quality candidates in half the time.

## Company

Helix is a biotech AI startup serving early-stage biotechs, mid-size biopharma R&D teams, and large pharmaceutical organizations. Our core technology stack includes deep generative models for molecular design, multi-omics target discovery, predictive ADMET (absorption, distribution, metabolism, excretion, toxicity) modeling, multi-parameter optimization, and protein structure prediction — all delivered through a collaborative cloud-native workspace.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | DNA-helix molecular visualization with value proposition, CTA buttons, and badge |
| **Trust Bar** | Partner logos from leading research institutions and biopharma companies |
| **Platform (Features)** | 6-feature grid covering generative molecular design, target discovery, ADMET, multi-parameter optimization, protein structure prediction, and collaborative workspace |
| **Research Pipeline** | 4-stage pipeline diagram from target discovery through preclinical development, with arrow connectors |
| **Deep Dive** | Three-part technical deep-dive into generative models, multi-objective optimization, and closed-loop design-make-test cycles, with visual cycle diagram |
| **Stats** | Animated counter metrics (molecules designed, therapeutic programs, ADMET accuracy, faster lead optimization) |
| **Testimonials** | Three customer quotes from CSO, Head of Computational Chemistry, and academic professor |
| **Pricing** | Three-tier pricing (Starter $5/seat, Professional $15/seat featured, Enterprise custom) |
| **FAQ** | Six-item keyboard-accessible accordion covering differentiation, data requirements, toxicity prediction, campaign timelines, compliance/security, and academic discounts |
| **Final CTA** | Closing call-to-action band with primary and secondary buttons |
| **Footer** | 4-column footer with Platform, Company, Resources, and Legal + social links, with dynamically-injected current year |

## How to Run Locally

This is a fully static site — no build step, no server-side dependencies.

### Option 1: Open directly

Open `index.html` in your browser by double-clicking it or dragging it into a browser window.

### Option 2: Local HTTP server (recommended for testing)

Using Python 3:

```bash
# Navigate to the site directory
cd D:/work/cc/Official-website/20-helix-drug-discovery

# Start a local server
python -m http.server 8000

# Or if you have Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

Using Node.js:

```bash
npx serve D:/work/cc/Official-website/20-helix-drug-discovery
```

## How to Deploy

This site is fully static and can be deployed to any static hosting provider:

- **Netlify**: Drag the site folder to the Netlify UI, or connect a git repository
- **Vercel**: Use `vercel --prod` from the site directory, or connect a git repository
- **GitHub Pages**: Push the files to a `gh-pages` branch or a `docs/` folder
- **AWS S3 + CloudFront**: Upload files to an S3 bucket and configure static website hosting
- **Firebase Hosting**: Use `firebase deploy --only hosting`
- **Any web server**: Copy files to any web server's document root (Apache, Nginx, IIS, etc.)

No build step is required. Simply serve the static files (`index.html`, `styles.css`, `script.js`) from any HTTP server.

## Customization

### Brand Colors

All colors are exposed as CSS custom properties in `:root`. Edit `styles.css` to customize:

```css
:root {
  --color-primary: #2563eb;       /* Primary blue */
  --color-accent: #9333ea;        /* Accent purple */
  --color-ink: #101a33;           /* Dark navy background */
  --color-white: #ffffff;         /* Clinical white */
  /* ... more tokens available */
}
```

### Content

All copy lives in `index.html`. Key sections to customize:

- **Hero**: Find the `<section class="hero">` block for headline, subtitle, and CTAs
- **Features**: Update the 6 feature cards in `<section class="features" id="platform">`
- **Pipeline**: Edit the 4 research pipeline stages in `<section class="pipeline" id="pipeline">`
- **Testimonials**: Replace quotes and author info in `<section class="testimonials">`
- **Pricing**: Adjust tier names, prices, and feature lists in `<section class="pricing" id="pricing">`
- **FAQ**: Add/remove questions in `<section class="faq" id="faq">`
- **Footer**: Update links in `<footer class="site-footer">`

### Partner Logos

Partner logos in the trust bar are inline SVGs. Replace the SVG content in `<section class="trust-bar">` with your own logos.

## Technical Details

- **Zero external dependencies**: No CDN links, no Google Fonts, no external images, no frameworks
- **System font stack**: Uses `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", Arial, sans-serif`
- **All graphics inline SVG**: DNA helix, molecular illustrations, icons, partner logos, avatars
- **Semantic HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`, `<blockquote>`, `<cite>`
- **WCAG AA accessible**: Skip link, ARIA attributes, keyboard navigation, `prefers-reduced-motion` support, `:focus-visible` styles
- **SEO complete**: Unique title, meta description, canonical URL, Open Graph and Twitter Card tags, JSON-LD Organization schema
- **Responsive**: Mobile-first from 320px with `clamp()` fluid typography, CSS Grid and Flexbox layouts
- **Modern CSS**: Custom properties, Grid, Flexbox, `clamp()`, backdrop-filter, CSS gradients
- **Vanilla JS**: ES6 modules pattern with IIFE, no libraries, IntersectionObserver for reveal animations, animated counters, accordion, mobile nav
- **No build step**: Write plain HTML/CSS/JS, open in browser

## File Structure

```
20-helix-drug-discovery/
  index.html    -- Main HTML document (all content and inline SVGs)
  styles.css    -- All CSS styles (custom properties, layout, responsive)
  script.js     -- All JavaScript (interactions, animations, year injection)
  README.md     -- This file
```

## License

Proprietary. All rights reserved. Helix, Inc.
