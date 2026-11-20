import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionProps = {
  id?: string;
  /** Visible heading id, used to label the section for screen readers. */
  labelledBy?: string;
  tone?: "default" | "raised";
  bordered?: boolean;
  className?: string;
  children: ReactNode;
};

/** A page section: consistent vertical spacing, optional top border and background tone. */
export function Section({
  id,
  labelledBy,
  tone = "default",
  bordered = true,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(styles.section, tone === "raised" && styles.raised, bordered && styles.bordered, className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

/** The heading at the top of a section. */
export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2 id={id} className={cx(styles.heading, className)}>
      {children}
    </h2>
  );
}
