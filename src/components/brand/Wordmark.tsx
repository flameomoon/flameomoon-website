import { cx } from "@/lib/cx";
import styles from "./Wordmark.module.css";

type WordmarkProps = {
  text: string;
  className?: string;
};

/**
 * The giant full-width wordmark used at the bottom of the hero and the footer.
 *
 * It's an SVG so it always spans its container exactly. textLength with
 * lengthAdjust="spacing" absorbs small font differences by adjusting the letter
 * spacing only, never stretching the letters. Decorative: the header logo and
 * page title already carry the name, so it's hidden from screen readers.
 *
 * When the real logo arrives, this is the place to swap in its lettering.
 */
export function Wordmark({ text, className }: WordmarkProps) {
  return (
    <svg
      className={cx(styles.wordmark, className)}
      viewBox="0 0 1000 132"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <text x="0" y="126" textLength="1000" lengthAdjust="spacing">
        {text}
      </text>
    </svg>
  );
}
