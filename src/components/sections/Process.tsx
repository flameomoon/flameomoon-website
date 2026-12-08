import { Section, SectionHeading } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { LitWords } from "@/components/ui/LitWords";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import { reveal } from "@/lib/reveal";
import styles from "./Process.module.css";

type ProcessProps = {
  content: {
    title: string;
    statement: { lead: string; accent: string };
    note: string;
    steps: { name: string; text: string }[];
  };
};

/**
 * Our approach: a large rounded card with the "+ OUR APPROACH +" label, a big
 * all-caps statement, a short note and a round "start a project" button,
 * then the four numbered steps underneath (1 column, 2×2, then 4 across).
 */
export function Process({ content }: ProcessProps) {
  return (
    <Section id="process" labelledBy="process-title" bordered={false}>
      <div className={styles.card} {...reveal()}>
        {/* Decorative contour texture, the same lines as the hero. */}
        <div className={styles.topo} aria-hidden="true" />

        <SectionHeading id="process-title" variant="eyebrow" className={styles.eyebrow}>
          {content.title}
        </SectionHeading>

        <p className={styles.statement}>
          <LitWords
            parts={[{ text: content.statement.lead }, { text: content.statement.accent, className: styles.accent }]}
          />
        </p>

        <div className={styles.cardFooter}>
          <p className={styles.note}>{content.note}</p>
          <StartProjectButton variant="secondary" className={styles.round} aria-label="Start a project">
            <ArrowRightIcon size={22} />
          </StartProjectButton>
        </div>
      </div>

      <ol className={styles.steps}>
        {content.steps.map((step, i) => (
          <li key={step.name} className={styles.step} {...reveal(i)}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.name}>{step.name}</h3>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
