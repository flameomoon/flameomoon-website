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
    primaryCta: Cta;
    secondaryCta: Cta;
  };
};

/**
 * Minimal hero: the logo, the tagline, one main action and one text link.
 * The logo sits above the tagline on phones and beside it from tablet width.
 */
export function Hero({ content }: HeroProps) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <Logo variant="hero" />
          <h1 id="hero-title" className={styles.tagline}>
            {content.tagline}
          </h1>
        </div>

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
