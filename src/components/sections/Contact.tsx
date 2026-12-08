import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { LitWords } from "@/components/ui/LitWords";
import { site } from "@/config/site";
import { reveal } from "@/lib/reveal";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";

type ContactProps = {
  content: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    nextStepsTitle: string;
    nextSteps: { name: string; text: string }[];
    submitLabel: string;
  };
};

/**
 * Contact: a centered "+ CONTACT +" label, big all-caps headline and intro across the top;
 * below it the invitation, "Call us" and "Email us" buttons (shown once the details exist
 * in src/config/site.ts) and the inquiry form. One column on phones, two from tablet width.
 */
export function Contact({ content }: ContactProps) {
  const { phone, email } = site.contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.section}>
      <Container>
        <header className={styles.header} {...reveal()}>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 id="contact-title" className={styles.title}>
            <LitWords parts={[{ text: content.title }, { text: content.titleAccent, className: styles.accent }]} />
          </h2>
          <p className={styles.text}>{content.intro}</p>
        </header>

        <div className={styles.inner}>
          <div className={styles.intro} {...reveal(0)}>
            <div className={styles.next}>
              <h3 className={styles.nextTitle}>{content.nextStepsTitle}</h3>
              <ol className={styles.nextList}>
                {content.nextSteps.map((step) => (
                  <li key={step.name}>
                    <span className={styles.nextName}>{step.name}.</span> {step.text}
                  </li>
                ))}
              </ol>
            </div>
            {(phone || email) && (
              <div className={styles.buttons}>
                {phone && (
                  <Button variant="secondary" href={`tel:${phone}`} className={styles.button}>
                    Call us
                  </Button>
                )}
                {email && (
                  <Button variant="secondary" href={`mailto:${email}`} className={styles.button}>
                    Email us
                  </Button>
                )}
              </div>
            )}
          </div>

          <div {...reveal(1)}>
            <ContactForm submitLabel={content.submitLabel} />
          </div>
        </div>
      </Container>
    </section>
  );
}
