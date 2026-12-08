import type { CSSProperties } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { CaseStudy } from "@/content/home";
import { WorkCard } from "./WorkCard";
import styles from "./SelectedWork.module.css";

type SelectedWorkProps = {
  title: string;
  studies: CaseStudy[];
};

/**
 * Selected work as a stack of large cards. Each card sticks near the top of the
 * screen as you scroll, and the next one slides up over it, so the projects pile up
 * like a deck. Each card sits a little lower than the last, so the edges of the
 * earlier ones stay visible.
 */
export function SelectedWork({ title, studies }: SelectedWorkProps) {
  return (
    <Section id="work" labelledBy="work-title" bordered={false}>
      <SectionHeading id="work-title" variant="eyebrow">
        {title}
      </SectionHeading>

      <ol className={styles.stack}>
        {studies.map((study, i) => (
          <li key={study.slug} className={styles.slot} style={{ "--i": i } as CSSProperties}>
            <WorkCard study={study} number={i + 1} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
