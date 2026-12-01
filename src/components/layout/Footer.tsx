import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { footer } from "@/content/home";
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
          <p className={styles.agencyLine}>{footer.agencyLine}</p>
        </div>

        <nav aria-label="Footer" className={styles.pages}>
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.external}>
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

        <p className={styles.legal}>
          © {year} {site.name}
          {site.privacyHref && (
            <>
              {" · "}
              <Link href={site.privacyHref} className={styles.legalLink}>
                Privacy
              </Link>
            </>
          )}
        </p>
      </Container>
    </footer>
  );
}
