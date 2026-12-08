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
  /** "eyebrow": small centered label between hairlines, like "+ SERVICES +". */
  variant?: "default" | "eyebrow";
  children: ReactNode;
  className?: string;
};

/** The heading at the top of a section. */
export function SectionHeading({ id, variant = "default", children, className }: SectionHeadingProps) {
  if (variant === "eyebrow") {
    return (
      <Eyebrow as="h2" id={id} className={className}>
        {children}
      </Eyebrow>
    );
  }
  return (
    <h2 id={id} className={cx(styles.heading, className)}>
      {children}
    </h2>
  );
}

type EyebrowProps = {
  as?: "h2" | "p";
  id?: string;
  children: ReactNode;
  className?: string;
};

/** Small centered label between hairlines: "—— + SERVICES + ——". */
export function Eyebrow({ as: Tag = "p", id, children, className }: EyebrowProps) {
  return (
    <Tag id={id} className={cx(styles.eyebrow, className)}>
      <span aria-hidden="true">+</span>
      {children}
      <span aria-hidden="true">+</span>
    </Tag>
  );
}
