/*
  Site-wide settings. Names, links and contact details live here, not in components.
  Empty contact fields are simply left out of the page until they are filled in.
*/

export type NavItem = { label: string; href: string };

export const site = {
  name: "FlameoMoon",
  url: "https://flameomoon.io",
  description:
    "FlameoMoon is a web agency building custom websites, mobile apps and SaaS products for local and growing businesses in Orange County, Los Angeles and the Inland Empire.",

  /** Page sections, used by the menu, the footer and the desktop header links (which leave out Contact). */
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Approach", href: "/#process" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  home: { label: "Home", href: "/#hero" } satisfies NavItem,

  contact: {
    email: "flameomoonstudios@gmail.com",
    phone: "714-880-2608",
  },

  // Personal profile link, required at launch.
  profile: { label: "Profile · mayra.fyi", href: "https://www.mayra.fyi" },

  social: [{ label: "Instagram", href: "https://www.instagram.com/flameomoon.io" }] as NavItem[],

  // TODO: set to "/privacy" once the privacy page exists.
  privacyHref: "",
};
