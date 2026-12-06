"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={reduced ? false : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
          aria-label="Back to top"
          className="group fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-[0_16px_40px_-16px_rgb(7_22_38/0.8)] transition-colors duration-300 hover:bg-royal sm:right-6"
        >
          <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-cyan/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
