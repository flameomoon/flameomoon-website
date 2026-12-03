import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import type { Cta } from "@/content/home";
import styles from "./Hero.module.css";

type HeroProps = {
  content: {
    tagline: string;
    subline: string;
    primaryCta: Cta;
    secondaryCta: Cta;
  };
};

/**
 * Minimal hero: the logo, the tagline, a supporting line, one main action and one text link.
 * The logo sits above the tagline on phones and beside it from tablet width.
 * Behind it, a slowly drifting contour texture fades out to the page color.
 */
export function Hero({ content }: HeroProps) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      {/* Decorative topographic texture; see .topo in Hero.module.css. */}
      <div className={styles.topo} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <Logo variant="hero" />
          <h1 id="hero-title" className={styles.tagline}>
            {content.tagline}
          </h1>
        </div>

        <p className={styles.subline}>{content.subline}</p>

        <div className={styles.actions}>
          <StartProjectButton>{content.primaryCta.label}</StartProjectButton>
          <Button variant="ghost" href={content.secondaryCta.href}>
            {content.secondaryCta.label}
            <ArrowRightIcon size={18} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
