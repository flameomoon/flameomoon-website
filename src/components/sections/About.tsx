import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Cta, TeamMember } from "@/content/home";
import { reveal } from "@/lib/reveal";
import styles from "./About.module.css";

type AboutProps = {
  content: {
    title: string;
    story: string;
    founder: TeamMember;
    link?: Cta;
  };
};

/**
 * About: the founder card (photo, name, role) on the left and the story with a
 * "More about Mayra" link on the right. Stacked on phones.
 */
export function About({ content }: AboutProps) {
  const { founder, link } = content;
  const external = link?.href.startsWith("http");

  return (
    <Section id="about" labelledBy="about-title" bordered={false}>
      <SectionHeading id="about-title" variant="eyebrow">
        {content.title}
      </SectionHeading>

      <div className={styles.layout}>
        <figure className={styles.founder} {...reveal()}>
          <div className={styles.photo}>
            {founder.photo ? (
              <Image src={founder.photo} alt={founder.name} fill sizes="12rem" />
            ) : (
              <Placeholder label="Photo" className={styles.photoPlaceholder} />
            )}
          </div>
          <figcaption className={styles.member}>
            <span className={styles.name}>{founder.name}</span>
            <span className={styles.role}>{founder.role}</span>
          </figcaption>
        </figure>

        <div className={styles.body} {...reveal(1)}>
          <p className={styles.story}>{content.story}</p>
          {link && (
            <Button
              variant="link"
              href={link.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
              <ArrowRightIcon size={16} />
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
