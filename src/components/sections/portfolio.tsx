"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  projects,
  projectFilters,
  type ProjectCategory,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Section — project cards rendered with real screenshots.
 * ------------------------------------------------------------------ */

export function Portfolio() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<Record<string, number>>({});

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
          description="Platforms and products we have designed and engineered — from a live service-management system to commerce, field operations and data tooling."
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
              const imageIndex = Math.min(activeImage[p.id] ?? 0, p.images.length - 1);
              const image = p.images[imageIndex];

              const details = (
                <div className="mt-4 space-y-3 rounded-2xl border border-line bg-surface p-4">
                  <ul className="space-y-2">
                    {p.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-ink/75">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-royal to-cyan"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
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
                  {/* Screenshot */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                      <Image
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>

                    {/* Gallery dots for multi-screenshot projects (PUMS) */}
                    {p.images.length > 1 && (
                      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                        {p.images.map((shot, index) => (
                          <button
                            key={shot.src}
                            type="button"
                            aria-pressed={index === imageIndex}
                            aria-label={`Show ${p.title} screenshot ${index + 1}: ${shot.caption ?? ""}`}
                            onClick={() => setActiveImage((prev) => ({ ...prev, [p.id]: index }))}
                            className={cn(
                              "h-2 w-2 rounded-full transition-all duration-300",
                              index === imageIndex
                                ? "w-5 bg-white"
                                : "bg-white/45 hover:bg-white/80",
                            )}
                          />
                        ))}
                      </div>
                    )}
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
      </div>
    </Section>
  );
}
