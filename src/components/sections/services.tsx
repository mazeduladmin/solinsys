"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { RevealStagger, RevealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

/** Hands the chosen service to the contact form, then scrolls to it. */
function selectService(title: string) {
  window.dispatchEvent(new CustomEvent("solinsys:select-service", { detail: title }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Services() {
  return (
    <Section id="services" tone="white" labelledBy="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <span id="services-title">
              Technology Services Designed to{" "}
              <span className="text-grad-dark">Move Your Business Forward</span>.
            </span>
          }
          description="Six disciplines, one accountable team — engaged individually or combined into a complete delivery programme."
        />

        <RevealStagger
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          amount={0.15}
          stagger={0.08}
        >
          {services.map((service) => (
            <RevealItem key={service.id} className="h-full">
              <article className="group relative h-full rounded-[1.35rem] bg-gradient-to-br from-line via-line to-line p-px transition-all duration-500 hover:from-royal hover:via-cyan hover:to-violet">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[1.3rem] bg-white p-6">
                  {/* Hover glow */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-25",
                      service.gradient,
                    )}
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_16px_32px_-18px_rgb(7_22_38/0.7)] transition-transform duration-500 group-hover:-translate-y-1",
                        service.gradient,
                      )}
                    >
                      <Icon name={service.icon} className="h-5.5 w-5.5" strokeWidth={1.9} />
                    </span>
                    <span className="font-mono text-[0.7rem] font-medium tracking-widest text-line transition-colors duration-500 group-hover:text-royal/70">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight text-navy">
                    {service.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.9rem] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="relative mt-5 space-y-2 border-t border-line pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[0.84rem] text-ink/75"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-royal/10 text-royal"
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => selectService(service.title)}
                    className="link-underline relative mt-auto pt-6 self-start text-[0.88rem] text-navy"
                    aria-label={`Learn more about ${service.title} — take it to the contact form`}
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4 text-royal transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Section>
  );
}
