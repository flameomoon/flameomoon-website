import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { TeamMember } from "@/content/home";
import styles from "./About.module.css";

type AboutProps = {
  title: string;
  story: string;
  team: TeamMember[];
};

/** A short story followed by the team: two columns on phones, four from tablet width. */
export function About({ title, story, team }: AboutProps) {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title">{title}</SectionHeading>
      <p className={styles.story}>{story}</p>
      <ul className={styles.team} aria-label="Team">
        {team.map((member, i) => (
          <li key={i} className={styles.member}>
            <div className={styles.photo}>
              {member.photo ? (
                <Image src={member.photo} alt="" fill sizes="(min-width: 48rem) 16rem, 45vw" />
              ) : (
                <Placeholder label="Photo" className={styles.photoPlaceholder} />
              )}
            </div>
            <p className={styles.name}>{member.name}</p>
            <p className={styles.role}>{member.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
