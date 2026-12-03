/*
  Page copy. All words on the home page live here so they can be edited
  without touching components. Bracketed text is a placeholder.
*/

export type Cta = { label: string; href: string };

export const hero = {
  tagline: "Mastering the craft of design and engineering.",
  subline:
    "Custom websites, apps and SaaS products for local and growing businesses in Orange County, LA and the Inland Empire.",
  primaryCta: { label: "Start a project", href: "/#contact" } satisfies Cta,
  secondaryCta: { label: "See our work", href: "/#work" } satisfies Cta,
};

/* ---------- Trusted by ---------- */

export type ClientLogo = {
  name: string;
  /** Path to the logo in /public (for example "/logos/acme.svg"). Empty shows a placeholder box. */
  logo?: string;
};

// TODO: add up to six real client logos. The section stays hidden while this list is empty.
export const trustedBy = {
  title: "Trusted by",
  clients: [] as ClientLogo[],
};

/* ---------- Selected work and case studies ---------- */

export type CaseStudy = {
  slug: string;
  client: string;
  /** One line shown on the card and near the top of the case study. */
  result: string;
  /** Tag in the card's top left corner. */
  service: string;
  /** Cover image in /public. Empty shows a placeholder. */
  cover?: string;
  title: string;
  summary: string;
  services: string;
  year: string;
  liveSite?: { label: string; href: string };
  challenge: string;
  whatWeDid: string;
  outcome: string;
  /** Two project images in /public. Empty shows placeholders. */
  images?: [string?, string?];
};

function placeholderCaseStudy(n: number): CaseStudy {
  return {
    slug: `case-study-${n}`,
    client: "[Client name]",
    result: "[One-line result]",
    service: "[Service]",
    title: "[Case study title]",
    summary: "[One-line summary]",
    services: "[Services]",
    year: "[Year]",
    challenge: "[Challenge: one or two short paragraphs]",
    whatWeDid: "[What we did: one or two short paragraphs]",
    outcome: "[The outcome: one or two short paragraphs]",
  };
}

// TODO: replace with real case studies. Each slug becomes /work/<slug>.
export const caseStudies: CaseStudy[] = [1, 2, 3, 4].map(placeholderCaseStudy);

export const work = {
  title: "Selected work",
};

export const caseStudyClosing = {
  title: "Want results like these?",
  text: "Let's talk about what we can build for your business.",
};

/* ---------- Services ---------- */

export type Service = {
  name: string;
  description: string;
  deliverables: string[];
};

export const services = {
  title: "Services",
  /** Short strip of specialties shown under the heading. */
  specialties: ["Custom websites", "Web apps", "Mobile apps", "SaaS"],
  items: [
    {
      name: "Websites",
      description:
        "Custom-designed sites that load fast, look sharp on phones and turn visitors into customers.",
      deliverables: ["Custom design (no templates)", "Mobile-first development", "Contact and booking forms"],
    },
    {
      name: "Web apps",
      description:
        "Online tools built around how your business actually works, like portals, booking systems and dashboards.",
      deliverables: ["UX and interface design", "Full-stack development", "Logins and user accounts"],
    },
    {
      name: "Mobile apps",
      description: "iOS and Android apps your customers will keep coming back to.",
      deliverables: ["App design and prototyping", "iOS and Android development", "App Store and Google Play launch"],
    },
    {
      name: "SaaS products",
      description: "Taking a software idea from first sketch to a product people pay for.",
      deliverables: ["Product strategy and MVP scoping", "Subscription billing and accounts", "Scalable architecture"],
    },
    {
      name: "SEO and local search",
      description: "Get found when people nearby search for what you do.",
      deliverables: ["Technical SEO and site speed", "Google Business Profile setup", "Local keyword strategy"],
    },
    {
      name: "Care plans",
      description: "Monthly upkeep so your site stays fast and current.",
      deliverables: ["Hosting", "Content edits each month", "Monthly performance report"],
    },
  ] satisfies Service[],
};

/* ---------- Process ---------- */

export const process = {
  title: "Process",
  steps: [
    {
      name: "Discover",
      text: "We start by learning your business: your customers, your goals and what isn't working today. You'll get a fixed quote with a clear scope and timeline. If something unexpected comes up along the way, we'll talk it through with you before anything changes.",
    },
    {
      name: "Design",
      text: "We design every screen to fit your brand and your customers, starting on mobile. You review real designs, not vague sketches, and we refine them together until they feel right.",
    },
    {
      name: "Build",
      text: "We turn the approved designs into a fast, secure product, built with clean code that's easy to grow. You'll see progress along the way and can test it before anything goes live.",
    },
    {
      name: "Launch",
      text: "We handle the launch, from domain and hosting to app store submission, and make sure everything works on day one. After that, a care plan keeps it running smoothly as your business grows.",
    },
  ],
};

/* ---------- About and team ---------- */

export type TeamMember = { name: string; role: string; photo?: string };

export const about = {
  title: "About",
  story:
    "FlameoMoon officially opened in 2026, but the work behind it goes back a decade. Founder Mayra has spent the last 10 years in design and creative tech, working with tech giants like Nike, Apple and Micron and shaping products from first sketch to shipped code. Along the way, she saw that local and growing businesses deserve the same care and craft as the big brands, and they rarely get it. She started FlameoMoon to change that. Every project gets custom design, solid engineering and a team that genuinely cares how it turns out.",
  // TODO: add the founder photo to /public and set photo (for example "/team/mayra.jpg").
  founder: { name: "Mayra", role: "Founder, Design and Engineering" } satisfies TeamMember,
};

/* ---------- Testimonials ---------- */

export type Testimonial = { quote: string; name: string; company: string };

// Real quotes only. Placeholders until clients approve their words.
export const testimonials = {
  title: "Testimonials",
  items: Array.from(
    { length: 3 },
    (): Testimonial => ({ quote: "[Client quote]", name: "[Client name]", company: "[Company]" }),
  ),
};

/* ---------- Contact ---------- */

export const contact = {
  title: "Contact us",
  intro: "Tell us about your project, and we'll get back to you within 1–3 business days.",
  nextStepsTitle: "What happens next",
  nextSteps: [
    {
      name: "A personal reply",
      text: "Mayra reads every inquiry herself and responds by email, not an auto-reply.",
    },
    {
      name: "A quick intro call",
      text: "We'll set up a short call to learn about your business and goals.",
    },
    {
      name: "Your fixed quote",
      text: "After the call, you'll get a clear scope, timeline and price.",
    },
  ],
  submitLabel: "Send inquiry",
};

/* ---------- Footer ---------- */

export const footer = {
  agencyLine: hero.tagline,
};
