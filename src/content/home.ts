/*
  Page copy. All words on the home page live here so they can be edited
  without touching components. Bracketed text is a placeholder.
*/

export type Cta = { label: string; href: string };

export const hero = {
  tagline: "Mastering the craft of design and engineering.",
  primaryCta: { label: "Start a project", href: "/#contact" } satisfies Cta,
  secondaryCta: { label: "See our work", href: "/#work" } satisfies Cta,
};

/* ---------- Trusted by ---------- */

export type ClientLogo = {
  name: string;
  /** Path to the logo in /public (for example "/logos/acme.svg"). Empty shows a placeholder box. */
  logo?: string;
};

// TODO: six real client logos.
export const trustedBy = {
  title: "Trusted by",
  clients: Array.from({ length: 6 }, (_, i): ClientLogo => ({ name: `[Client ${i + 1}]` })),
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
  title: "[Want a result like this?]",
  text: "[Short line inviting a project inquiry]",
};

/* ---------- Services ---------- */

export type Service = {
  name: string;
  description: string;
  deliverables: string[];
};

// Services to confirm: what "management" covers is still open.
export const services = {
  title: "Services",
  items: [
    "Web design",
    "Web development",
    "Mobile app design",
    "Mobile app development",
    "SEO optimization",
    "Management",
  ].map(
    (name): Service => ({
      name,
      description: "[One-line description]",
      deliverables: ["[Deliverable]", "[Deliverable]", "[Deliverable]"],
    }),
  ),
};

/* ---------- Process ---------- */

// Step names are placeholders to confirm.
export const process = {
  title: "Process",
  steps: ["Discover", "Design", "Build", "Launch"].map((name) => ({
    name,
    text: "[One or two sentences]",
  })),
};

/* ---------- About and team ---------- */

export type TeamMember = { name: string; role: string; photo?: string };

export const about = {
  title: "About",
  story: "[A short story about the agency: who you are, who you work with and why.]",
  team: Array.from({ length: 4 }, (): TeamMember => ({ name: "[Name]", role: "[Role]" })),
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
  intro: "[Short line: tell us about your project]",
  submitLabel: "Send inquiry",
};

/* ---------- Footer ---------- */

export const footer = {
  agencyLine: "[Short agency line]",
};
