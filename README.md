# FlameoMoon website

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

Built: project foundation, design tokens, header with full-screen menu on phones and tablets and page links across the top on desktop, footer, and every home page section from the wireframes (hero, Trusted by, Selected work carousel, Services accordion, Process, About and team, Testimonials, Contact form), plus case study pages at `/work/<slug>`.

Hero and Trusted by follow a poster-style layout (big headline, text-link actions, service labels, full-width wordmark; Trusted by as cards with an invite card). Services are big all-caps rows that open into a "What we do" list, under a "+ SERVICES +" eyebrow heading (`SectionHeading variant="eyebrow"`). The footer has Pages / Connect / Contact columns and the shared `Wordmark` under a periwinkle mountain range (`Mountains`). Process is now "Our approach": a rounded card with a big statement over faint contour lines, then four numbered steps. Contact opens with a centered "+ CONTACT +" label and big headline above the form. Selected work is a stack of large sticky cards. About is a founder card beside the story. A new FAQ section (drafted answers, marked DRAFT in `src/content/home.ts`) sits before Contact. Testimonials stay hidden until real quotes are added. Motion: content fades up as it scrolls in (`reveal()` in `src/lib/reveal.ts`, run by `RevealObserver`), big statements light up word by word (`LitWords`, pure CSS), the hero eases in on load and the footer mountains trace themselves in. All of it is skipped for visitors who prefer reduced motion. Display font is Outfit; periwinkle is the main accent and orange is used sparingly.

Still to do: real content for every bracketed placeholder (case studies and covers, founder photo, testimonials, logo), a review of the drafted FAQ answers, sending the contact form, Google Tag Manager and Search Console setup, privacy page.

## Notes

- Mobile (390 px) is designed first. Tablet starts at 768 px and desktop at 1100 px.
- The "Start a project" button scrolls to the Contact form and focuses its first field (`#contact`, `#contact-name`).
- Bracketed text and empty contact fields are placeholders waiting for real content.
- Hosting on Cloudflare will need an adapter; it is added at deploy time.
