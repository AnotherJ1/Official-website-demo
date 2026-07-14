# Payglide — Embedded Payments Infrastructure

[Payglide](https://payglide.com) is an embedded payments infrastructure platform that lets modern platforms offer end-to-end payment, lending, and card-issuing capabilities through a single REST API. This repository contains the company's marketing website.

## About Payglide

Payglide provides the financial infrastructure building blocks that platforms need to monetize fintech without building a bank from scratch. Our Unified API covers:

- **Payments** — Accept and route payments across cards, ACH, RTP, and digital wallets
- **Card Issuing** — Issue virtual and physical cards branded to your platform
- **Lending** — Offer embedded loans and BNPL at checkout
- **KYC / Identity** — Automated identity verification and AML screening
- **Compliance Engine** — Regulatory reporting and transaction monitoring built in
- **Payouts & Ledger** — Real-time payouts with double-entry sub-ledger tracking

Payglide is PCI DSS Level 1, SOC 2 Type II, and ISO 27001 certified.

## Site Sections

The marketing site is a single-page static site with the following sections:

1. **Header** — Sticky navigation with mobile toggle, nav links, and CTA
2. **Hero** — Headline with payment-flow SVG illustration and interactive API code snippet card
3. **Trust / Compliance Band** — Certification badges (PCI DSS, SOC 2, ISO 27001, GDPR, FedRAMP)
4. **Features Grid** — Six product feature cards with icons
5. **How It Works** — Three-step integration process
6. **Product Deep Dive** — Architecture diagram and detailed product narrative
7. **Stats / Metrics** — Animated counter stats (uptime, latency, coverage, volume)
8. **Testimonials** — Three customer quote cards
9. **Pricing** — Three-tier pricing table (Starter, Growth, Enterprise)
10. **FAQ Accordion** — Keyboard-accessible expandable Q&A
11. **Final CTA** — Conversion band with dark gradient background
12. **Footer** — Multi-column footer with links, social icons, and dynamic copyright year

## How to Run Locally

Because the site is fully static with zero external dependencies, you can open it directly in a browser:

```bash
open index.html
```

Or serve it via Python's built-in HTTP server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

You can also use any other static file server:

```bash
npx serve .
```

## How to Deploy

This is a fully static site — deploy to any static hosting provider:

| Provider | Instructions |
|----------|-------------|
| **Vercel** | Push the folder to a Git repo and import into Vercel; zero config |
| **Netlify** | Drag and drop the folder onto Netlify's deploy area, or connect a Git repo |
| **Cloudflare Pages** | Connect your Git repo and set build command to empty; publish directory to `11-payglide-fintech` |
| **GitHub Pages** | Push the folder to a `gh-pages` branch or use a GitHub Actions workflow |
| **AWS S3 + CloudFront** | Sync the folder to an S3 bucket and point CloudFront at it |
| **Any web server** | Copy the four files to any web server's document root (Apache, Nginx, Caddy) |

No build step, no bundler, no framework dependencies.

## How to Customize

### Colors

All brand colors are exposed as CSS custom properties in `:root` in `styles.css`. Edit these values to rebrand:

```css
--color-primary: #10b981;       /* Emerald green */
--color-accent: #6366f1;        /* Indigo */
--color-ink: #0c1a17;          /* Dark ink */
--color-white: #ffffff;         /* Crisp white */
```

### Content

All page copy lives in `index.html`. Each section is clearly commented. Edit the HTML directly to update text, add testimonials, change pricing tiers, or modify links.

### Adding a section

1. Add a new `<section>` in `index.html` with an appropriate `id` attribute
2. Add corresponding styles in `styles.css`
3. Add the section's `id` to the navigation if desired

### Scripts

`script.js` is vanilla ES6 with no dependencies. It handles:

- Mobile navigation toggle (with `aria-expanded`)
- Scroll-aware sticky header with `requestAnimationFrame`
- Smooth in-page scrolling to anchor targets
- Keyboard-accessible FAQ accordion (closes other open items)
- IntersectionObserver reveal animations (respects `prefers-reduced-motion`)
- Stats counter animation on scroll
- Dynamic footer copyright year via `Date`

## Files

```
├── index.html      — Main HTML document (semantic HTML5 + JSON-LD)
├── styles.css      — All styles (CSS custom properties, grid, flex, responsive)
├── script.js       — Vanilla ES6 JavaScript
└── README.md       — This file
```

## License

Proprietary. Payglide, Inc. All rights reserved.
