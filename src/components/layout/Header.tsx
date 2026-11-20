"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MenuIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import { site } from "@/config/site";
import styles from "./Header.module.css";
import { MenuOverlay } from "./MenuOverlay";

/**
 * Sticky header. On phones and tablets it shows the "Start a project" button and a menu button.
 * From desktop width the menu button is replaced by the horizontal navigation.
 * The small logo appears only after the hero (which carries a large logo) scrolls out of view.
 */
export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setLogoVisible(true); // pages without a hero always show the logo
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setLogoVisible(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header className={styles.header}>
        <Container className={styles.inner}>
          <Link
            href="/"
            className={styles.logoLink}
            data-visible={logoVisible}
            aria-label={`${site.name} home`}
            aria-hidden={!logoVisible}
            tabIndex={logoVisible ? 0 : -1}
          >
            <Logo variant="header" />
          </Link>

          <nav className={styles.nav} aria-label="Main">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.spacer} />

          <StartProjectButton className={styles.cta} />

          <button
            type="button"
            className={styles.menuButton}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </Container>
      </header>

      <MenuOverlay open={menuOpen} onClose={closeMenu} />
    </>
  );
}
