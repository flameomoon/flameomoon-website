import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import styles from "./Footer.module.css";

/** Site footer: logo, page links, social and profile links, contact details and legal line. */
export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone } = site.contact;
  const externalLinks = [...site.social, site.profile];

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <Logo variant="header" />
        </div>

        <nav aria-label="Footer" className={styles.column}>
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.column}>
          {externalLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          ))}
        </div>

        {(email || phone) && (
          <div className={styles.column}>
            {email && (
              <a href={`mailto:${email}`} className={styles.link}>
                {email}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className={styles.link}>
                {phone}
              </a>
            )}
          </div>
        )}

        {/* TODO: add a Privacy link once the privacy policy page exists. */}
        <p className={styles.legal}>
          © {year} {site.name}
        </p>
      </Container>
    </footer>
  );
}
