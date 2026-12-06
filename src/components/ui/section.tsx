import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "white" | "soft" | "dark";

type SectionProps = {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  /** Adds the decorative grid backdrop. */
  grid?: boolean;
  /** Extra wrapper padding control — sections already use .section-y */
  labelledBy?: string;
};

const toneClasses: Record<Tone, string> = {
  white: "bg-white",
  soft: "bg-surface",
  dark: "bg-navy on-dark text-white",
};

export function Section({ id, tone = "white", children, className, grid, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "section-y relative isolate scroll-mt-20 overflow-hidden md:scroll-mt-24",
        toneClasses[tone],
        className,
      )}
    >
      {grid && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10",
            tone === "dark" ? "grid-lines-dark" : "grid-lines",
          )}
        />
      )}
      {children}
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: Tone;
  className?: string;
  /** Extra content rendered beside the heading (e.g. filters). */
  actions?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "white",
  className,
  actions,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="eyebrow">{eyebrow}</span>

      <h2
        className={cn(
          "display-title max-w-3xl",
          tone === "dark" ? "text-white" : "text-navy",
          centered && "mx-auto",
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-white/65" : "text-muted",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}

      {actions && <div className="mt-2 w-full">{actions}</div>}
    </div>
  );
}
