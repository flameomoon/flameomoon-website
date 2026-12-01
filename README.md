# Flameomoon website

Marketing site for a web agency serving small and local businesses in Orange County, Los Angeles and the Inland Empire. Built mobile first with Next.js and TypeScript. Planned domain: flameomoon.io. Planned hosting: Cloudflare.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

Requires Node 20 or newer.

## Changing the brand

The brand designer's choices should only touch these files:

| What | Where |
| --- | --- |
| Colors, type scale, spacing, radii | `src/styles/tokens.css` |
| Font files and families | `src/config/fonts.ts` |
| Logo | `src/components/brand/Logo.tsx` |
| Agency name, nav, contact details, links | `src/config/site.ts` |
| Page copy | `src/content/home.ts` |

Components use design tokens (`var(--color-accent)` and so on), never raw colors or font names. Change a token and every component follows.

## Components

- `components/ui`: Container, Section and SectionHeading, Button (link or button, three looks, two sizes), StartProjectButton, icons.
- `components/layout`: Header (with menu), MenuOverlay, Footer.
- `components/sections`: one component per page section.
- `components/brand`: Logo.

## Status

Built: project foundation, design tokens, header with full-screen menu, desktop side navigation, footer, and every home page section from the wireframes (hero, Trusted by, Selected work carousel, Services accordion, Process, About and team, Testimonials, Contact form), plus case study pages at `/work/<slug>`.

Still to do: real content for every bracketed placeholder, sending the contact form, Google Tag Manager and Search Console setup, privacy page.

## Notes

- Mobile (390 px) is designed first. Tablet starts at 768 px and desktop at 1100 px.
- The "Start a project" button scrolls to the Contact form and focuses its first field (`#contact`, `#contact-name`).
- Bracketed text and empty contact fields are placeholders waiting for real content.
- Hosting on Cloudflare will need an adapter; it is added at deploy time.
