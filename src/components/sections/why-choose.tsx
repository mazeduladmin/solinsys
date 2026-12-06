"use client";

import { useReducedMotion } from "motion/react";
import { Section, SectionHeading } from "@/components/ui/section";
import { RevealItem, RevealStagger } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { reasons } from "@/lib/data/reasons";

/**
 * Dark navy band — the eight reasons businesses choose Solinsys,
 * presented as glass cards over a drifting orb + dot-grid backdrop.
 */
export function WhyChoose() {
  const reduced = useReducedMotion();

  return (
    <Section id="why-choose" tone="dark" grid labelledBy="why-title">
      {/* Ambient orbs */}
      <span
        aria-hidden="true"
        className="anim-drift pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-royal/30 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="anim-drift pointer-events-none absolute -right-20 bottom-4 h-72 w-72 rounded-full bg-violet/25 blur-[110px]"
        style={{ animationDelay: "-8s" }}
      />

      {/* Dot grid overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dot-grid-dark opacity-30"
      />

      {/* Top / bottom hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
      />

      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="Why Solinsys"
          title={
            <span id="why-title">
              Why Businesses Choose{" "}
              <span className="text-grad">Solinsys Technology</span>.
            </span>
          }
          description="The principles behind how we scope, build and support every engagement."
        />

        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, i) => (
            <RevealItem key={item.title} className="h-full">
              <div className="group glass-dark relative flex h-full flex-col rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan/40 hover:bg-white/8">
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 font-mono text-[0.66rem] text-white/30"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Icon tile with hover glow */}
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-royal/30 to-cyan/25 text-cyan">
                  {!reduced && (
                    <span
                      aria-hidden="true"
                      className="anim-pulse-ring absolute inset-0 rounded-xl border border-cyan/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}
                  <Icon name={item.icon} className="h-5 w-5" aria-hidden="true" />
                </span>

                <h3 className="mt-5 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-white/55">
                  {item.description}
                </p>

                {/* Accent underline — grows on hover */}
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-0 bg-gradient-to-r from-cyan to-royal-light transition-all duration-500 group-hover:w-full"
                />
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Section>
  );
}
