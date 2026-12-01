import { Carousel } from "@/components/ui/Carousel";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Testimonial } from "@/content/home";
import styles from "./Testimonials.module.css";

type TestimonialsProps = {
  title: string;
  items: Testimonial[];
};

/** Client quotes: one at a time on phones (swipe), two on tablet, three on desktop. Real quotes only. */
export function Testimonials({ title, items }: TestimonialsProps) {
  if (items.length === 0) return null;

  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title">{title}</SectionHeading>
      <Carousel label={title} variant="quote">
        {items.map((item, i) => (
          <figure key={i} className={styles.card}>
            <blockquote className={styles.quote}>
              <p>{item.quote}</p>
            </blockquote>
            <figcaption className={styles.who}>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.company}> · {item.company}</span>
            </figcaption>
          </figure>
        ))}
      </Carousel>
    </Section>
  );
}
