# Synthex — Synthetic Data Engineered for Production ML

**Synthex** generates high-fidelity synthetic data for machine learning teams. Our platform produces statistically identical synthetic datasets from real data — eliminating privacy risk, data scarcity, and compliance bottlenecks without sacrificing model performance.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Scatter-plot particle SVG visual, tagline, and dual CTA (waitlist + how-it-works) |
| **Trust / Logo Bar** | Social proof from 5 industry logos |
| **Features Grid** | 6 feature cards: Statistical Fidelity, Privacy by Design, Multi-Modal Generation, Quality Guardrails, Infinite Scale, Developer-First |
| **How It Works** | 4-step workflow (Connect, Configure, Generate, Validate & Deploy) connected by arrows |
| **Before/After Data Cards** | Side-by-side comparison of real vs. synthetic healthcare claims data |
| **Stats / Metrics** | 4 animated counters showing records generated, fidelity %, iteration speed, and privacy guarantee |
| **Testimonials** | 3 customer quotes with star ratings and avatars |
| **Pricing** | 3 tiers: Hobby (free), Pro ($499/mo), Enterprise (custom) |
| **FAQ Accordion** | 6 keyboard-accessible Q&A items |
| **Final CTA Band** | Email signup form with animated "You're on the list!" feedback |
| **Footer** | Product, Company, Legal columns; social links; dynamic copyright year |

## Color Palette

| Role | Value |
|---|---|
| Primary (electric blue) | `#3b82f6` |
| Accent (cyan) | `#22d3ee` |
| Background (deep dark) | `#0a0f1e` |
| Light text | `#e2e8f0` |

To customize, edit the `:root` CSS custom properties in `styles.css`.

## Local Development

Open `index.html` directly in any modern browser:

```
open index.html
```

Or serve via Python:

```bash
cd D:/work/cc/Official-website/14-synthex-data
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment

This is a fully static site with no build step. Deploy to any static hosting provider:

- **Netlify** — drag-and-drop the folder, or connect to your Git repository
- **Vercel** — `vercel` CLI or Git import, zero-config
- **GitHub Pages** — push to `gh-pages` branch or `/docs` folder
- **Cloudflare Pages** — connect Git repository
- **AWS S3 + CloudFront** — upload via `aws s3 sync` and set up CloudFront distribution
- **Any plain HTTP server** — copy the 4 files (`index.html`, `styles.css`, `script.js`, `README.md`) to your web root

## Customization

1. **Branding**: Replace the inline SVG logo in `index.html` with your own.
2. **Copy**: Edit all text content directly in `index.html` — it's plain semantic HTML.
3. **Colors**: Update `:root` variables in `styles.css`.
4. **Pricing**: Modify the 3 `.pricing-card` blocks in `index.html`.
5. **Testimonials**: Add/remove `.testimonial-card` blocks in the testimonials section.
6. **FAQ**: Add/remove `.faq-item` blocks in the FAQ section.
7. **Waitlist form**: Connect the `.cta-form` submission to your backend by editing the `script.js` submit handler.

## Technical Notes

- **No external dependencies** — fully self-contained. No CDN, no frameworks, no build step.
- **Mobile-first responsive** — works from 320px to 4K desktop.
- **Accessible** — WCAG AA target, semantic landmarks, skip link, `aria-expanded` on mobile nav and FAQ, keyboard navigation, `prefers-reduced-motion` support, visible `:focus-visible` styles.
- **SEO** — unique title, meta description, canonical URL, Open Graph and Twitter Card tags, JSON-LD Organization schema.
- **Browser support** — All modern browsers (Chrome, Firefox, Safari, Edge). Not tested on IE11.
