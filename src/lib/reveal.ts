import type { CSSProperties } from "react";

/**
 * Props that make an element animate in when it scrolls into view.
 * Spread them onto any element: <li {...reveal(i)}>.
 *
 * - `order` staggers siblings: each step waits a little longer (see base.css).
 * - `kind` "draw" skips the fade so a component can run its own effect
 *   (the footer mountains draw their lines instead).
 *
 * Nothing is hidden until RevealObserver has run, so the page still shows
 * everything without JavaScript or for visitors who prefer reduced motion.
 */
export function reveal(order = 0, kind: "fade" | "draw" = "fade") {
  return {
    "data-reveal": kind,
    style: { "--reveal-i": order } as CSSProperties,
  };
}
