"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  /** Seconds of delay before the animation starts. */
  delay?: number;
  /** Distance travelled on entry (px). */
  y?: number;
  x?: number;
  duration?: number;
  className?: string;
  /** How much of the element must be visible before triggering. */
  amount?: number;
  once?: boolean;
  /** Element type — use "li" inside lists for valid markup. */
  as?: "div" | "li" | "span";
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  amount?: number;
  stagger?: number;
  delay?: number;
  as?: "div" | "ol" | "ul";
};

type ItemProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li";
};

/* Resolved at module scope so components are never created during render. */
const MOTION = {
  div: motion.div,
  li: motion.li,
  span: motion.span,
  ol: motion.ol,
  ul: motion.ul,
} as const;

const STATIC = {
  div: "div",
  li: "li",
  span: "span",
  ol: "ol",
  ul: "ul",
} as const;

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-triggered entrance. Renders static content for users who prefer
 * reduced motion — no animation, nothing left hidden.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  duration = 0.75,
  className,
  amount = 0.25,
  once = true,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const Static = STATIC[as];
  const Motion = MOTION[as];

  if (reduced) {
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Motion
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Motion>
  );
}

/** Wrapper that staggers direct children on scroll. */
export function RevealStagger({
  children,
  className,
  amount = 0.2,
  stagger = 0.09,
  delay = 0,
  as = "div",
}: StaggerProps) {
  const reduced = useReducedMotion();
  const Static = STATIC[as];
  const Motion = MOTION[as];

  if (reduced) {
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Motion
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </Motion>
  );
}

/** Child of <RevealStagger> — inherits the stagger timing. */
export function RevealItem({ children, className, y = 26, as = "div" }: ItemProps) {
  const reduced = useReducedMotion();
  const Static = STATIC[as];
  const Motion = MOTION[as];

  if (reduced) {
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Motion
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
    >
      {children}
    </Motion>
  );
}
