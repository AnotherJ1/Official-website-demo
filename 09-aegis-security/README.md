# Aegis Security — AI-Powered Cyber Threat Detection & Autonomous Response

**Aegis** is an early-stage startup building the next generation of AI-native cybersecurity detection and response. This website is the company's public marketing front — a fully static, self-contained, production-ready landing page.

## What Aegis Does

Aegis combines behavioral AI with autonomous response to detect and neutralize cyber threats in real-time. The platform ingests data from any source (SIEM, network, endpoint, cloud, identity), analyzes it with proprietary ML models, and executes autonomous playbooks to contain threats — all in under two seconds.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Shield/radar SVG visual with value proposition and dual CTAs |
| **Trust Bar** | Logo row of partner/trust signals |
| **Features Grid** | Six capability cards (real-time detection, autonomous response, behavioral AI, zero-trust integration, threat intelligence, automated forensics) |
| **How It Works** | Four-step pipeline (Ingest -> Analyze -> Detect -> Respond) with connector arrows |
| **Threat Timeline / Deep Dive** | Annotated real-time incident timeline showing a credential-theft attack neutralized in 18 seconds (alert cards with severity badges) |
| **Metrics + Alert Cards** | Animated stats (99.7% detection rate, 1.8s response, etc.) plus three high-contrast severity-coded incident cards |
| **Testimonials** | Three customer quotes with star ratings |
| **Pricing** | Three-tier (Starter $2,500/mo, Professional $6,500/mo, Enterprise custom) with feature lists |
| **FAQ** | Keyboard-accessible accordion with 8 questions |
| **Final CTA** | Demo request band |
| **Footer** | Multi-column sitemap, contact info, social links, dynamic copyright year |

## How to Run Locally

This is a fully static site with zero build step. Open the file directly in your browser:

```
open D:/work/cc/Official-website/09-aegis-security/index.html
```

Or serve it via a local HTTP server (recommended for proper relative path resolution):

```bash
# Python 3
python -m http.server 8000 --directory D:/work/cc/Official-website/09-aegis-security

# Node.js (requires npx)
npx serve D:/work/cc/Official-website/09-aegis-security

# PHP
php -S localhost:8000 -t D:/work/cc/Official-website/09-aegis-security
```

Then open `http://localhost:8000` in your browser.

## How to Deploy

As a fully static site, it deploys to any static hosting provider with zero configuration:

- **Netlify**: Drag the `09-aegis-security` folder to [app.netlify.com](https://app.netlify.com)
- **Vercel**: `vercel D:/work/cc/Official-website/09-aegis-security`
- **GitHub Pages**: Push the contents of `09-aegis-security` to a `gh-pages` branch
- **AWS S3 + CloudFront**: `aws s3 sync D:/work/cc/Official-website/09-aegis-security s3://your-bucket`
- **Any web server**: Copy the folder contents to your web root

Set the canonical domain in `index.html` by updating the `link[rel="canonical"]` href.

## Customization Guide

### Colors

All colors are exposed as CSS custom properties in `:root` in `styles.css`. The assigned palette:

| Token | Value | Purpose |
|---|---|---|
| `--color-primary` | `#dc2626` | Primary brand (crimson red) |
| `--color-primary-hover` | `#b91c1c` | Primary hover state |
| `--color-accent` | `#f97316` | Accent (orange) |
| `--color-bg` | `#111318` | Page background (charcoal dark) |
| `--color-bg-alt` | `#171a1f` | Alternating section background |
| `--color-bg-card` | `#1a1d23` | Card/panel background |
| `--color-text` | `#e8eaed` | Primary text |
| `--color-text-muted` | `#9aa0a8` | Secondary/muted text |

To customize, edit the `:root` block in `styles.css`. The gradient text effects use `var(--color-primary)` and `var(--color-accent)`, so updating those two values will cascade across the entire site.

### Content

- **Copy**: All marketing text lives in `index.html`. Each section is clearly labeled with comments.
- **Logos**: Trust-bar logos, social icons, and the shield/radar illustration are all inline SVGs in `index.html`.
- **Pricing**: Update amounts and feature lists in the three pricing `<article>` elements.
- **FAQ**: Add or remove `<details>` elements in the FAQ section.

### Scripts

All JavaScript lives in `script.js` and is organized into clearly labeled sections:
1. Footer year injection
2. Mobile nav toggle (with `aria-expanded` and keyboard Escape support)
3. FAQ accordion keyboard accessibility
4. Smooth scroll for anchor links
5. Scroll-aware sticky header (with `requestAnimationFrame` throttling)
6. IntersectionObserver reveal-on-scroll (respects `prefers-reduced-motion`)
7. Metrics counter animation (with cubic ease-out and IO triggering)
8. Console branding easter egg

### Accessibility

The site targets WCAG AA compliance:
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Skip link visible on focus
- `aria-expanded` on mobile nav toggle and FAQ summary buttons
- Keyboard-navigable mobile menu (Escape to close)
- `:focus-visible` outlines on all interactive elements
- `prefers-reduced-motion` respected throughout (CSS + JS)
- Sufficient color contrast ratios against the dark background

## File Structure

```
09-aegis-security/
├── index.html      # Complete HTML document (all sections, inline SVGs, JSON-LD)
├── styles.css      # All styles (CSS custom properties, grid, responsive)
├── script.js       # Vanilla ES6 JavaScript (no dependencies)
└── README.md       # This file
```

No external dependencies, no build step, no CDN links. Everything is self-contained.

---

Built for Aegis Security — an AI-native cybersecurity detection and response company.
