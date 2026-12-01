import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";

type ContactProps = {
  content: { title: string; intro: string; submitLabel: string };
};

/**
 * Contact: an invitation, "Call us" and "Email us" buttons (shown once the details exist
 * in src/config/site.ts) and the inquiry form. One column on phones, two from tablet width.
 */
export function Contact({ content }: ContactProps) {
  const { phone, email } = site.contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="contact-title" className={styles.title}>
            {content.title}
          </h2>
          <p className={styles.text}>{content.intro}</p>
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

        <ContactForm submitLabel={content.submitLabel} />
      </Container>
    </section>
  );
}
