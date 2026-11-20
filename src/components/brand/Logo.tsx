import { site } from "@/config/site";
import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

type LogoProps = {
  variant?: "header" | "hero";
  className?: string;
};

/*
  The logo, used in the header and the hero.

  TODO: replace the placeholder box with the real logo (inline SVG or next/image)
  when the brand designer delivers it. This is the only place to change.
*/
export function Logo({ variant = "header", className }: LogoProps) {
  return (
    <span
      className={cx(styles.logo, styles[variant], className)}
      role="img"
      aria-label={`${site.name} logo`}
    >
      Logo
    </span>
  );
}
