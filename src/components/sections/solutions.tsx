"use client";

import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { RevealStagger, RevealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { solutions, type Solution } from "@/lib/data/solutions";
import { cn } from "@/lib/utils";

export function Solutions() {
  return (
    <Section id="solutions" tone="soft" labelledBy="solutions-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Deliver"
          title={
            <span id="solutions-title">
              Smart Solutions for <span className="text-grad-dark">Real-World Challenges</span>.
            </span>
          }
          description="Complete digital systems — designed, engineered and integrated around the way your organisation actually operates."
        />

        <RevealStagger
          className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          amount={0.12}
          stagger={0.07}
        >
          {solutions.map((solution) => (
            <RevealItem key={solution.id} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-line bg-white p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-royal/35 hover:shadow-float">
                {/* Interface mockup */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-navy">
                  <span aria-hidden="true" className="absolute inset-0 grid-lines-dark opacity-60" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-royal/45 blur-2xl transition-opacity duration-700 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.05]">
                    <SolutionMockup type={solution.mockup} />
                  </div>
                </div>

                {/* Body */}
                <div className="mt-5 flex flex-1 flex-col">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-royal/10 text-royal transition-colors duration-500 group-hover:bg-royal group-hover:text-white">
                    <Icon name={solution.icon} className="h-4.5 w-4.5" />
                  </span>

                  <h3 className="mt-3.5 font-display text-[1.02rem] font-semibold leading-snug tracking-tight text-navy">
                    {solution.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-muted">
                    {solution.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                    {solution.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-[0.78rem] text-ink/70"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-royal to-cyan"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <span className="link-underline mt-4 self-start text-[0.84rem] text-navy">
                    Explore solution
                    <ArrowUpRight className="h-4 w-4 text-royal transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Mini interface mockups — pure markup, no images                     */
/* ------------------------------------------------------------------ */

const bar = "rounded-full bg-gradient-to-r from-royal-light to-cyan";
const panel = "rounded-md border border-white/10 bg-white/6 backdrop-blur-[2px]";

function SolutionMockup({ type }: { type: Solution["mockup"] }) {
  const wrap = "absolute inset-0 flex flex-col gap-1.5 p-3.5";

  switch (type) {
    case "table":
      return (
        <div className={wrap}>
          <div className="flex gap-1.5">
            <span className={cn(panel, "h-2.5 w-16")} />
            <span className={cn(panel, "h-2.5 w-10 opacity-60")} />
            <span className="ml-auto h-2.5 w-12 rounded-full bg-cyan/70" />
          </div>
          {[82, 64, 74, 56].map((w, i) => (
            <div key={i} className={cn(panel, "flex items-center gap-2 px-2 py-1.5")}>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/80" />
              <span className={cn(bar, "h-1.5")} style={{ width: `${w * 0.34}px` }} />
              <span className="ml-auto h-1.5 w-8 rounded-full bg-white/25" />
            </div>
          ))}
        </div>
      );

    case "chart":
      return (
        <div className={cn(wrap, "justify-end")}>
          <div className="flex items-end gap-1.5">
            {[34, 52, 40, 66, 58, 78, 70].map((h, i) => (
              <span
                key={i}
                className={cn(bar, "flex-1")}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <div className={cn(panel, "flex justify-between px-2 py-1")}>
            <span className="h-1.5 w-10 rounded-full bg-white/30" />
            <span className="h-1.5 w-6 rounded-full bg-cyan/70" />
          </div>
        </div>
      );

    case "grid":
      return (
        <div className={cn(wrap, "grid grid-cols-3 gap-1.5")}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className={cn(panel, "flex flex-col justify-center gap-1 px-2")}
            >
              <span className={cn(bar, "h-1.5 w-3/4")} style={{ opacity: 1 - i * 0.1 }} />
              <span className="h-1 w-1/2 rounded-full bg-white/25" />
            </span>
          ))}
        </div>
      );

    case "flow":
      return (
        <div className={cn(wrap, "justify-center")}>
          <svg viewBox="0 0 200 60" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path
              d="M30 30 H80 M120 30 H170 M100 14 V6 M100 46 V54"
              stroke="#38BDF8"
              strokeWidth="2"
              fill="none"
              className="flow-dash"
              strokeOpacity="0.8"
            />
          </svg>
          <div className="relative flex items-center justify-between px-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  panel,
                  "flex h-9 w-9 items-center justify-center rounded-full",
                  i === 1 && "border-cyan/60 bg-cyan/15",
                )}
              >
                <span
                  className={cn("h-2.5 w-2.5 rounded-full", i === 1 ? "bg-cyan" : "bg-royal-light")}
                />
              </span>
            ))}
          </div>
          <div className="relative mx-auto h-1.5 w-24 rounded-full bg-white/15" />
        </div>
      );

    case "map":
      return (
        <div className={cn(wrap, "justify-center")}>
          <span aria-hidden="true" className="dot-grid-dark absolute inset-0 opacity-70" />
          <svg viewBox="0 0 200 80" className="relative h-full w-full" aria-hidden="true">
            <path
              d="M20 60 C60 20, 110 70, 180 25"
              stroke="url(#map-grad)"
              strokeWidth="2"
              fill="none"
              className="flow-dash-slow"
            />
            <defs>
              <linearGradient id="map-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <circle cx="20" cy="60" r="4" fill="#22D3EE" />
            <circle cx="110" cy="48" r="4" fill="#60A5FA" />
            <circle cx="180" cy="25" r="4" fill="#A78BFA" />
          </svg>
        </div>
      );

    case "cards":
      return (
        <div className={cn(wrap, "gap-2")}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                panel,
                "flex items-center gap-2 px-2.5 py-2",
                i === 1 && "border-cyan/40 bg-cyan/8",
              )}
            >
              <span
                className={cn(
                  "h-4 w-4 rounded",
                  i === 1 ? "bg-cyan/80" : "bg-gradient-to-br from-royal-light to-violet",
                )}
              />
              <span className="flex-1 space-y-1">
                <span className={cn(bar, "block h-1.5 w-2/3")} />
                <span className="block h-1 w-1/3 rounded-full bg-white/25" />
              </span>
            </span>
          ))}
        </div>
      );

    case "kanban":
      return (
        <div className={cn(wrap, "grid grid-cols-3 gap-1.5")}>
          {[0, 1, 2].map((col) => (
            <span key={col} className="flex flex-col gap-1.5 rounded-md bg-white/4 p-1.5">
              <span className="h-1.5 w-8 rounded-full bg-white/35" />
              {Array.from({ length: col === 1 ? 3 : 2 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    panel,
                    "block h-6 rounded",
                    col === 1 && i === 0 && "border-cyan/50 bg-cyan/12",
                  )}
                />
              ))}
            </span>
          ))}
        </div>
      );

    case "api":
    default:
      return (
        <div className={cn(wrap, "font-mono")}>
          <div className={cn(panel, "flex-1 space-y-1.5 p-2.5")}>
            <span className="block h-1.5 w-24 rounded-full bg-cyan/70" />
            <span className="block h-1.5 w-32 rounded-full bg-white/30" />
            <span className="block h-1.5 w-20 rounded-full bg-royal-light/80" />
            <span className="block h-1.5 w-28 rounded-full bg-white/20" />
          </div>
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.55rem] font-semibold text-emerald-300">
              200 OK
            </span>
            <span className="h-1.5 w-16 rounded-full bg-white/20" />
          </div>
        </div>
      );
  }
}
