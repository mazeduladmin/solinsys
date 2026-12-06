"use client";

import { motion, useReducedMotion } from "motion/react";
import { Eye, Target, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";

const values = [
  { icon: Sparkles, label: "Innovation" },
  { icon: Target, label: "Quality" },
  { icon: Eye, label: "Reliability" },
];

const layers = [
  { name: "Experience Layer", detail: "Web · Mobile · Portals", tone: "from-cyan-400 to-sky-500" },
  { name: "Application Layer", detail: "Business logic · Workflows", tone: "from-royal-light to-royal" },
  { name: "Data Layer", detail: "Storage · Integration · Reporting", tone: "from-violet to-fuchsia-500" },
];

export function About() {
  const reduced = useReducedMotion();

  return (
    <Section id="about" tone="soft" grid>
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Content */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title={
                <>
                  Technology That Connects{" "}
                  <span className="text-grad-dark">Ideas with Possibilities</span>.
                </>
              }
              description={
                <>
                  Solinsys Technology is a technology-driven company focused on building
                  innovative digital products, modern software applications, and customized
                  technology solutions.
                </>
              }
            />

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                We help businesses and organizations simplify complex processes, improve
                operational efficiency, and accelerate digital transformation through
                reliable and scalable technology.
              </p>
            </Reveal>

            {/* Mission & vision */}
            <RevealStagger className="mt-9 grid gap-4 sm:grid-cols-2" amount={0.3}>
              {[
                {
                  icon: Target,
                  title: "Our Mission",
                  text: "To engineer reliable, scalable technology that removes friction from everyday operations and gives our clients a durable competitive edge.",
                },
                {
                  icon: Eye,
                  title: "Our Vision",
                  text: "To be the technology partner organisations trust to turn complex ideas into intelligent, well-built digital systems.",
                },
              ].map((item) => (
                <RevealItem key={item.title}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all duration-500 hover:border-royal/35 hover:shadow-float">
                    <span
                      aria-hidden="true"
                      className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-royal/6 transition-all duration-500 group-hover:bg-royal/12"
                    />
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-royal/12 to-cyan/18 text-royal">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="relative mt-4 font-display text-base font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="relative mt-2 text-[0.88rem] leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>

            {/* Core values */}
            <Reveal delay={0.2} className="mt-9">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                Core values
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2.5">
                {values.map((v) => (
                  <li key={v.label}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.82rem] font-medium text-navy transition-all duration-300 hover:border-royal/40 hover:text-royal">
                      <v.icon className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                      {v.label}
                    </span>
                  </li>
                ))}
                <li>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.82rem] font-medium text-navy transition-all duration-300 hover:border-royal/40 hover:text-royal">
                    Collaboration
                  </span>
                </li>
                <li>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.82rem] font-medium text-navy transition-all duration-300 hover:border-royal/40 hover:text-royal">
                    Security
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Visual — layered system architecture */}
          <Reveal delay={0.15} className="lg:col-span-6" y={36}>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-royal/12 via-cyan/8 to-violet/12 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/8 bg-navy p-6 shadow-[0_40px_90px_-45px_rgb(7_22_38/0.8)] sm:p-8">
                <span aria-hidden="true" className="absolute inset-0 grid-lines-dark opacity-70" />
                <span
                  aria-hidden="true"
                  className="anim-drift absolute -right-16 -top-16 h-56 w-56 rounded-full bg-royal/40 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="anim-drift absolute -bottom-20 -left-14 h-56 w-56 rounded-full bg-cyan/25 blur-3xl"
                  style={{ animationDelay: "-9s" }}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cyan">
                      Solution architecture
                    </span>
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-cyan/70" />
                      <span className="h-2 w-2 rounded-full bg-royal-light/70" />
                      <span className="h-2 w-2 rounded-full bg-violet/70" />
                    </span>
                  </div>

                  {/* Stacked layers */}
                  <div className="mt-7 space-y-4">
                    {layers.map((layer, i) => (
                      <motion.div
                        key={layer.name}
                        initial={reduced ? false : { opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ delay: 0.15 + i * 0.14, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-colors duration-500 hover:border-cyan/40 hover:bg-white/8"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${layer.tone}`}
                        />
                        <div className="flex items-center justify-between gap-3 pl-3">
                          <div>
                            <p className="font-display text-[0.95rem] font-semibold text-white">
                              {layer.name}
                            </p>
                            <p className="mt-0.5 text-[0.78rem] text-white/50">{layer.detail}</p>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br ${layer.tone} opacity-80 transition-transform duration-500 group-hover:scale-110`}
                          />
                        </div>
                        {i < layers.length - 1 && (
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-4 left-1/2 h-4 w-px -translate-x-1/2 bg-gradient-to-b ${layer.tone}`}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Floating chips */}
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {["API-first", "Role-based access", "Scalable", "Observable", "Automated"].map(
                      (chip, i) => (
                        <motion.span
                          key={chip}
                          initial={reduced ? false : { opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.6 + i * 0.07, duration: 0.5 }}
                          className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 font-mono text-[0.66rem] tracking-wide text-white/65"
                        >
                          {chip}
                        </motion.span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* Overlapping stat card */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-7 -left-3 hidden w-56 rounded-2xl border border-line bg-white p-4 shadow-float sm:block"
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-royal">
                  Delivery approach
                </p>
                <p className="mt-2 font-display text-sm font-semibold leading-snug text-navy">
                  Discover → Strategize → Design → Build → Support
                </p>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-1.5 overflow-hidden rounded-full bg-surface"
                >
                  <motion.span
                    initial={{ width: "8%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    className="block h-full rounded-full bg-gradient-to-r from-royal to-cyan"
                  />
                </span>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
