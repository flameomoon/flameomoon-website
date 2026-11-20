import { Inter, Space_Grotesk } from "next/font/google";

/*
  Fonts. The only place fonts are loaded.

  To switch fonts for the brand designer's choices:
  - Google fonts: swap the imports above and the options below.
  - Custom font files: use `next/font/local` instead (put files in src/fonts).
  Keep the `variable` names; src/styles/tokens.css reads them.
*/

export const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-loaded",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const fontVariables = `${displayFont.variable} ${bodyFont.variable}`;
