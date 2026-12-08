"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Turns on the scroll reveal for elements marked with reveal() (src/lib/reveal.ts).
 *
 * 1. Anything already on screen is marked revealed straight away, so nothing above
 *    the fold blinks out and back in.
 * 2. Then `motion` goes on <html>, which lets base.css hide the rest.
 * 3. Each element is revealed once, as it scrolls into view.
 *
 * Visitors who prefer reduced motion never get the `motion` class, so for them
 * everything simply stays visible.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const onScreen = (el: HTMLElement) => el.getBoundingClientRect().top < window.innerHeight * 0.92;

    for (const el of elements) {
      if (onScreen(el)) el.setAttribute("data-revealed", "");
    }
    document.documentElement.classList.add("motion");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of elements) {
      if (!el.hasAttribute("data-revealed")) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
