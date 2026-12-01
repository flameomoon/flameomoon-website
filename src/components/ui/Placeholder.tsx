import { cx } from "@/lib/cx";
import styles from "./Placeholder.module.css";

type PlaceholderProps = {
  /** Short label shown in the box, for example "Client logo". */
  label: string;
  className?: string;
};

/**
 * Dashed box that stands in for an image (logo, photo, cover) until the real one exists.
 * Size it from the parent with `className`.
 */
export function Placeholder({ label, className }: PlaceholderProps) {
  return (
    <div className={cx(styles.placeholder, className)} aria-hidden="true">
      {label}
    </div>
  );
}
