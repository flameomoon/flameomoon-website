"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { StartProjectButton } from "@/components/ui/StartProjectButton";
import { site } from "@/config/site";
import styles from "./MenuOverlay.module.css";

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

/** Full-screen menu for phones and tablets. Closes with Escape, locks page scroll and keeps focus inside. */
export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusable = overlayRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  const { phone, email } = site.contact;

  return (
    <div
      id="site-menu"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className={styles.overlay}
      hidden={!open}
    >
      <div className={styles.top}>
        <Link href="/" onClick={onClose} aria-label={`${site.name} home`}>
          <Logo variant="header" />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.close}
          aria-label="Close menu"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <nav className={styles.nav} aria-label="Menu">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} className={styles.link} onClick={onClose}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className={styles.bottom}>
        <StartProjectButton size="lg" fullWidth onNavigate={onClose} />
        {(phone || email) && (
          <div className={styles.contactRow}>
            {phone && (
              <Button variant="secondary" href={`tel:${phone}`}>
                Call us
              </Button>
            )}
            {email && (
              <Button variant="secondary" href={`mailto:${email}`}>
                Email us
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
