# Scripta — Ambient AI Clinical Documentation Scribe

**Scripta** is an ambient AI clinical documentation scribe for healthcare providers. It listens to patient encounters in real time and automatically generates HIPAA-compliant structured clinical notes (SOAP, BIRP, DAP, or custom formats). Built by emergency medicine physicians, Scripta saves clinicians 4.2 hours per day on documentation.

## Live Site

The site is fully static and can be opened directly in any browser.

## Sections

| Section          | Description |
|------------------|-------------|
| **Hero**          | Left-aligned heading with a phone SVG mockup on the right; primary CTA and badge. |
| **Trust / Logo Bar** | Placeholder logos for health systems using Scripta. |
| **Features**      | 6-card grid covering ambient listening, SOAP auto-generation, EHR integration, specialty templates, real-time drafts, and HIPAA compliance. |
| **How It Works**  | Numbered vertical timeline: Start visit, Listen & structure, Review & sign. |
| **Product Deep Dive** | Two-column layout: feature list (multi-speaker diarization, ICD-10 extraction, custom note styles, offline resilience) plus animated stat counters. |
| **Testimonials**   | 3-column quote cards with star ratings and author attribution. |
| **Pricing**       | 3-tier pricing table: Starter ($99/mo), Professional ($199/mo), Enterprise (custom). |
| **FAQ**           | Keyboard-accessible accordion covering HIPAA, EHR integration, accuracy, offline mode, customization. |
| **Final CTA**     | Dark call-to-action card with email signup form. |
| **Footer**        | Multi-column footer with product/company/support/legal links, social icons, and auto-updated copyright year. |

## How to Run Locally

The site has zero dependencies -- no build tools, no package manager, no CDN.

### Option 1: Open directly

```
open index.html
```

### Option 2: Local HTTP server (recommended for testing)

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then visit `http://localhost:8000/` in your browser.

## How to Deploy

The site is fully static and can be deployed to any static hosting provider:

- **Netlify**: Drag `index.html`, `styles.css`, and `script.js` into the deploy UI, or connect a git repo.
- **Vercel**: `vercel --prod` (zero-config).
- **AWS S3 + CloudFront**: Upload the 3 files to an S3 bucket and enable static website hosting.
- **GitHub Pages**: Push the files to a `gh-pages` branch or use `/docs` folder.
- **Any web server**: Copy the 3 files to your server's public directory.

No build step required.

## How to Customize

### Colors

All colors are exposed as CSS custom properties in `:root`. Edit `styles.css` to change the palette:

```css
:root {
  --color-primary: #0d9488;
  --color-accent: #0369a1;
  --color-ink: #0f2830;
  /* ... */
}
```

### Content

Open `index.html` and edit the markup directly. All content is plain semantic HTML5 with no templating.

### Typography

The site uses the system font stack. To use a custom font, add a `@font-face` declaration in `styles.css` and update `--font-sans`.

## File Structure

```
03-scripta-clinical-ai/
  index.html    -- Main HTML document (all content, inline SVG icons)
  styles.css    -- Complete responsive stylesheet (CSS custom properties)
  script.js     -- Vanilla ES6 JS (nav toggle, FAQ accordion, scroll, reveal, counters, footer year)
  README.md     -- This file
```

## Browser Support

- Chrome, Firefox, Safari, Edge (last 2 major versions)
- IE11 is not supported

## Accessibility

- Semantic landmarks (header, nav, main, section, footer)
- Skip navigation link
- ARIA attributes on mobile nav toggle and FAQ accordion
- Keyboard-navigable mobile nav and FAQ
- `:focus-visible` styles on all interactive elements
- `prefers-reduced-motion` support throughout
- WCAG AA contrast ratios

## License

Proprietary -- Scripta Health, Inc.
