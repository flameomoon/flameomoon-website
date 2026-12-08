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
 * A large work card that links to its case study. The cover fills the card; until a
 * cover exists, a soft periwinkle glow with contour lines stands in for it.
 * Top: service tag and number. Bottom: client name, one-line result and an arrow.
 */
export function WorkCard({ study, number }: WorkCardProps) {
  return (
    <Link href={`/work/${study.slug}`} className={styles.card}>
      {study.cover ? (
        <Image
          src={study.cover}
          alt=""
          fill
          sizes="(min-width: 68.75rem) 70rem, 100vw"
          className={styles.cover}
        />
      ) : (
        <span className={styles.placeholder} aria-hidden="true">
          <span className={styles.placeholderLabel}>Cover image</span>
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
          <ArrowRightIcon size={22} />
        </span>
      </span>
    </Link>
  );
}
