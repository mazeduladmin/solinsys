"use client";

import { Section, SectionHeading } from "@/components/ui/section";
import { RevealStagger, RevealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { TechLogo } from "@/components/ui/tech-logo";
import { techCategories } from "@/lib/data/tech-stack";

const categoryMeta: Record<string, { icon: string; gradient: string }> = {
  frontend: { icon: "code", gradient: "from-royal to-cyan" },
  backend: { icon: "server", gradient: "from-violet to-royal" },
  mobile: { icon: "smartphone", gradient: "from-cyan to-emerald-400" },
  database: { icon: "database", gradient: "from-sky-500 to-indigo-500" },
  cloud: { icon: "cloud", gradient: "from-royal-light to-cyan" },
  design: { icon: "palette", gradient: "from-fuchsia-500 to-violet" },
};

export function TechStack() {
  return (
    <Section id="technology" tone="white" labelledBy="tech-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Technology"
          title={
            <span id="tech-title">
              Powered by <span className="text-grad-dark">Modern Technologies</span>.
            </span>
          }
          description="We choose proven, well-supported tools for each layer of the stack — matched to the problem rather than the trend."
        />

        <RevealStagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          amount={0.15}
          stagger={0.08}
        >
          {techCategories.map((category) => {
            const meta = categoryMeta[category.id] ?? { icon: "layers", gradient: "from-royal to-cyan" };

            return (
              <RevealItem key={category.id} className="h-full">
                <article className="group h-full rounded-[1.35rem] border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-float">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-[0_16px_32px_-18px_rgb(7_22_38/0.7)] transition-transform duration-500 group-hover:-translate-y-1`}
                    >
                      <Icon name={meta.icon} className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-tight text-navy">
                        {category.label}
                      </h3>
                      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <span className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-[0.82rem] font-medium text-navy transition-all duration-300 hover:border-royal/40 hover:shadow-soft">
                          <TechLogo
                            slug={item.slug}
                            name={item.name}
                            fallbackIcon={item.fallbackIcon}
                            className="h-4.5 w-4.5"
                          />
                          {item.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>

        <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-[0.7rem] leading-relaxed text-muted">
          Technology logos are shown to describe the tools we work with. All marks belong to their
          respective owners and do not imply partnership, endorsement or certification.
        </p>
      </div>
    </Section>
  );
}
