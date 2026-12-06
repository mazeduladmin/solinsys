"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { HeroNetwork } from "./hero-network";
import { site } from "@/lib/data/site";

const lineEase = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  /* Gentle parallax: the visual drifts slower than the page on scroll. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: lineEase },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden bg-navy pb-16 pt-28 text-white lg:pb-20 lg:pt-32"
    >
      {/* Background layers ------------------------------------------------ */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_70%_55%_at_18%_8%,rgb(37_99_235/0.35),transparent_60%),radial-gradient(ellipse_55%_45%_at_88%_22%,rgb(124_58_237/0.28),transparent_60%),radial-gradient(ellipse_60%_50%_at_60%_95%,rgb(34_211_238/0.16),transparent_65%)]"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-30 grid-lines-dark" />

      {/* Animated gradient orbs */}
      <span
        aria-hidden="true"
        className="anim-drift absolute -left-24 top-1/4 -z-20 h-72 w-72 rounded-full bg-royal/45 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="anim-drift absolute -right-20 bottom-10 -z-20 h-80 w-80 rounded-full bg-violet/35 blur-[120px]"
        style={{ animationDelay: "-7s" }}
      />
      <span
        aria-hidden="true"
        className="anim-glow absolute left-1/2 top-16 -z-20 h-52 w-52 -translate-x-1/2 rounded-full bg-cyan/30 blur-[90px]"
      />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Copy --------------------------------------------------------- */}
          <div className="lg:col-span-7">
            <motion.span
              {...rise(0.1)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-white/6 px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="anim-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/75">
                {site.tagline}
              </span>
            </motion.span>

            <h1 className="display-lg mt-7 text-white">
              <motion.span {...rise(0.22)} className="block">
                Building Intelligent
              </motion.span>
              <motion.span {...rise(0.34)} className="block">
                <span className="text-grad">Digital Solutions</span>
              </motion.span>
              <motion.span {...rise(0.46)} className="block">
                for a Smarter Future.
              </motion.span>
            </h1>

            <motion.p
              {...rise(0.6)}
              className="mt-7 max-w-xl text-base leading-relaxed text-white/62 sm:text-lg"
            >
              {site.support}
            </motion.p>

            <motion.div {...rise(0.72)} className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="#services" className="btn btn-primary group">
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="#contact" className="btn btn-ghost-dark group">
                <MessageSquareText className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Let&apos;s Discuss Your Project
              </Link>
            </motion.div>

            {/* Capability chips */}
            <motion.ul
              {...rise(0.86)}
              className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-7"
            >
              {[
                "Software Engineering",
                "Web & Mobile",
                "Enterprise Systems",
                "Digital Transformation",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[0.82rem] text-white/55"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan to-royal-light"
                  />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual ------------------------------------------------------- */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.35, ease: lineEase }}
            style={reduced ? undefined : { y: visualY }}
            className="relative lg:col-span-5"
          >
            <HeroNetwork className="mx-auto lg:mx-0" />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#capabilities"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label="Scroll to capabilities"
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-white/40 transition-colors group-hover:text-cyan">
          Scroll
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            animate={reduced ? {} : { y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-cyan"
          />
        </span>
      </motion.a>
    </section>
  );
}
