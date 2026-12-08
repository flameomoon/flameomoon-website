import type { CSSProperties } from "react";
import styles from "./LitWords.module.css";

type Part = { text: string; className?: string };

type LitWordsProps = {
  /** One or more runs of text, for example a white lead and a periwinkle accent. */
  parts: Part[];
};

/**
 * Text whose words brighten one after another as it scrolls up the screen.
 * Use it inside a big heading. Each word starts at 40% strength (still readable)
 * and reaches full strength by the time the line is near the middle of the screen.
 *
 * It's pure CSS (scroll-driven animations). Browsers without support, and visitors
 * who prefer reduced motion, simply see the text at full strength.
 */
export function LitWords({ parts }: LitWordsProps) {
  const words = parts.flatMap((part) =>
    part.text.split(/\s+/).filter(Boolean).map((word) => ({ word, className: part.className })),
  );
  const last = Math.max(words.length - 1, 1);

  return (
    <>
      {words.map(({ word, className }, i) => (
        <span key={i}>
          <span
            className={className ? `${styles.word} ${className}` : styles.word}
            style={{ "--p": i / last } as CSSProperties}
          >
            {word}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
