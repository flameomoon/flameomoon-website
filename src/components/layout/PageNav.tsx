"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { cx } from "@/lib/cx";
import styles from "./PageNav.module.css";

const idFromHref = (href: string) => href.split("#")[1] ?? "";
// Contact is left out: the "Start a project" button beside the links already goes there.
const items = site.nav.filter((item) => idFromHref(item.href) !== "contact");

type PageNavProps = {
  className?: string;
};

/**
 * Page links in the header, shown from desktop width (phones and tablets use the menu).
 * On the home page, the section nearest the top of the screen gets a periwinkle dot.
 */
export function PageNav({ className }: PageNavProps) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    setActiveId("");
    if (pathname !== "/") return;
    const sections = items
      .map((item) => document.getElementById(idFromHref(item.href)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // A section counts as current once its top passes the upper third of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b));
        setActiveId(top.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav className={cx(styles.nav, className)} aria-label="Page sections">
      <ul className={styles.list}>
        {items.map((item) => {
          const active = idFromHref(item.href) === activeId;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={styles.link}
                data-active={active}
                aria-current={active ? "location" : undefined}
              >
                {item.label}
                <span className={styles.dot} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
