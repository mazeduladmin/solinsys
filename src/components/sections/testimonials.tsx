"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { testimonials, type Testimonial } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

function QuoteCard({ t }: { t: Testimonial }) {
  return (
    <figure className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-7 shadow-soft sm:p-9">
      <span
        aria-hidden="true"
        className="absolute right-6 top-4 font-display text-6xl leading-none text-royal/15"
      >
        &ldquo;
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal via-cyan to-violet"
      />

      <blockquote className="relative">
        <p className="text-lg leading-relaxed text-ink/85">{t.quote}</p>
      </blockquote>

      <figcaption className="relative mt-7 flex items-center gap-4 border-t border-line pt-6">
        <span
          aria-hidden="true"
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-display text-sm font-bold text-white",
            t.accent,
          )}
        >
          {t.monogram}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-navy">{t.name}</p>
          <p className="truncate text-sm text-muted">
            {t.designation} · {t.organisation}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
          Demo
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;
  const current = testimonials[index]!;

  const pause = useCallback(() => setPaused(true), []);
  const play = useCallback(() => setPaused(false), []);

  const goPrev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );
  const goNext = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Auto-advance — never under reduced motion, never while paused.
  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(goNext, 6500);
    return () => window.clearInterval(id);
  }, [paused, reduced, goNext]);

  const select = (i: number) => setIndex(((i % count) + count) % count);

  return (
    <Section id="testimonials" tone="white" labelledBy="testimonials-title" grid>
      {/* Ambient decoration */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-royal/15 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-cyan/20 blur-3xl"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <span id="testimonials-title">
              Building Relationships Through <span className="text-grad-dark">Technology</span>.
            </span>
          }
        />

        <div className="mt-7 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-center text-[0.78rem] font-medium text-amber-800">
            Demo content — placeholder testimonials to be replaced with verified client feedback
            before launch.
          </p>
        </div>

        {/* Slider */}
        <div
          className="relative mx-auto mt-11 max-w-3xl"
          onMouseEnter={pause}
          onMouseLeave={play}
          onFocusCapture={pause}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) play();
          }}
        >
          <div
            aria-live="polite"
            aria-atomic="true"
            aria-label="Client testimonials"
            className="relative flex min-h-[19rem] items-center sm:min-h-[17rem]"
          >
            {reduced ? (
              <div className="w-full">
                <QuoteCard t={current} />
              </div>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <QuoteCard t={current} />
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy transition-all duration-300 hover:border-royal/40 hover:text-royal hover:shadow-soft"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div role="group" aria-label="Choose testimonial" className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-label={`Show testimonial ${i + 1} of ${count}`}
                  aria-current={i === index}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-navy" : "w-3 bg-line hover:bg-royal/40",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy transition-all duration-300 hover:border-royal/40 hover:text-royal hover:shadow-soft"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
