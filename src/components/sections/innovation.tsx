"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  AnimatePresence,
  useInView,
} from "motion/react";
import { Section, SectionHeading } from "@/components/ui/section";
import { RevealStagger, RevealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Stage = {
  label: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
};

/** The five stages, laid out clockwise around the core (viewBox 600×520). */
const stages: Stage[] = [
  {
    label: "Discovery",
    icon: "search",
    title: "Discovery",
    description:
      "We map the problem before proposing a solution: users, workflows, constraints and success criteria are documented together. The output is a shared scope both business and engineering can stand behind.",
    points: [
      "Stakeholder interviews and workflow mapping",
      "Requirements ranked by value and risk",
      "Success criteria agreed up front",
    ],
  },
  {
    label: "Architecture",
    icon: "layers",
    title: "Architecture",
    description:
      "Scope is translated into a system shape — services, data models, integrations and deployment topology. Decisions are written down so the build stays consistent as the team grows.",
    points: [
      "Service and data model design",
      "Integration and security boundaries",
      "Documented technical decisions",
    ],
  },
  {
    label: "Interface",
    icon: "palette",
    title: "Interface",
    description:
      "Flows become a tangible interface, starting with structure and states before visual polish. Prototypes are exercised with real content so surprises surface early.",
    points: [
      "Information architecture and wireframes",
      "Design system components and tokens",
      "Interactive prototypes with real content",
    ],
  },
  {
    label: "Engineering",
    icon: "code",
    title: "Engineering",
    description:
      "The product is built in small, reviewable increments with automated tests running alongside the code. Frequent, staged releases keep progress visible and regressions contained.",
    points: [
      "Iterative builds with code review",
      "Automated tests and continuous delivery",
      "Staged releases with rollback paths",
    ],
  },
  {
    label: "Operations",
    icon: "server",
    title: "Operations",
    description:
      "Once live, the system is observed rather than assumed — logs, metrics and alerts show how it behaves under real demand. We maintain and improve it as requirements evolve.",
    points: [
      "Monitoring, logging and alerting",
      "Security patches and dependency care",
      "Iterative improvements from real usage",
    ],
  },
];

/** Node positions inside the diagram (viewBox 600×520), clockwise from top. */
const POSITIONS = [
  { x: 300, y: 64 },
  { x: 512, y: 180 },
  { x: 468, y: 384 },
  { x: 132, y: 384 },
  { x: 88, y: 180 },
];

const CORE = { x: 300, y: 260 };

const capabilities = [
  "Composable architecture",
  "Design systems",
  "Automated delivery",
  "Observability built in",
];

/**
 * Innovation showcase — an explorable system-architecture diagram.
 * A glowing core ("Your Idea") links to five stage nodes; clicking or
 * focusing a node swaps the detail panel beside it. When motion is
 * allowed the diagram cycles itself until the visitor interacts.
 */
export function Innovation() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.3 });

  const select = (i: number) => {
    setInteracted(true);
    setActive(i);
  };

  // Auto-cycle until the visitor takes over (skipped under reduced motion).
  useEffect(() => {
    if (reduced || interacted || !inView) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % stages.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reduced, interacted, inView]);

  const stage = stages[active];

  const detail = (
    <>
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan">
        Step {String(active + 1).padStart(2, "0")} /{" "}
        {String(stages.length).padStart(2, "0")}
      </span>
      <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
        {stage.title}
      </h3>
      <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">
        {stage.description}
      </p>
      <ul className="mt-5 space-y-3">
        {stage.points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
            />
            <span className="text-[0.85rem] leading-relaxed text-white/70">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <Section id="innovation" tone="dark" labelledBy="innovation-title">
      <div className="container-x">
        <SectionHeading
          tone="dark"
          eyebrow="Innovation"
          title={
            <span id="innovation-title">
              Innovation Is at the Heart of{" "}
              <span className="text-grad">Everything We Build</span>.
            </span>
          }
          description="Watch an idea move through the layers of a Solinsys system — from the first requirement to a live, connected platform."
        />

        <div ref={stageRef} className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* ——— Visual: animated system architecture ——— */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy-800/70 p-6 sm:p-8 lg:col-span-7">
            <span aria-hidden="true" className="absolute inset-0 grid-lines-dark" />
            <span
              aria-hidden="true"
              className="anim-drift pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-royal/35 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="anim-drift pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-cyan/25 blur-3xl"
              style={{ animationDelay: "-7s" }}
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cyan">
                  System architecture
                </span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-cyan/70" />
                  <span className="h-2 w-2 rounded-full bg-royal-light/70" />
                  <span className="h-2 w-2 rounded-full bg-violet/70" />
                </span>
              </div>

              {/* Diagram */}
              <div className="relative mt-4 aspect-[600/520] w-full">
                <svg
                  viewBox="0 0 600 520"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <linearGradient id="innov-link" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="55%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>

                  {POSITIONS.map((p, i) => (
                    <g
                      key={stages[i].label}
                      className="transition-opacity duration-500"
                      style={{ opacity: active === i ? 1 : 0.4 }}
                    >
                      <line
                        x1={CORE.x}
                        y1={CORE.y}
                        x2={p.x}
                        y2={p.y}
                        stroke="url(#innov-link)"
                        strokeWidth="1.6"
                      />
                      <line
                        x1={CORE.x}
                        y1={CORE.y}
                        x2={p.x}
                        y2={p.y}
                        stroke="#67E8F9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className={reduced ? "" : "flow-dash"}
                      />
                    </g>
                  ))}
                </svg>

                {/* Central core */}
                <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(circle,rgb(34_211_238/0.35),rgb(37_99_235/0.25)_60%,transparent_75%)] text-center backdrop-blur-sm">
                  {!reduced && (
                    <>
                      <span
                        aria-hidden="true"
                        className="anim-pulse-ring absolute inset-0 rounded-full border border-cyan/50"
                      />
                      <span
                        aria-hidden="true"
                        className="anim-pulse-ring absolute -inset-3 rounded-full border border-royal-light/40"
                        style={{ animationDelay: "1.7s" }}
                      />
                    </>
                  )}
                  <span className="px-2 font-display text-[0.8rem] font-semibold leading-tight text-white">
                    Your Idea
                  </span>
                  <span className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-cyan/80">
                    core
                  </span>
                </div>

                {/* Satellite stage nodes — real buttons */}
                {stages.map((s, i) => {
                  const isActive = active === i;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => select(i)}
                      onFocus={() => select(i)}
                      aria-pressed={isActive}
                      aria-label={`${s.label} — show stage details`}
                      className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                      style={{
                        left: `${(POSITIONS[i].x / 600) * 100}%`,
                        top: `${(POSITIONS[i].y / 520) * 100}%`,
                      }}
                    >
                      <span
                        className={cn(
                          "relative flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-500 sm:h-14 sm:w-14",
                          isActive
                            ? "scale-110 border-cyan/60 bg-cyan/15 text-cyan shadow-[0_0_30px_-6px_rgb(34_211_238/0.65)]"
                            : "border-white/15 bg-white/6 text-white/70 hover:border-cyan/45 hover:text-white",
                        )}
                      >
                        {isActive && !reduced && (
                          <span
                            aria-hidden="true"
                            className="anim-pulse-ring absolute inset-0 rounded-full border border-cyan/50"
                          />
                        )}
                        <Icon name={s.icon} className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[0.58rem] uppercase tracking-[0.12em] transition-colors duration-500 sm:text-[0.62rem]",
                          isActive ? "text-cyan" : "text-white/45",
                        )}
                      >
                        {s.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Floating glass cards */}
              <div
                aria-hidden="true"
                className="anim-float absolute left-0 top-8 hidden w-40 rounded-xl border border-white/12 bg-white/8 p-3 backdrop-blur-xl sm:block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/55">
                    Data flow
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[0.6rem] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    active
                  </span>
                </div>
                <div className="mt-2.5 flex h-8 items-end gap-1">
                  {[34, 52, 40, 66, 54, 78, 62, 86].map((h, i) => (
                    <span
                      key={i}
                      className="w-full rounded-sm bg-gradient-to-t from-royal to-cyan"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="anim-float absolute bottom-0 right-0 hidden w-40 rounded-xl border border-white/12 bg-white/8 p-3 backdrop-blur-xl sm:block"
                style={{ animationDelay: "-3.5s" }}
              >
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/55">
                  Pipeline
                </span>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-cyan to-royal" />
                  <span className="font-mono text-[0.6rem] text-white/60">
                    passing
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-royal to-violet" />
                  <span className="font-mono text-[0.6rem] text-white/60">
                    staged
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ——— Detail panel ——— */}
          <div className="glass-dark flex flex-col justify-center rounded-[1.75rem] p-6 sm:p-8 lg:col-span-5">
            {reduced ? (
              <div>{detail}</div>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {detail}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Stage tabs */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {stages.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => select(i)}
                  onFocus={() => select(i)}
                  aria-pressed={active === i}
                  className={cn(
                    "rounded-full px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition-all duration-500",
                    active === i
                      ? "bg-cyan/15 text-cyan"
                      : "border border-white/10 bg-white/4 text-white/50 hover:border-cyan/40 hover:text-white/80",
                  )}
                >
                  {String(i + 1).padStart(2, "0")} · {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Capability pills */}
        <RevealStagger className="mt-10" delay={0.1}>
          <ul className="flex flex-wrap justify-center gap-3">
            {capabilities.map((cap, i) => (
              <li key={cap}>
                <RevealItem>
                  <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8rem] text-white/70">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        i % 2 === 0 ? "bg-cyan" : "bg-royal-light",
                      )}
                    />
                    {cap}
                  </span>
                </RevealItem>
              </li>
            ))}
          </ul>
        </RevealStagger>
      </div>
    </Section>
  );
}
