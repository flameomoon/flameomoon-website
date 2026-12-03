import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { TeamMember } from "@/content/home";
import styles from "./About.module.css";

type AboutProps = {
  title: string;
  story: string;
  founder: TeamMember;
};

/** A short story followed by the founder card. */
export function About({ title, story, founder }: AboutProps) {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title">{title}</SectionHeading>
      <p className={styles.story}>{story}</p>
      <figure className={styles.founder}>
        <div className={styles.photo}>
          {founder.photo ? (
            <Image src={founder.photo} alt={founder.name} fill sizes="16rem" />
          ) : (
            <Placeholder label="Photo" className={styles.photoPlaceholder} />
          )}
        </div>
        <figcaption className={styles.member}>
          <span className={styles.name}>{founder.name}</span>
          <span className={styles.role}>{founder.role}</span>
        </figcaption>
      </figure>
    </Section>
  );
}
