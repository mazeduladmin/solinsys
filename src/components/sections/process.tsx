"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { processSteps } from "@/lib/data/process";

export function Process() {
  const reduced = useReducedMotion();

  return (
    <Section id="process" tone="white" grid labelledBy="process-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="How We Work"
          title={
            <span id="process-title">
              From Vision to <span className="text-grad-dark">Reality</span>.
            </span>
          }
          description="A disciplined five-stage path that keeps scope, design and engineering aligned from the first conversation to post-launch support."
        />

        {/* Desktop: horizontal timeline ---------------------------------- */}
        <div className="relative mt-16 hidden lg:block">
          {/* Track */}
          <div className="absolute left-[10%] right-[10%] top-7 h-px bg-line" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            initial={reduced ? undefined : { scaleX: 0 }}
            whileInView={reduced ? undefined : { scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="absolute left-[10%] right-[10%] top-7 h-px origin-left bg-gradient-to-r from-cyan via-royal to-violet"
          />

          <RevealStagger
            as="ol"
            className="relative grid grid-cols-5 gap-5"
            amount={0.3}
            stagger={0.12}
          >
            {processSteps.map((step) => (
              <RevealItem key={step.number} as="li">
                <div className="group flex flex-col items-center text-center">
                    {/* Node */}
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white shadow-soft transition-all duration-500 group-hover:border-royal/50 group-hover:shadow-[0_18px_38px_-18px_rgb(37_99_235/0.8)]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-royal/8 to-cyan/12 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <span className="relative font-mono text-sm font-semibold text-royal">
                        {step.number}
                      </span>
                      {!reduced && (
                        <span
                          aria-hidden="true"
                          className="anim-pulse-ring absolute inset-0 rounded-full border border-royal/0 group-hover:border-royal/50"
                        />
                      )}
                    </span>

                    {/* Content */}
                    <span className="mt-6 flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cyan transition-transform duration-500 group-hover:-translate-y-1">
                      <Icon name={step.icon} className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[15rem] text-[0.86rem] leading-relaxed text-muted">
                      {step.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center justify-center gap-2 text-[0.76rem] text-ink/65"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-cyan"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>
            ))}
          </RevealStagger>
        </div>

        {/* Mobile / tablet: vertical timeline ---------------------------- */}
        <div className="relative mt-12 lg:hidden">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-cyan via-royal to-violet opacity-40"
          />
          <RevealStagger as="ol" className="space-y-5" amount={0.2} stagger={0.08}>
            {processSteps.map((step, i) => (
              <Reveal key={step.number} as="li" delay={i * 0.06} y={22}>
                <div className="group relative flex gap-5">
                  {/* Node */}
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-white font-mono text-[0.8rem] font-semibold text-royal shadow-soft">
                    {step.number}
                  </span>

                  <div className="flex-1 rounded-2xl border border-line bg-white p-5 transition-all duration-500 group-hover:border-royal/35 group-hover:shadow-soft">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-cyan">
                        <Icon name={step.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-navy">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">
                      {step.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="rounded-full bg-surface px-3 py-1 text-[0.72rem] text-ink/70"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </RevealStagger>
        </div>
      </div>
    </Section>
  );
}
