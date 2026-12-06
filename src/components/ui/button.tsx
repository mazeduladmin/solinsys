import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost-dark" | "outline" | "light";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  /** Opens external links in a new tab. */
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  "ghost-dark": "btn-ghost-dark",
  outline: "btn-outline",
  light: "btn bg-white text-navy hover:-translate-y-0.5 hover:shadow-float",
};

/**
 * CTA button. Uses next/link for internal routes and a plain anchor for
 * in-page section links (`#contact`) so scroll offsets stay correct.
 */
export function Button({
  children,
  href,
  variant = "primary",
  className,
  icon,
  iconPosition = "right",
  external,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn("btn", variants[variant], className);
  const content = (
    <>
      {iconPosition === "left" && icon}
      {children}
      {iconPosition === "right" && icon}
    </>
  );

  const isInternal = href.startsWith("/") && !href.startsWith("//");

  if (isInternal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
