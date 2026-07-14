# Trellis — Autonomous AI Sales Agent (SDR) Website

## About Trellis

Trellis is an autonomous AI sales development representative (SDR) platform that helps B2B companies fill their pipeline on autopilot. Trellis prospects, personalizes outreach, and books meetings at 10x the scale of a human SDR team — entirely without human intervention.

Built for early-stage and mid-market revenue teams, Trellis integrates with Salesforce, HubSpot, and Outreach to automate the entire outbound sales development process from ideal customer profile (ICP) definition to meeting booking.

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Value proposition with outreach-sequence SVG illustration and key metrics |
| **Trust/Logo Bar** | Social proof with brand logos |
| **Features Grid** | 6 feature cards: Intelligent Prospecting, Multi-Channel Sequences, Smart Personalization, Real-Time Reply Detection, CRM Sync, Analytics Dashboard |
| **How It Works** | 5-step chevron layout from ICP definition to meetings booked |
| **Product Deep Dive** | Side-by-side comparison of traditional SDR teams vs. Trellis AI with cost savings |
| **Stats/ROI Band** | 4 key metrics (10x meetings, 80% less work, 3.2x reply rates, $40k avg pipeline) |
| **Testimonials** | 3 customer quote cards with star ratings |
| **Pricing** | 3-tier pricing (Starter $499, Growth $1,499, Enterprise Custom) |
| **FAQ Accordion** | 6 keyboard-accessible questions |
| **CTA Band** | Final conversion call-to-action |
| **Footer** | Multi-column footer with social links, sitemap, and dynamic copyright year |

## How to Run Locally

### Option 1: Open directly

Open `index.html` in your browser. All files are fully self-contained with no build step or external dependencies.

### Option 2: Local HTTP server (recommended for testing)

```bash
# Python 3
python -m http.server 8000 --directory .

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (with npx)
npx serve .
```

Then open `http://localhost:8000` in your browser.

## How to Deploy

Trellis is a fully static site — deploy to any static hosting provider:

| Provider | Instructions |
|---|---|
| **Netlify** | Drag the folder onto Netlify Drop, or connect a Git repo |
| **Vercel** | `npx vercel --prod` or import Git repo |
| **Cloudflare Pages** | Connect Git repo, set build command to empty, publish directory to `.` |
| **GitHub Pages** | Push to a `gh-pages` branch or use Actions |
| **AWS S3 + CloudFront** | Sync folder to S3 bucket, enable static hosting |
| **Any static server** | Copy the 4 files to your web root |

## How to Customize

### Colors

Edit the CSS custom properties in `styles.css` under the `:root` block:

```css
:root {
  --primary: #7c3aed;       /* Main brand color */
  --primary-dark: #6d28d9;  /* Hover state */
  --primary-light: #a78bfa; /* Light variant */
  --accent: #ec4899;        /* Accent color */
  --ink: #1d1330;           /* Text color */
  --surface: #f8f6ff;       /* Page background */
  --surface-lilac: #ede9fe; /* Card/lilac surface */
}
```

### Content

All marketing copy lives in `index.html` — edit the text directly in each section. The FAQ answers, testimonial quotes, feature descriptions, and pricing details are all plain HTML.

### Layout

- The step chevrons in the "How It Works" section are styled via `.steps-chevron` in CSS. They stack vertically on mobile.
- The features grid uses CSS Grid with `auto-fit` — add or remove `.feature-card` articles and they auto-arrange.
- The stats band uses a four-column grid that collapses to two then one column at smaller breakpoints.

### Scripts

All JavaScript is in `script.js`:
- Mobile nav toggle with `aria-expanded`
- FAQ accordion with keyboard support
- Smooth scroll for anchor links
- Scroll-aware sticky header class toggling
- IntersectionObserver-based reveal-on-scroll (respects `prefers-reduced-motion`)
- Dynamic footer year

## File Structure

```
19-trellis-sales-ai/
  index.html    — Complete HTML5 marketing site
  styles.css    — All styles, custom properties, responsive grid
  script.js     — Vanilla ES6 interactivity
  README.md     — This file
```

## Requirements

- No build step
- No external dependencies or CDN links
- No frameworks — plain HTML5, modern CSS, vanilla ES6 JS
- Mobile-first responsive (320px and up)
- WCAG AA accessible
- SEO-optimized with JSON-LD structured data
