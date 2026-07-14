# Recruify — AI-Powered Hiring Automation

**Recruify** is an early-stage AI recruiting & hiring automation platform that helps companies source, screen, schedule, and hire top talent faster. This repository contains the static marketing website for Recruify.

## What Recruify Does

Recruify automates the busywork of recruiting so hiring teams can focus on what matters: connecting with great candidates. The platform uses AI to:

- **Source** candidates across 20+ job boards and professional networks
- **Screen** resumes with intelligent NLP parsing and bias-reduced match scoring
- **Engage** candidates with personalized automated outreach sequences
- **Schedule** interviews by syncing calendars and finding mutual availability
- **Hire** faster with offer-letter drafting and onboarding handoff management

## Site Sections

| Section | Description |
|---|---|
| **Hero** | Headline, CTA buttons, and decorative people-avatar SVG group |
| **Trust Bar** | Logo strip showing companies that trust Recruify |
| **Features** | Six feature cards with icons (Smart Sourcing, Resume Intelligence, Auto-Scheduling, Automated Outreach, Skill Assessments, Analytics Dashboard) |
| **How It Works** | Four-step funnel pipeline (Source, Screen, Engage, Hire) with narrowing visual bars |
| **Product Deep Dive** | Side-by-side content + interactive mock card showing AI match scores for sample candidates |
| **Stats** | Animated counter metrics (78% faster time-to-hire, 40% more applicants, 12h saved/week, 95% satisfaction) |
| **Testimonials** | Three customer quote cards with star ratings and avatar SVGs |
| **Pricing** | Three-tier pricing table (Free, $79/mo Professional, $249/mo Enterprise) with featured plan highlight |
| **FAQ** | Keyboard-accessible accordion with six common questions |
| **Final CTA** | Email capture form with friendly demo handler |
| **Footer** | Four-column layout with brand, product links, company links, legal links, social icons, and dynamic copyright year |

## Running Locally

This is a fully static site with no build step. You can open it directly in your browser:

```bash
# Option 1: Open directly
open index.html

# Option 2: Serve with a local HTTP server (recommended for full functionality)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Deploying

The site is pure HTML/CSS/JS and works with any static host:

- **Netlify**: Drag the folder onto Netlify Drop, or connect a Git repo
- **Vercel**: `vercel --prod` from the site directory
- **GitHub Pages**: Push to a `gh-pages` branch or use the `/docs` folder
- **Cloudflare Pages**: Connect your Git repository and set build command to empty
- **AWS S3 + CloudFront**: Sync the folder to an S3 bucket and point CloudFront at it

No build command is needed — the files are served as-is.

## Customizing

### Colors

The brand color palette is defined as CSS custom properties in `:root` inside `styles.css`. Edit these values to rebrand:

```css
:root {
  --color-primary: #f43f5e;    /* Friendly coral */
  --color-primary-hover: #e11d48;
  --color-accent: #fb923c;     /* Warm orange */
  --color-accent-hover: #f97316;
  --color-ink: #2b1f22;        /* Dark brown text */
  --color-ink-soft: #4a3f42;
  --color-ink-muted: #7a6f72;
  --color-cream: #fff7f2;      /* Warm cream background */
  --color-cream-alt: #fef0e8;
  --color-white: #ffffff;
}
```

### Content

All marketing copy lives in `index.html`. Each section is clearly commented. Edit the text inside the HTML elements to update messaging.

### Layout

The layout uses CSS Grid and Flexbox throughout. Key breakpoints are at 968px, 768px, 600px, and 500px. The layout archetype uses warm, human, rounded cards with a funnel/pipeline visual for the "how it works" section.

## Technical Details

- **No external dependencies** — zero CDN links, no Google Fonts, no external images or JS
- **System font stack** — renders reliably across all operating systems
- **Inline SVG** — all icons, logos, and avatars are inline SVGs
- **No build step** — plain HTML5, modern CSS, vanilla ES6 JavaScript
- **Mobile-first responsive** — works from 320px to large desktop
- **Accessible** — WCAG AA target: semantic landmarks, skip link, ARIA attributes, keyboard navigation, focus-visible styles, prefers-reduced-motion support
- **SEO** — unique title, meta description, canonical URL, Open Graph + Twitter Card tags, JSON-LD Organization schema

## File Structure

```
10-recruify-hiring/
├── index.html    # Main HTML document with all content
├── styles.css    # All styles (no external CSS files)
├── script.js     # All JavaScript functionality
└── README.md     # This file
```

## License

This is a marketing website for Recruify, an early-stage startup. All rights reserved.
