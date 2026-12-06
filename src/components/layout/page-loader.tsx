"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LogoMark } from "@/components/logo";
import { site } from "@/lib/data/site";

/**
 * Intro veil rendered with the document (so there is no content-then-veil
 * flash) and dismissed shortly after hydration. The page underneath paints
 * normally the whole time, and users who prefer reduced motion never see it.
 */
export function PageLoader() {
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Flag hydration-complete inside a frame callback (not synchronously in
    // the effect body) so the first paint still matches the server markup.
    const frame = requestAnimationFrame(() => setMounted(true));
    const timer = setTimeout(() => setDone(true), 780);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  /* Render the veil during hydration so the client tree matches the server
     markup (avoids a hydration mismatch), then drop it for visitors who
     prefer reduced motion — CSS in globals.css hides it at first paint. */
  if (mounted && reduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          id="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy"
          aria-hidden="true"
        >
          <span aria-hidden="true" className="absolute inset-0 grid-lines-dark opacity-70" />
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <LogoMark id="loader-mark" className="h-14 w-14" />
            <span className="font-display text-lg font-bold tracking-[-0.02em] text-white">
              Solinsys
            </span>
            <span className="relative block h-px w-40 overflow-hidden bg-white/12">
              <motion.span
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-gradient-to-r from-cyan via-royal-light to-violet"
              />
            </span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-white/40">
              {site.tagline}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
