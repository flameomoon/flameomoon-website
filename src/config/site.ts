/*
  Site-wide settings. Names, links and contact details live here, not in components.
  Empty contact fields are simply left out of the page until they are filled in.
*/

export type NavItem = { label: string; href: string };

export const site = {
  // TODO: confirm the final agency name with the brand designer.
  name: "Flameomoon",
  url: "https://flameomoon.io",
  // TODO: confirm wording. Built from the agreed services and service area.
  description:
    "Web design, web development, mobile apps and SEO for small and local businesses in Orange County, Los Angeles and the Inland Empire.",

  nav: [
    { label: "Home", href: "/#hero" },
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  contact: {
    email: "", // TODO: real email address
    phone: "", // TODO: real phone number
  },

  // Personal profile link, required at launch.
  profile: { label: "Profile · mayra.fyi", href: "https://www.mayra.fyi" },

  // TODO: add social profiles as { label, href } once they exist.
  social: [] as NavItem[],
};
