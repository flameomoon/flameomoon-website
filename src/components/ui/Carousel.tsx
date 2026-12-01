"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Carousel.module.css";

type CarouselProps = {
  /** Accessible name, for example "Selected work". */
  label: string;
  /** "work": one card with the next peeking on phones, two on tablet, three on desktop.
   *  "quote": the same steps for testimonials. */
  variant: "work" | "quote";
  className?: string;
  children: ReactNode;
};

/**
 * Swipeable row of cards. Snaps to each card, lets the next one peek,
 * and shows position dots while there is more to scroll. Never auto-advances.
 */
export function Carousel({ label, variant, className, children }: CarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setScrollable(maxScroll > 1);

    const items = Array.from(track.children) as HTMLElement[];
    if (items.length === 0) return;
    if (track.scrollLeft >= maxScroll - 2) {
      setActive(items.length - 1);
      return;
    }
    const start = items[0].offsetLeft;
    let nearest = 0;
    items.forEach((item, i) => {
      const distance = Math.abs(item.offsetLeft - start - track.scrollLeft);
      const best = Math.abs(items[nearest].offsetLeft - start - track.scrollLeft);
      if (distance < best) nearest = i;
    });
    setActive(nearest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update]);

  function goTo(index: number) {
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (!track || !item) return;
    const start = (track.children[0] as HTMLElement).offsetLeft;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: item.offsetLeft - start, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div className={cx(styles.carousel, styles[variant], className)}>
      <ul ref={trackRef} className={styles.track} aria-label={label}>
        {slides.map((slide, i) => (
          <li key={i} className={styles.slide}>
            {slide}
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={styles.dot}
              aria-label={`Show item ${i + 1} of ${slides.length}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
