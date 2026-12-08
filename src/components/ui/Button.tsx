import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost" | "link";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof BaseProps | "href"
  >;

type NativeButtonProps = BaseProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseProps
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * The one button used across the site. Renders a link when `href` is given,
 * otherwise a real <button>. Looks come from the `variant` and `size` props.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", fullWidth = false, className, children, ...rest } = props;
  const classes = cx(styles.button, styles[variant], styles[size], fullWidth && styles.full, className);

  if (props.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof BaseProps>;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
