import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { CaseStudy } from "@/content/home";
import styles from "./WorkCard.module.css";

type WorkCardProps = {
  study: CaseStudy;
  number: number;
};

/**
 * A work card. The whole card links to its case study. The cover fills the card and a dark
 * gradient at the bottom carries the client name and one-line result.
 */
export function WorkCard({ study, number }: WorkCardProps) {
  return (
    <Link href={`/work/${study.slug}`} className={styles.card}>
      {study.cover ? (
        <Image src={study.cover} alt="" fill sizes="(min-width: 68.75rem) 24rem, 20rem" className={styles.cover} />
      ) : (
        <span className={styles.coverLabel} aria-hidden="true">
          Cover image
        </span>
      )}

      <span className={styles.top}>
        <span className={styles.tag}>{study.service}</span>
        <span className={styles.number} aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
      </span>

      <span className={styles.bottom}>
        <span className={styles.text}>
          <span className={styles.client}>{study.client}</span>
          <span className={styles.result}>{study.result}</span>
        </span>
        <span className={styles.arrow} aria-hidden="true">
          <ArrowRightIcon strokeWidth={2} />
        </span>
      </span>
    </Link>
  );
}
