import { cn } from "@/lib/utils";

/**
 * Solinsys brand mark — an engineered hexagon (systems architecture) with an
 * internal node network (connected solutions). Original vector artwork.
 */

type MarkProps = {
  className?: string;
  /** Unique gradient id — required when several marks share a page. */
  id?: string;
  /** Draw the hexagon frame. */
  framed?: boolean;
};

export function LogoMark({ className, id = "solinsys-mark", framed = true }: MarkProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={cn("h-9 w-9", className)}
    >
      <defs>
        <linearGradient id={`${id}-stroke`} x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="52%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={`${id}-node`} x1="12" y1="10" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {framed && (
        <path
          d="M22 2.6 38.4 12.1v19L22 40.6 5.6 31.2v-19L22 2.6Z"
          fill="none"
          stroke={`url(#${id}-stroke)`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {/* Internal network: centre hub linked to three vertices */}
      <g stroke={`url(#${id}-stroke)`} strokeWidth="2" strokeLinecap="round">
        <path d="M22 22 22 9.4" />
        <path d="M22 22 11.2 28.2" />
        <path d="M22 22 32.8 28.2" />
      </g>

      {/* Nodes */}
      <g fill={`url(#${id}-node)`}>
        <circle cx="22" cy="22" r="4.4" />
        <circle cx="22" cy="9.4" r="2.5" />
        <circle cx="11.2" cy="28.2" r="2.5" />
        <circle cx="32.8" cy="28.2" r="2.5" />
      </g>
      <circle cx="22" cy="22" r="1.6" fill="#04101F" fillOpacity="0.55" />
    </svg>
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
