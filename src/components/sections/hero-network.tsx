"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Hero composition: an animated system network — a glowing core linked to
 * satellite nodes, wrapped in floating interface cards. Pure SVG/CSS, no
 * image assets, so it stays sharp at every density.
 */

const NODES = [
  { x: 88, y: 118, r: 7, label: "API" },
  { x: 452, y: 96, r: 6, label: "Cloud" },
  { x: 500, y: 316, r: 7, label: "Data" },
  { x: 130, y: 418, r: 6, label: "Web" },
  { x: 330, y: 452, r: 7, label: "Mobile" },
];

const LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 4],
  [4, 3],
  [3, 0],
];

export function HeroNetwork({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const cx = 288;
  const cy = 268;

  const draw = {
    hidden: { opacity: 0, pathLength: 0 },
    show: (i: number) => ({
      opacity: 1,
      pathLength: 1,
      transition: { duration: 1.1, delay: 0.75 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  return (
    <div className={cn("relative aspect-[1.06/1] w-full max-w-[36rem] lg:max-w-none", className)}>
      {/* Backdrop glow */}
      <span
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.35),transparent_65%)] blur-2xl"
      />

      <svg
        viewBox="0 0 576 520"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <radialGradient id="hero-core">
            <stop offset="0%" stopColor="#E0F7FF" />
            <stop offset="45%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#2563EB" />
          </radialGradient>
          <filter id="hero-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Satellite links */}
        {LINKS.map(([a, b], i) => (
          <motion.line
            key={`l-${i}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="url(#hero-link)"
            strokeWidth="1.4"
            strokeOpacity="0.5"
            variants={draw}
            custom={i}
            initial="hidden"
            animate="show"
          />
        ))}

        {/* Core links */}
        {NODES.map((n, i) => (
          <motion.line
            key={`c-${i}`}
            x1={cx}
            y1={cy}
            x2={n.x}
            y2={n.y}
            stroke="url(#hero-link)"
            strokeWidth="1.7"
            variants={draw}
            custom={i + 2}
            initial="hidden"
            animate="show"
          />
        ))}

        {/* Data flowing along the core links */}
        {NODES.map((n, i) => (
          <motion.line
            key={`f-${i}`}
            x1={cx}
            y1={cy}
            x2={n.x}
            y2={n.y}
            stroke="#67E8F9"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={reduced ? "" : "flow-dash"}
            style={{ opacity: 0.85 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: reduced ? 0.4 : 0.9 }}
            transition={{ delay: 1.5 + i * 0.08, duration: 0.6 }}
          />
        ))}

        {/* Satellite nodes */}
        {NODES.map((n, i) => (
          <motion.g
            key={n.label}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.95 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <circle cx={n.x} cy={n.y} r={n.r * 3.2} fill="#22D3EE" opacity="0.12" filter="url(#hero-blur)" />
            <circle cx={n.x} cy={n.y} r={n.r} fill="#04101F" stroke="#67E8F9" strokeWidth="2" />
            <circle cx={n.x} cy={n.y} r={n.r * 0.38} fill="#67E8F9" />
          </motion.g>
        ))}

        {/* Core */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <circle cx={cx} cy={cy} r="58" fill="#2563EB" opacity="0.35" filter="url(#hero-blur)" />
          <circle cx={cx} cy={cy} r="40" fill="url(#hero-core)" />
          <circle cx={cx} cy={cy} r="40" fill="none" stroke="#E0F7FF" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="15" fill="#04101F" fillOpacity="0.35" />
        </motion.g>
      </svg>

      {/* Pulse rings around the core */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40"
        style={reduced ? undefined : { animation: "none" }}
      />
      {!reduced && (
        <>
          <span
            aria-hidden="true"
            className="anim-pulse-ring absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/50"
          />
          <span
            aria-hidden="true"
            className="anim-pulse-ring absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-royal-light/50"
            style={{ animationDelay: "1.7s" }}
          />
        </>
      )}

      <FloatingCard
        className="left-0 top-[8%] w-[13.5rem] sm:w-[15rem]"
        delay={1.25}
        accent="from-cyan-400 to-royal"
      >
        <CardHeader label="Deployment" status="Live" />
        <div className="mt-3 flex items-end gap-1.5">
          {[38, 54, 42, 68, 58, 84, 76].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 4, opacity: 0.3 }}
              animate={{ height: h * 0.42, opacity: 1 }}
              transition={{ delay: 1.5 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-sm bg-gradient-to-t from-royal to-cyan"
              style={{ height: h * 0.42 }}
            />
          ))}
        </div>
        <p className="mt-2.5 font-mono text-[0.62rem] text-muted">pipeline · passing</p>
      </FloatingCard>

      <FloatingCard
        className="right-0 top-[46%] w-[13rem] sm:w-[14.5rem]"
        delay={1.45}
        accent="from-violet to-fuchsia-400"
      >
        <CardHeader label="System health" status="Stable" />
        <ul className="mt-3 space-y-2">
          {[
            ["API gateway", 92],
            ["Data layer", 88],
            ["Web app", 96],
          ].map(([name, value], i) => (
            <li key={name as string}>
              <div className="flex justify-between text-[0.66rem] text-muted">
                <span>{name}</span>
                <span className="font-mono text-navy">{value}%</span>
              </div>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ delay: 1.6 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-full rounded-full bg-gradient-to-r from-royal to-cyan"
                />
              </span>
            </li>
          ))}
        </ul>
      </FloatingCard>

      <FloatingCard
        className="bottom-[4%] left-[6%] w-[11.5rem] sm:w-[13rem]"
        delay={1.6}
        accent="from-emerald-400 to-cyan"
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            {!reduced && (
              <span className="anim-pulse-ring absolute inset-0 rounded-lg border border-emerald-400/60" />
            )}
          </span>
          <div>
            <p className="text-[0.72rem] font-semibold text-navy">Services connected</p>
            <p className="font-mono text-[0.62rem] text-muted">12 integrations · 0 errors</p>
          </div>
        </div>
      </FloatingCard>
    </div>
  );
}

function FloatingCard({
  children,
  className,
  delay,
  accent,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  accent: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "absolute overflow-hidden rounded-2xl border border-white/12 bg-white/78 p-3.5 shadow-[0_28px_60px_-28px_rgb(2_8_20/0.9)] backdrop-blur-xl",
        !reduced && "anim-float",
        className,
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <span
        aria-hidden="true"
        className={cn("absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r", accent)}
      />
      {children}
    </motion.div>
  );
}

function CardHeader({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-emerald-600">
        {status}
      </span>
    </div>
  );
}
