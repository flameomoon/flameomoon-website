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

// Services to confirm: what "management" covers is still open.
export const services = [
  "Web design",
  "Web development",
  "Mobile app design",
  "Mobile app development",
  "SEO optimization",
  "Management",
];

// Step names are placeholders to confirm.
export const processSteps = ["Discover", "Design", "Build", "Launch"];
