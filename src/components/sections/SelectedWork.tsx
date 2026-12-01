import { Carousel } from "@/components/ui/Carousel";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { CaseStudy } from "@/content/home";
import { WorkCard } from "./WorkCard";

type SelectedWorkProps = {
  title: string;
  studies: CaseStudy[];
};

/** Swipeable list of work cards: one with the next peeking on phones, two on tablet, three on desktop. */
export function SelectedWork({ title, studies }: SelectedWorkProps) {
  return (
    <Section id="work" labelledBy="work-title">
      <SectionHeading id="work-title">{title}</SectionHeading>
      <Carousel label={title} variant="work">
        {studies.map((study, i) => (
          <WorkCard key={study.slug} study={study} number={i + 1} />
        ))}
      </Carousel>
    </Section>
  );
}
