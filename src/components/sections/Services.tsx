"use client";

import { useId, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ArrowRightIcon, CornerDownRightIcon, PlusIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import type { Service } from "@/content/home";
import { reveal } from "@/lib/reveal";
import styles from "./Services.module.css";

type ServicesProps = {
  title: string;
  items: Service[];
};

/**
 * Services: a stack of big all-caps rows. One row is open at a time; the open row
 * shows its description and a "Let's get started" link, with the "What we do"
 * list beside it from tablet width. Closed rows are dimmed until hovered.
 */
export function Services({ title, items }: ServicesProps) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <Section id="services" labelledBy="services-title" bordered={false}>
      <SectionHeading id="services-title" variant="eyebrow">
        {title}
      </SectionHeading>

      <div className={styles.list}>
        {items.map((service, i) => {
          const isOpen = i === open;
          const buttonId = `${baseId}-button-${i}`;
          const panelId = `${baseId}-panel-${i}`;
          return (
            <div key={service.name} className={styles.item} {...reveal(i)}>
              <h3 className={styles.heading}>
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(i)}
                >
                  <CornerDownRightIcon size={22} className={styles.corner} />
                  <span className={styles.name}>{service.name}</span>
                  <PlusIcon size={22} className={styles.toggle} />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={styles.panel}
                hidden={!isOpen}
              >
                <div className={styles.main}>
                  <p className={styles.description}>{service.description}</p>
                  <StartProjectButton variant="link">
                    Let&apos;s get started
                    <ArrowRightIcon size={16} />
                  </StartProjectButton>
                </div>

                <div className={styles.aside}>
                  <p className={styles.label}>What we do</p>
                  <ul className={styles.deliverables}>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
