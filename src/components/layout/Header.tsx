"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MenuIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import { site } from "@/config/site";
import styles from "./Header.module.css";
import { MenuOverlay } from "./MenuOverlay";
import { PageNav } from "./PageNav";

/**
 * Sticky header: logo on the left, "Start a project" on the right.
 * Phones and tablets: a menu button opens the full-screen menu.
 * Desktop: the page links (PageNav) sit in the middle and the menu button goes away.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className={styles.header}>
        <Container className={styles.inner}>
          <Link href="/" className={styles.logoLink} aria-label={`${site.name} home`}>
            <Logo variant="header" />
          </Link>

          <PageNav />

          <div className={styles.actions}>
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
          </div>
        </Container>
      </header>

      <MenuOverlay open={menuOpen} onClose={closeMenu} />
    </>
  );
}
