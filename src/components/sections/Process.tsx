import { Section, SectionHeading } from "@/components/ui/Section";
import styles from "./Process.module.css";

type ProcessProps = {
  title: string;
  steps: { name: string; text: string }[];
};

/** Four numbered steps: a list on phones, 2×2 on tablet, four columns on desktop. */
export function Process({ title, steps }: ProcessProps) {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading id="process-title">{title}</SectionHeading>
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={step.name} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={styles.body}>
              <h3 className={styles.name}>{step.name}</h3>
              <p className={styles.text}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
