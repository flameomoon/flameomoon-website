import { LitWords } from "@/components/ui/LitWords";
import { PlusIcon } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { FaqItem } from "@/content/home";
import { reveal } from "@/lib/reveal";
import styles from "./Faq.module.css";

type FaqProps = {
  content: {
    title: string;
    heading: { lead: string; accent: string };
    intro: string;
    items: FaqItem[];
  };
};

/**
 * FAQ: a big heading and short intro on the left (above on phones), and the
 * questions on the right. Each question is a native <details> element, so it works
 * without JavaScript and with the keyboard. Sharing name="faq" keeps one open at a
 * time in browsers that support it; older browsers simply allow several.
 */
export function Faq({ content }: FaqProps) {
  return (
    <Section id="faq" labelledBy="faq-title" bordered={false}>
      <SectionHeading id="faq-title" variant="eyebrow">
        {content.title}
      </SectionHeading>

      <div className={styles.layout}>
        <div className={styles.side} {...reveal()}>
          <p className={styles.heading}>
            <LitWords
              parts={[{ text: content.heading.lead }, { text: content.heading.accent, className: styles.accent }]}
            />
          </p>
          <p className={styles.intro}>{content.intro}</p>
        </div>

        <div className={styles.list}>
          {content.items.map((item, i) => (
            <details key={item.question} name="faq" className={styles.item} {...reveal(i)}>
              <summary className={styles.question}>
                <span>{item.question}</span>
                <PlusIcon size={22} className={styles.toggle} />
              </summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
