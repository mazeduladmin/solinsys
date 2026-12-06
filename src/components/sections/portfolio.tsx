"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  projects,
  projectFilters,
  type Project,
  type ProjectCategory,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Preview mockups — abstract interface sketches built from divs only.
 * ------------------------------------------------------------------ */

function Glass({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-lg border border-white/10 bg-white/10 backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block h-1.5 rounded-full bg-white/25", className)} />;
}

function ProjectMockup({ visual, accent }: { visual: Project["visual"]; accent: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 p-4">
      {/* Soft accent glow behind the mockup */}
      <span
        className={cn(
          "absolute -right-10 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-60 blur-2xl",
          accent,
        )}
      />

      <div className="relative flex h-full flex-col">
        {visual === "dashboard" && (
          <div className="flex h-full gap-3">
            {/* Sidebar */}
            <Glass className="flex w-12 shrink-0 flex-col items-center gap-2.5 py-3">
              <span className="h-5 w-5 rounded-md bg-gradient-to-br from-cyan to-royal" />
              <Bar className="h-1 w-5 opacity-70" />
              <Bar className="h-1 w-5 opacity-40" />
              <Bar className="h-1 w-5 opacity-40" />
              <Bar className="h-1 w-5 opacity-40" />
            </Glass>
            <div className="flex min-w-0 flex-1 flex-col gap-2.5">
              <div className="grid grid-cols-3 gap-2.5">
                {[0, 1, 2].map((i) => (
                  <Glass key={i} className="flex flex-col gap-1.5 p-2.5">
                    <Bar className="h-1 w-6" />
                    <span className="block h-3 w-9 rounded bg-white/60" />
                  </Glass>
                ))}
              </div>
              <Glass className="flex flex-1 items-end gap-1.5 p-3">
                {[38, 62, 48, 84, 56, 72, 92, 66].map((h, i) => (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-t bg-gradient-to-t",
                      i % 2 === 0 ? "from-royal/70 to-cyan/80" : "from-cyan/60 to-royal-light/70",
                    )}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </Glass>
            </div>
          </div>
        )}

        {visual === "commerce" && (
          <div className="flex h-full flex-col gap-2.5">
            <Glass className="flex items-center gap-2 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan/80" />
              <Bar className="h-1.5 flex-1" />
              <span className="h-3.5 w-8 rounded-full bg-gradient-to-r from-royal to-cyan" />
            </Glass>
            <div className="grid flex-1 grid-cols-3 gap-2.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Glass key={i} className="flex flex-col gap-1.5 p-2">
                  <span className="block h-9 w-full rounded-md bg-gradient-to-br from-white/25 to-white/5" />
                  <Bar className="h-1 w-full" />
                  <span className="block h-2 w-6 rounded bg-cyan/70" />
                </Glass>
              ))}
            </div>
          </div>
        )}

        {visual === "mobile" && (
          <div className="flex h-full items-center justify-center">
            <div className="relative flex h-full w-[46%] flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
              <span className="mx-auto mt-2 block h-1 w-8 rounded-full bg-white/40" />
              <div className="flex items-center justify-between px-3 pb-2 pt-2.5">
                <Bar className="h-1.5 w-10" />
                <span className="h-3 w-3 rounded-full bg-cyan/70" />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-2.5 pb-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 p-2">
                    <span className="h-5 w-5 shrink-0 rounded-md bg-gradient-to-br from-royal to-cyan" />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <Bar className="h-1 w-full" />
                      <Bar className="h-1 w-2/3 opacity-60" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {visual === "portal" && (
          <div className="grid h-full grid-cols-5 gap-2.5">
            <Glass className="col-span-3 flex flex-col gap-2.5 p-3">
              <Bar className="h-2 w-16 opacity-80" />
              <span className="block h-6 w-full rounded-md border border-white/10 bg-white/5" />
              <span className="block h-6 w-full rounded-md border border-white/10 bg-white/5" />
              <span className="block h-6 w-3/4 rounded-md border border-white/10 bg-white/5" />
              <span className="mt-auto block h-5 w-20 rounded-full bg-gradient-to-r from-royal to-cyan" />
            </Glass>
            <Glass className="col-span-2 flex flex-col gap-2.5 p-3">
              <Bar className="h-1.5 w-10 opacity-80" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-cyan/70" />
                  <Bar className="h-1 flex-1" />
                </div>
              ))}
            </Glass>
          </div>
        )}

        {visual === "automation" && (
          <div className="flex h-full flex-col items-center justify-center gap-2.5">
            <div className="flex w-full items-center justify-between gap-2.5">
              <Glass className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan/80" />
                <Bar className="h-1 w-8" />
              </Glass>
              <span aria-hidden="true" className="h-px flex-1 border-t border-dashed border-cyan/50" />
              <Glass className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-royal-light/80" />
                <Bar className="h-1 w-8" />
              </Glass>
            </div>
            <div className="flex w-full items-center justify-between gap-2.5 pl-8">
              <Glass className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-violet/70" />
                <Bar className="h-1 w-8" />
              </Glass>
              <span aria-hidden="true" className="h-px flex-1 border-t border-dashed border-royal/50" />
              <Glass className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan/80" />
                <Bar className="h-1 w-8" />
              </Glass>
            </div>
            <div className="flex w-full items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-4 w-px border-l border-dashed border-cyan/50" />
            </div>
            <Glass className="flex w-2/3 items-center justify-center gap-2 px-3 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-cyan to-royal" />
              <Bar className="h-1 w-14" />
            </Glass>
          </div>
        )}

        {visual === "data" && (
          <div className="flex h-full flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <Bar className="h-2 w-20 opacity-80" />
              <span className="ml-auto rounded-full border border-white/10 bg-white/10 px-2 py-0.5 font-mono text-[0.5rem] text-white/70">
                cleaned
              </span>
            </div>
            <Glass className="flex flex-1 flex-col gap-2 p-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 shrink-0 rounded-full",
                      i % 2 === 0 ? "bg-cyan/70" : "bg-royal-light/70",
                    )}
                  />
                  <Bar className="h-1 flex-1" />
                  <Bar className="h-1 w-10 opacity-60" />
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[0.5rem]",
                      i % 3 === 0 ? "bg-cyan/25 text-cyan" : "bg-white/10 text-white/60",
                    )}
                  >
                    synced
                  </span>
                </div>
              ))}
            </Glass>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Expandable detail bullets — honest, generic engineering notes.
 * ------------------------------------------------------------------ */

const detailBullets: Record<string, string[]> = {
  "operations-command-dashboard": [
    "Live tiles share one data contract so every panel stays consistent as numbers update.",
    "Alerts are grouped and de-duplicated before they reach the operator's queue.",
    "Drill-downs are deep-linkable, so a view can be shared as a URL rather than a screenshot.",
  ],
  "retail-commerce-platform": [
    "Catalogue, cart and checkout are separated so a promotion engine can change without touching payments.",
    "Inventory is reserved at checkout start and reconciled on failure, avoiding oversells.",
    "Admin merchandising tools reuse the same component library as the storefront.",
  ],
  "field-service-mobile-app": [
    "Writes queue locally first, then sync when connectivity returns — jobs keep working offline.",
    "Maps and schedules load from a pre-cached subset of data to stay responsive in the field.",
    "Photo attachments are compressed on-device before upload to protect data usage.",
  ],
  "institutional-services-portal": [
    "Requests move through explicit status states, so members always see where a submission stands.",
    "Document uploads are validated and virus-checked before they attach to a record.",
    "Role-based access keeps staff, members and administrators on separate permission paths.",
  ],
  "workflow-automation-suite": [
    "Each step is a logged, idempotent action — retries never duplicate an outcome.",
    "Escalation timers are configurable per branch rather than hard-coded into the flow.",
    "Every run keeps an audit trail of who approved what, and when.",
  ],
  "unified-data-console": [
    "Import, validation and publishing are staged so bad records never reach downstream systems.",
    "Schema changes are versioned to keep connected systems compatible during rollout.",
    "Conflicts surface for manual review instead of silently overwriting the newer record.",
  ],
};

const genericBullets = [
  "Built around a clear component structure so screens stay consistent as the product grows.",
  "Accessibility and performance are treated as requirements, not clean-up tasks.",
  "Structured so the concept can be extended into a production build without a rewrite.",
];

/* ------------------------------------------------------------------ *
 * Section
 * ------------------------------------------------------------------ */

export function Portfolio() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const cardTransition = { duration: 0.4, ease: [0.16, 1, 0.3, 1] } as const;

  return (
    <Section id="work" tone="soft" labelledBy="work-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <span id="work-title">
              Turning Ideas into <span className="text-grad-dark">Digital Experiences</span>.
            </span>
          }
          description="A selection of concept projects that show how we approach product design and engineering. Each one is clearly marked as a demo."
        />

        {/* Filters */}
        <div className="mt-9 flex justify-center">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {projectFilters.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(option);
                    setExpanded(null);
                  }}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-all duration-300",
                    active
                      ? "bg-navy text-white shadow-soft"
                      : "text-muted hover:bg-white hover:text-navy",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const isOpen = expanded === p.id;
              const bullets = detailBullets[p.id] ?? genericBullets;

              const details = (
                <div className="mt-4 space-y-3 rounded-2xl border border-line bg-white p-4">
                  <ul className="space-y-2">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-ink/75">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-royal to-cyan"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <p className="border-t border-line pt-3 font-mono text-[0.68rem] leading-relaxed text-muted">
                    Demo concept — not a delivered client project. Case studies will be published
                    here once shared by our clients.
                  </p>
                </div>
              );

              return (
                <motion.article
                  key={p.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
                  animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={cardTransition}
                  className="group overflow-hidden rounded-[1.35rem] border border-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float"
                >
                  {/* Preview */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    <span aria-hidden="true" className="absolute inset-0 grid-lines-dark opacity-70" />
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                      <ProjectMockup visual={p.visual} accent={p.accent} />
                    </div>
                    <span
                      className={cn(
                        "absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-amber-700",
                      )}
                    >
                      Demo concept
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="font-mono text-[0.66rem] uppercase tracking-widest text-royal">
                      {p.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-navy">{p.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{p.description}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-surface px-2.5 py-1 text-[0.7rem] text-ink/70"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : p.id)}
                      className="link-underline mt-5 text-[0.85rem] text-navy"
                    >
                      {isOpen ? "Hide Details" : "View Project"}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 text-royal transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>

                    {reduced ? (
                      isOpen && details
                    ) : (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="details"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            {details}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-[0.82rem] leading-relaxed text-muted">
          Projects shown are internal demo concepts used to illustrate our design and engineering
          approach.
        </p>
      </div>
    </Section>
  );
}
