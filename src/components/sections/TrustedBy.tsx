import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Placeholder } from "@/components/ui/Placeholder";
import type { ClientLogo } from "@/content/home";
import styles from "./TrustedBy.module.css";

type TrustedByProps = {
  content: { title: string; clients: ClientLogo[] };
};

/** Row of client logos: 2×3 on phones, one row of six from tablet width. */
export function TrustedBy({ content }: TrustedByProps) {
  return (
    <Section id="trusted" labelledBy="trusted-title" className={styles.section}>
      <h2 id="trusted-title" className={styles.label}>
        {content.title}
      </h2>
      <ul className={styles.grid}>
        {content.clients.map((client, i) => (
          <li key={i} className={styles.item}>
            {client.logo ? (
              <Image src={client.logo} alt={client.name} fill sizes="12rem" className={styles.logo} />
            ) : (
              <Placeholder label="Client logo" className={styles.placeholder} />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
