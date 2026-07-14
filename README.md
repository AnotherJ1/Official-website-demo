# Startup Website Collection — 20 Enterprise-Grade Static Sites

A curated collection of **20 production-ready marketing websites**, each for a distinct early-stage startup direction that is well-suited to a small (<10 person) team. Every site is a **fully static, self-contained** build (HTML + CSS + vanilla JS), with **no build step, no frameworks, and no external network dependencies** — deployable to any static host.

## Why these directions

Each concept was chosen because a lean team can realistically ship it and there is strong 2025–2026 demand: software-leveraged, mostly AI-native, B2B-friendly, and monetizable early. No two sites share a sector, name, palette, or layout.

## The 20 sites

| # | Folder | Company | Sector |
|---|--------|---------|--------|
| 01 | [`01-nimbus-voice-ai`](./01-nimbus-voice-ai) | Nimbus | AI voice agents for customer support |
| 02 | [`02-verdex-carbon`](./02-verdex-carbon) | Verdex | Carbon accounting & ESG reporting |
| 03 | [`03-scripta-clinical-ai`](./03-scripta-clinical-ai) | Scripta | Ambient AI clinical scribe |
| 04 | [`04-forge-devtools`](./04-forge-devtools) | Forge | Autonomous AI coding agent |
| 05 | [`05-lexi-legal-ai`](./05-lexi-legal-ai) | Lexi | AI contract review (legaltech) |
| 06 | [`06-frameon-video-ai`](./06-frameon-video-ai) | Frameon | AI marketing-video generation |
| 07 | [`07-voltcell-energy`](./07-voltcell-energy) | Voltcell | Battery / energy-storage analytics |
| 08 | [`08-cortex-vectordb`](./08-cortex-vectordb) | Cortex | Vector database / AI data infra |
| 09 | [`09-aegis-security`](./09-aegis-security) | Aegis | AI cybersecurity detection & response |
| 10 | [`10-recruify-hiring`](./10-recruify-hiring) | Recruify | AI recruiting / hiring automation |
| 11 | [`11-payglide-fintech`](./11-payglide-fintech) | Payglide | Embedded finance / payments API |
| 12 | [`12-draftloop-creator`](./12-draftloop-creator) | Draftloop | Creator content workflow |
| 13 | [`13-atlasops-revops`](./13-atlasops-revops) | Atlas Ops | RevOps analytics for GTM teams |
| 14 | [`14-synthex-data`](./14-synthex-data) | Synthex | Synthetic data for ML |
| 15 | [`15-groundstate-robotics`](./15-groundstate-robotics) | Groundstate | Robotics fleet management |
| 16 | [`16-vitalis-health`](./16-vitalis-health) | Vitalis | Longevity / preventive health |
| 17 | [`17-orbital-geospatial`](./17-orbital-geospatial) | Orbital | Geospatial / satellite analytics |
| 18 | [`18-ledgerlite-accounting`](./18-ledgerlite-accounting) | Ledgerlite | SMB accounting automation |
| 19 | [`19-trellis-sales-ai`](./19-trellis-sales-ai) | Trellis | Autonomous AI sales agent |
| 20 | [`20-helix-drug-discovery`](./20-helix-drug-discovery) | Helix | AI drug discovery |

## What every site includes

- **Fully static & self-contained** — no CDN, no external fonts/images; inline SVG logos, icons, and illustrations; system font stack.
- **Responsive** — mobile-first, works from 320px to large desktop.
- **Accessible (WCAG AA)** — semantic landmarks, skip link, ARIA on interactive elements, keyboard-navigable nav + FAQ accordion, visible focus, `prefers-reduced-motion` honored.
- **SEO-ready** — unique title, meta description, canonical, Open Graph + Twitter cards, JSON-LD Organization schema.
- **Complete sections** — sticky header, hero, trust bar, features, how-it-works, product deep-dive, stats, testimonials, 3-tier pricing, FAQ accordion, final CTA, multi-column footer.
- **Vanilla JS** — mobile nav toggle, FAQ accordion, smooth scroll, scroll-aware header, IntersectionObserver reveal animations, dynamic footer year.

## Project structure

```
Official-website/
├── README.md                     ← you are here
├── 01-nimbus-voice-ai/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
├── 02-verdex-carbon/
│   └── ...
└── ... (20 folders total)
```

## Run any site locally

Open the folder's `index.html` directly, or serve it:

```bash
cd 01-nimbus-voice-ai
python -m http.server 8000
# visit http://localhost:8000
```

## Deploy

Because each site is pure static output, deployment is drag-and-drop:

- **Netlify / Vercel** — point at the site folder; no build command needed.
- **GitHub Pages** — push the folder contents to a Pages branch.
- **AWS S3 + CloudFront** — `aws s3 sync <folder>/ s3://your-bucket/ --delete`.
- **nginx / any web server** — copy the folder into the web root.

## Customization

Each site exposes its color palette as CSS custom properties in `:root` (see the site's `styles.css`), so rebranding is a matter of editing a few variables. Copy lives directly in `index.html`. See each folder's own `README.md` for site-specific notes.

## License

Each site is provided as a template. Add your own license before commercial use.
