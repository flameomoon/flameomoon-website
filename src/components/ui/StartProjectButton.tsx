"use client";

import type { MouseEvent, ReactNode } from "react";
import { Button } from "./Button";

type StartProjectButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
  /** Called before scrolling, for example to close the menu. */
  onNavigate?: () => void;
};

/**
 * "Start a project" button. On the home page it scrolls to the Contact form
 * and focuses the first field. Anywhere else it simply follows the link to /#contact.
 */
export function StartProjectButton({
  children = "Start a project",
  onNavigate,
  ...buttonProps
}: StartProjectButtonProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("contact");
    if (!target) return; // not on the home page: let the link navigate

    event.preventDefault();
    onNavigate?.();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.setTimeout(
        () => document.getElementById("contact-name")?.focus({ preventScroll: true }),
        reduceMotion ? 0 : 600,
      );
      window.history.replaceState(null, "", "#contact");
    }, 50);
  }

  return (
    <Button href="/#contact" onClick={handleClick} {...buttonProps}>
      {children}
    </Button>
  );
}
