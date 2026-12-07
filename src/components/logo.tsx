import { cn } from "@/lib/utils";

/**
 * Solinsys brand mark — the official logo artwork (public/images/logo.png),
 * shared with the favicon so the site and browser tab always match.
 */

type MarkProps = {
  className?: string;
  /** Unique gradient id — kept for API compatibility; unused with the raster mark. */
  id?: string;
  /** Kept for API compatibility; the raster mark has no separate frame. */
  framed?: boolean;
};

export function LogoMark({ className }: MarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.png"
      alt=""
      aria-hidden="true"
      width={36}
      height={36}
      decoding="async"
      className={cn("h-9 w-9 shrink-0 object-contain", className)}
    />
  );
}

type LogoProps = {
  className?: string;
  /** "dark" = for light backgrounds, "light" = for dark backgrounds. */
  variant?: "dark" | "light";
  showTagline?: boolean;
  compact?: boolean;
  id?: string;
};

export function Logo({
  className,
  variant = "dark",
  showTagline = false,
  compact = false,
  id = "solinsys-logo",
}: LogoProps) {
  const isDark = variant === "dark";

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark id={id} className={cn("h-9 w-9 shrink-0", compact && "h-8 w-8")} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.28rem] font-bold tracking-[-0.03em] sm:text-[1.35rem]",
            isDark ? "text-navy" : "text-white",
          )}
        >
          Solinsys
          <span
            className={cn(
              "ml-1 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em]",
              isDark ? "text-royal" : "text-cyan",
            )}
          >
            Tech
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 font-mono text-[0.6rem] tracking-[0.16em] uppercase",
              isDark ? "text-muted" : "text-white/55",
            )}
          >
            Solution &amp; Innovation for Systems
          </span>
        )}
      </span>
    </span>
  );
}
