# Frameon — AI-Powered Marketing Video Generation

**Frameon** is an early-stage startup building an AI platform that transforms blogs, scripts, and product links into polished, on-brand marketing videos. No studio, no crew, no editing skills required.

This repository contains the static marketing website for Frameon.

## Site Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Header** | Sticky nav with logo, primary navigation, and CTA button |
| 2 | **Hero** | Bold centered hero with gradient play-button SVG and video-frame gallery grid |
| 3 | **Trust Bar** | Logo showcase of fictional partner companies |
| 4 | **Features** | 6-card grid: AI Script-to-Video, Smart Brand Kit, Voice Clone, Multi-Format Export, Analytics Dashboard, Team Collaboration |
| 5 | **How It Works** | 3-step flow: Paste Content, Customise With Your Brand, Export & Share |
| 6 | **Deep Dive** | Product technology section with AI pipeline diagram |
| 7 | **Stats** | Animated counter metrics (videos created, active marketers, hours saved, satisfaction rate) |
| 8 | **Testimonials** | 3 customer quote cards with star ratings |
| 9 | **Pricing** | 3-tier pricing: Starter (free), Pro ($29/mo, featured), Enterprise (custom) |
| 10 | **FAQ** | Keyboard-accessible accordion with 8 questions |
| 11 | **CTA Band** | Final call-to-action band |
| 12 | **Footer** | 4-column footer with brand, product links, resources, company info, social icons, and dynamic copyright year |

## How to Run Locally

Because the site is fully static with zero external dependencies, you have several options:

### Option 1: Open directly

```
open index.html
```

Or double-click `index.html` in your file explorer.

### Option 2: Python HTTP server (recommended for testing)

```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

### Option 3: Node.js

```bash
npx serve .
```

## How to Deploy

Since the site is fully static HTML/CSS/JS, you can deploy to any static host:

| Host | Instructions |
|------|-------------|
| **Vercel** | Connect your Git repo, Vercel auto-detects static output |
| **Netlify** | Drag-and-drop the folder, or connect Git |
| **Cloudflare Pages** | Connect Git repo, framework preset: "None" |
| **GitHub Pages** | Push to a `gh-pages` branch or use `/docs` folder in your repo |
| **AWS S3 + CloudFront** | Sync the folder to an S3 bucket and point CloudFront at it |
| **Any web server** | Copy the four files to your server's document root |

## How to Customise

### Colors

Edit the CSS custom properties in `:root` in `styles.css`:

```css
:root {
  --color-primary: #db2777;     /* Magenta */
  --color-accent: #7c3aed;     /* Purple */
  --color-ink: #1a0f22;        /* Near-black */
  /* ... */
}
```

### Content

All marketing copy lives in `index.html` — find and replace any section's text directly in the semantic HTML tags.

### Images and Icons

All visuals are inline SVGs in `index.html`. Replace any `<svg>...</svg>` block with your own SVG or an `<img>` tag if you switch to external images (note: external images would break the self-contained requirement).

### Script Behavior

Open `script.js` — features include mobile nav toggle, FAQ accordion, smooth scroll, scroll-aware header, IntersectionObserver reveal animations, animated stat counters, and dynamic footer year. Each is wrapped in a guarded IIFE block you can comment out individually.

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA, WCAG AA, Open Graph / Twitter Card / JSON-LD structured data
- **CSS3** — Custom properties, Grid, Flexbox, `clamp()` fluid sizing, mobile-first responsive, `prefers-reduced-motion` support
- **Vanilla ES6 JS** — No frameworks, no build step, zero external dependencies

## File Structure

```
06-frameon-video-ai/
├── index.html     (complete marketing page)
├── styles.css     (all styles, ~900 lines)
├── script.js      (all JS, ~200 lines)
└── README.md      (this file)
```

## License

Proprietary. All rights reserved &copy; Frameon, Inc.
