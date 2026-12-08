import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mountains } from "@/components/brand/Mountains";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { footer } from "@/content/home";
import { reveal } from "@/lib/reveal";
import styles from "./Footer.module.css";

/**
 * Site footer: logo, agency line and legal line on the left; Pages, Connect and
 * Contact link columns on the right; then a mountain range with the giant wordmark beneath it.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone } = site.contact;
  const externalLinks = [...site.social, site.profile];

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top} {...reveal()}>
          <div className={styles.brand}>
            <Logo variant="header" />
            <p className={styles.agencyLine}>{footer.agencyLine}</p>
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
          </div>

          <nav aria-label="Footer" className={styles.columns}>
            <div className={styles.column}>
              <p className={styles.columnTitle}>{footer.columns.pages}</p>
              <ul className={styles.links}>
                {[site.home, ...site.nav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.column}>
              <p className={styles.columnTitle}>{footer.columns.connect}</p>
              <ul className={styles.links}>
                {externalLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {(email || phone) && (
              <div className={styles.column}>
                <p className={styles.columnTitle}>{footer.columns.contact}</p>
                <ul className={styles.links}>
                  {email && (
                    <li>
                      <a href={`mailto:${email}`} className={styles.link}>
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a href={`tel:${phone}`} className={styles.link}>
                        {phone}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </nav>
        </div>

        <div className={styles.mark}>
          <Mountains />
          <div {...reveal(3)}>
            <Wordmark text={footer.wordmark} className={styles.wordmark} />
          </div>
        </div>
      </Container>
    </footer>
  );
}
