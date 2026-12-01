"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import styles from "./SideNav.module.css";

const idFromHref = (href: string) => href.split("#")[1] ?? "";
const items = [site.home, ...site.nav];

/**
 * Fixed side navigation for desktop (hidden below 68.75rem, where the header menu is used).
 * The section nearest the top of the screen is marked with an accent dot.
 */
export function SideNav() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId("");
      return;
    }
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
    <nav className={styles.sideNav} aria-label="Page sections">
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
                <span className={styles.dot} aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
