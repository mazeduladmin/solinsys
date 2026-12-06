"use client";

import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

/**
 * Full-width conversion band between testimonials and contact.
 * Own <section> (not Section) so the gradient bleeds edge to edge.
 */
export function CtaBanner() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#1d4ed8_0%,#2563eb_38%,#7c3aed_100%)] py-20 md:py-24"
    >
      {/* White grid overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 100%)",
        }}
      />

      {/* Blurred orbs */}
      <span
        aria-hidden="true"
        className="anim-drift pointer-events-none absolute -left-20 -top-16 h-72 w-72 rounded-full bg-cyan/35 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="anim-drift pointer-events-none absolute right-[8%] top-4 h-64 w-64 rounded-full bg-white/20 blur-[110px]"
        style={{ animationDelay: "-6s" }}
      />
      <span
        aria-hidden="true"
        className="anim-drift pointer-events-none absolute -bottom-24 right-[-6%] h-72 w-72 rounded-full bg-violet/50 blur-[110px]"
        style={{ animationDelay: "-12s" }}
      />

      {/* Floating geometric outlines */}
      <span
        aria-hidden="true"
        className="anim-float absolute left-[12%] top-[18%] hidden h-20 w-20 rounded-2xl border border-white/25 lg:block"
      />
      <span
        aria-hidden="true"
        className="anim-float absolute bottom-[16%] right-[14%] hidden h-24 w-24 rounded-full border border-white/25 lg:block"
        style={{ animationDelay: "-4s" }}
      />

      <div className="container-x relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-white/70">
              Let&apos;s build
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 id="cta-title" className="display-lg mt-5 text-white">
              Have an Idea? Let&apos;s Build Something{" "}
              <span className="shimmer-text">Extraordinary</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-base text-white/75 sm:text-lg">
              Whether you need a powerful website, a custom software application,
              or a complete digital transformation solution, Solinsys Technology
              is ready to help turn your vision into reality.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button href="#contact" variant="light">
                Start Your Project
              </Button>
              <Button href="#contact" variant="ghost-dark">
                Talk to Our Team
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-6 text-sm text-white/60">
              No obligation — a short conversation is enough to map scope,
              architecture and next steps.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
