import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, ChevronLeftIcon } from "@/components/ui/icons";
import { Placeholder } from "@/components/ui/Placeholder";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import { caseStudies, caseStudyClosing } from "@/content/home";
import styles from "./page.module.css";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

/** One case study: cover, facts, the result near the top, three short sections, images and a closing call to action. */
export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const sections = [
    { title: "Challenge", text: study.challenge },
    { title: "What we did", text: study.whatWeDid },
    { title: "The outcome", text: study.outcome },
  ];
  const images = study.images ?? [];

  return (
    <article className={styles.page}>
      <Container className={styles.inner}>
        <Link href="/#work" className={styles.back}>
          <ChevronLeftIcon size={18} />
          Selected work
        </Link>

        <div className={styles.cover}>
          {study.cover ? (
            <Image src={study.cover} alt="" fill priority sizes="(min-width: 70rem) 70rem, 100vw" />
          ) : (
            <Placeholder label="Cover image" className={styles.fill} />
          )}
        </div>

        <header className={styles.header}>
          <p className={styles.eyebrow}>Case study</p>
          <h1 className={styles.title}>{study.title}</h1>
          <p className={styles.summary}>{study.summary}</p>

          <dl className={styles.facts}>
            <div>
              <dt>Client</dt>
              <dd>{study.client}</dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>{study.services}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{study.year}</dd>
            </div>
            <div>
              <dt>Live site</dt>
              <dd>
                {study.liveSite ? (
                  <a href={study.liveSite.href} target="_blank" rel="noopener noreferrer" className={styles.live}>
                    {study.liveSite.label}
                  </a>
                ) : (
                  "[Link]"
                )}
              </dd>
            </div>
          </dl>
        </header>

        <section className={styles.result} aria-label="Result">
          <p className={styles.resultLabel}>Result</p>
          <p className={styles.resultText}>{study.result}</p>
        </section>

        <div className={styles.body}>
          {sections.map((section) => (
            <section key={section.title} className={styles.textSection}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.sectionText}>{section.text}</p>
            </section>
          ))}
        </div>

        <div className={styles.images}>
          {[0, 1].map((i) => (
            <div key={i} className={styles.image}>
              {images[i] ? (
                <Image src={images[i]} alt="" fill sizes="(min-width: 48rem) 35rem, 100vw" />
              ) : (
                <Placeholder label="Project image" className={styles.fill} />
              )}
            </div>
          ))}
        </div>

        <section className={styles.closing} aria-labelledby="closing-title">
          <h2 id="closing-title" className={styles.closingTitle}>
            {caseStudyClosing.title}
          </h2>
          <p className={styles.closingText}>{caseStudyClosing.text}</p>
          <StartProjectButton size="lg" className={styles.closingButton} />
        </section>

        {next.slug !== study.slug && (
          <Link href={`/work/${next.slug}`} className={styles.next}>
            <span className={styles.nextText}>
              <span className={styles.eyebrow}>Next case study</span>
              <span className={styles.nextName}>{next.client}</span>
            </span>
            <ArrowRightIcon size={22} className={styles.nextArrow} />
          </Link>
        )}
      </Container>
    </article>
  );
}
