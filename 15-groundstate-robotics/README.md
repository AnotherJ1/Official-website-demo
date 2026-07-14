# Groundstate — Robotics Fleet Management Platform

## About Groundstate

Groundstate is an early-stage startup building a unified fleet management platform for robotics teams. We give operators, engineers, and executives one dashboard to deploy, monitor, and orchestrate robot fleets at any scale — from a handful of units to thousands across distributed sites.

The platform supports ROS 2, ROS 1, MQTT, REST, and gRPC out of the box, normalizes telemetry across different robot manufacturers, and provides real-time fleet maps, mission planning, OTA updates, performance analytics, anomaly detection, and post-mission replay.

## Site Sections

| Section        | Description |
|---------------|-------------|
| **Hero**       | Full-screen headline with fleet-map SVG illustration, tagline, and dual CTAs. |
| **Trust Bar**  | Logo row of fictional industry partners (AeroBot, Nexus Robotics, SkyGrid, TerraWorks, DeepLabs). |
| **Features**   | Six-card grid covering: real-time fleet map, performance analytics, OTA updates, mission planning, health diagnostics, and multi-fleet orchestration. |
| **How It Works** | Three-step numbered flow: Connect Robots → Configure & Deploy → Monitor & Command. |
| **Deep Dive**  | Two-column product deep-dive with an operations dashboard SVG and four key value props with checkmark lists. |
| **Stats**      | Four KPI stats (500+ robots, 99.97% uptime, 50K+ missions, 8x faster response) with safety orange borders. |
| **Testimonials** | Three customer quote cards with star ratings, realistic testimonials, and avatar placeholders. |
| **Pricing**    | Three tiers (Starter $299/mo, Professional $999/mo featured, Enterprise Custom) with feature lists and CTAs. |
| **FAQ**        | Accordion with six questions covering middleware support, onboarding speed, multi-manufacturer fleets, security, offline operation, and cancellations. |
| **CTA Band**   | Final call-to-action band with early access and sales contact links. |
| **Footer**     | Five-column footer with brand, product links, company, resources, legal, social icons, and dynamic copyright year. |

## How to Run Locally

Because this is a fully static site (no build step), you can open it directly in your browser or serve it with any static file server.

### Option 1: Open directly

```
open index.html
```

### Option 2: Python HTTP server

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Option 3: Node.js HTTP server

```bash
npx serve .
```

## How to Deploy

The site is fully static and can be deployed to any static hosting provider:

- **Netlify**: Drag-and-drop the site folder onto `app.netlify.com`.
- **Vercel**: Run `vercel` or connect your Git repository.
- **GitHub Pages**: Push to a `gh-pages` branch or use the `/docs` folder.
- **Cloudflare Pages**, **AWS S3 + CloudFront**, **Firebase Hosting**, or any other static host.

No build command is needed — the HTML, CSS, and JS files are served as-is.

## How to Customize

### Colors

Edit the CSS custom properties in `:root` in `styles.css`:

```css
:root {
  --color-primary: #ea580c;       /* Safety orange */
  --color-primary-dark: #c2410c;
  --color-primary-light: #fb923c;
  --color-accent: #475569;        /* Steel gray */
  --color-accent-dark: #334155;
  --color-accent-light: #64748b;
  --color-ink: #1c2127;
  --color-surface: #f1f5f9;       /* Industrial light gray */
  /* ... */
}
```

### Typography

The site uses the system font stack. To use custom fonts, update `--font-body` and `--font-heading` in `:root`:

```css
--font-body: "Inter", system-ui, sans-serif;
--font-heading: "Inter", system-ui, sans-serif;
```

If loading from a CDN, ensure you add the corresponding `@import` or `<link>` tag — but note that this breaks the zero-network-dependency requirement.

### Content

All copy lives in `index.html`. Sections are clearly commented and easy to find. The SVG illustrations are inline — edit the `<svg>` elements directly.

### Behavior

JavaScript functionality (`script.js`):

- Mobile nav toggle (`aria-expanded`, keyboard Escape to close)
- FAQ accordion keyboard support (Enter/Space)
- Smooth scroll for same-page anchor links
- Scroll-aware sticky header class toggle
- `IntersectionObserver` reveal-on-scroll (respects `prefers-reduced-motion`)
- Dynamic footer year via `new Date().getFullYear()`

## File Structure

```
15-groundstate-robotics/
  index.html    — Complete HTML document (semantic landmarks, SEO meta, JSON-LD, ARIA)
  styles.css    — All styles (custom properties, responsive, accessibility)
  script.js     — Vanilla ES6 JS (no dependencies)
  README.md     — This file
```

## Requirements Met

- Zero external network dependencies (no CDN, no fonts, no images, no external JS/CSS)
- All icons and illustrations are inline SVG
- Plain semantic HTML5, modern CSS (grid, flex, clamp, custom properties), vanilla ES6 JS
- Responsive mobile-first (320px to large desktop)
- WCAG AA: skip link, semantic landmarks, ARIA, keyboard nav, `:focus-visible`, `prefers-reduced-motion`
- SEO: title, meta description, canonical, Open Graph, Twitter Card, JSON-LD Organization schema
- Color palette strictly applied
- Industrial layout archetype with robot/fleet-map SVGs, rugged card borders, status-grid metrics
