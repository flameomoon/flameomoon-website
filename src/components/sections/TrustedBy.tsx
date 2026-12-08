import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { ClientLogo, Cta } from "@/content/home";
import { reveal } from "@/lib/reveal";
import styles from "./TrustedBy.module.css";

type TrustedByProps = {
  content: { title: string; clients: ClientLogo[]; caption?: string; invite?: Cta };
};

/** The three small dots in each card's top right corner. Decorative. */
function Dots() {
  return (
    <span className={styles.dots} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/**
 * A row of cards, one per company, plus an optional last card inviting the
 * visitor to get in touch. 2 per row on phones, all in one row from tablet width.
 * Each card shows the company's logo when one is given, otherwise its name.
 */
export function TrustedBy({ content }: TrustedByProps) {
  return (
    <Section id="trusted" labelledBy="trusted-title" className={styles.section}>
      <h2 id="trusted-title" className={styles.label}>
        {content.title}
      </h2>

      <ul className={styles.grid}>
        {content.clients.map((client, i) => (
          <li key={client.name} className={styles.card} {...reveal(i)}>
            <div className={styles.cardTop}>
              <span className={styles.mark} aria-hidden="true" />
              <Dots />
            </div>
            {client.logo ? (
              <span className={styles.logoBox}>
                <Image src={client.logo} alt={client.name} fill sizes="12rem" className={styles.logo} />
              </span>
            ) : (
              <span className={styles.name}>{client.name}</span>
            )}
          </li>
        ))}

        {content.invite && (
          <li className={styles.inviteItem} {...reveal(content.clients.length)}>
            <Link href={content.invite.href} className={styles.invite}>
              <div className={styles.cardTop}>
                <span className={styles.mark} aria-hidden="true" />
                <ArrowRightIcon size={18} className={styles.inviteArrow} />
              </div>
              <span className={styles.name}>{content.invite.label}</span>
            </Link>
          </li>
        )}
      </ul>

      {content.caption && (
        <p className={styles.caption} {...reveal(content.clients.length + 1)}>
          {content.caption}
        </p>
      )}
    </Section>
  );
}
