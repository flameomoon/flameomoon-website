"use client";

import { useId, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ChevronDownIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import type { Service } from "@/content/home";
import styles from "./Services.module.css";

type ServicesProps = {
  title: string;
  /** Short list of specialties shown under the heading. */
  specialties?: string[];
  items: Service[];
};

/**
 * Services. Phones and tablets: an accordion with one item open at a time.
 * Desktop: the same items as a list, with the open one shown in a panel beside it.
 */
export function Services({ title, specialties = [], items }: ServicesProps) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading id="services-title">{title}</SectionHeading>
      {specialties.length > 0 && (
        <ul className={styles.specialties} aria-label="Specialties">
          {specialties.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}

      <div className={styles.list}>
        {items.map((service, i) => {
          const isOpen = i === open;
          const buttonId = `${baseId}-button-${i}`;
          const panelId = `${baseId}-panel-${i}`;
          return (
            <div key={service.name} className={styles.item}>
              <h3 className={styles.heading}>
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(i)}
                >
                  {service.name}
                  <ChevronDownIcon className={styles.chevron} />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={styles.panel}
                hidden={!isOpen}
              >
                <p className={styles.panelTitle} aria-hidden="true">
                  {service.name}
                </p>
                <p className={styles.description}>{service.description}</p>
                <p className={styles.label}>Deliverables</p>
                <ul className={styles.deliverables}>
                  {service.deliverables.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
                <StartProjectButton variant="ghost" className={styles.cta} />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
