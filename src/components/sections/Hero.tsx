import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import type { Cta } from "@/content/home";
import styles from "./Hero.module.css";

type HeroProps = {
  content: {
    tagline: string;
    subline: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    services: string[];
    wordmark: string;
  };
};

/**
 * Hero: headline and two text-link actions at the top, the supporting line beside them
 * from tablet width, a row of service labels, and the giant wordmark across the bottom.
 * Behind it, a slowly drifting contour texture fades out to the page color.
 */
export function Hero({ content }: HeroProps) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      {/* Decorative topographic texture; see .topo in Hero.module.css. */}
      <div className={styles.topo} aria-hidden="true" />

      <Container className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <h1 id="hero-title" className={styles.headline}>
              {content.tagline}
            </h1>
            <div className={styles.actions}>
              <StartProjectButton variant="link">
                {content.primaryCta.label}
                <ArrowRightIcon size={16} />
              </StartProjectButton>
              <Button variant="link" href={content.secondaryCta.href}>
                {content.secondaryCta.label}
                <ArrowRightIcon size={16} />
              </Button>
            </div>
          </div>
          <p className={styles.subline}>{content.subline}</p>
        </div>

        <ul className={styles.services} aria-label="What we build">
          {content.services.map((service) => (
            <li key={service} className={styles.service}>
              <span className={styles.plus} aria-hidden="true">
                +
              </span>
              {service}
            </li>
          ))}
        </ul>

        <Wordmark text={content.wordmark} className={styles.wordmark} />
      </Container>
    </section>
  );
}
