"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { navigation, type NavItem } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

const sectionIds = ["home", "about", "services", "solutions", "work", "technology", "contact"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Solid background once the hero is behind us. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy for the active nav item. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll while the mobile drawer is open. */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Escape closes any open menu. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const solid = scrolled || mobileOpen;
  const textDark = solid;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500",
          solid
            ? "border-b border-line/80 bg-white/88 shadow-[0_8px_30px_-20px_rgb(7_22_38/0.4)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-x">
          <div className="flex h-16 items-center justify-between gap-5 md:h-[4.75rem] xl:gap-6">
            <Link
              href="#home"
              aria-label="Solinsys Technology — home"
              className="shrink-0"
              onClick={() => setMobileOpen(false)}
            >
              <Logo variant={textDark ? "dark" : "light"} />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-1">
                {navigation.map((item) => (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => (item.children ? (cancelClose(), setOpenMenu(item.label)) : scheduleClose())}
                    onMouseLeave={() => item.children && scheduleClose()}
                  >
                    <NavButton
                      item={item}
                      active={active}
                      solid={textDark}
                      open={openMenu === item.label}
                      onToggle={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    />
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:block">
              <Link
                href="#contact"
                className={cn(
                  "btn",
                  textDark ? "btn-primary" : "btn-ghost-dark",
                )}
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile trigger */}
            <button
              type="button"
              className="lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
                  textDark ? "border-line bg-white text-navy" : "border-white/25 bg-white/5 text-white",
                )}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </span>
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {openMenu && (
            <MegaMenu
              key={openMenu}
              item={navigation.find((n) => n.label === openMenu)!}
              onClose={() => setOpenMenu(null)}
              onHoverEnter={cancelClose}
              onHoverLeave={scheduleClose}
            />
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} active={active} onClose={() => setMobileOpen(false)} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop nav trigger                                                 */
/* ------------------------------------------------------------------ */

function NavButton({
  item,
  active,
  solid,
  open,
  onToggle,
}: {
  item: NavItem;
  active: string;
  solid: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const isActive = active === item.href.replace("#", "");
  const base =
    "flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.85rem] font-medium transition-all duration-300 xl:px-3.5 xl:text-[0.9rem]";
  const tones = solid
    ? cn(
        "text-ink/75 hover:text-navy hover:bg-surface",
        isActive && "bg-surface text-navy",
      )
    : cn(
        "text-white/78 hover:text-white hover:bg-white/8",
        isActive && "bg-white/10 text-white",
      );

  if (!item.children) {
    return (
      <a href={item.href} className={cn(base, tones)}>
        {item.label}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-haspopup="true"
      onClick={onToggle}
      className={cn(base, tones, open && (solid ? "bg-surface text-navy" : "bg-white/10 text-white"))}
    >
      {item.label}
      <ChevronDown
        className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")}
        aria-hidden="true"
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Mega menu panel                                                     */
/* ------------------------------------------------------------------ */

function MegaMenu({
  item,
  onClose,
  onHoverEnter,
  onHoverLeave,
}: {
  item: NavItem;
  onClose: () => void;
  onHoverEnter: () => void;
  onHoverLeave: () => void;
}) {
  const reduced = useReducedMotion();
  const children = item.children ?? [];
  const half = Math.ceil(children.length / 2);
  const columns = [children.slice(0, half), children.slice(half)];

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-x-0 top-full hidden border-t border-line/60 bg-white/95 shadow-[0_40px_80px_-40px_rgb(7_22_38/0.45)] backdrop-blur-xl lg:block"
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
    >
      <div className="container-x py-7">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-1">
            {columns.map((col, i) => (
              <ul key={i} className="space-y-1">
                {col.map((child) => (
                  <li key={child.label}>
                    <a
                      href={child.href}
                      onClick={onClose}
                      className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-surface"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-royal to-cyan transition-transform duration-300 group-hover:scale-150" />
                      <span>
                        <span className="block text-sm font-semibold text-navy">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">
                            {child.description}
                          </span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {item.feature && (
            <div className="col-span-4">
              <a
                href={item.feature.href}
                onClick={onClose}
                className="group relative block h-full overflow-hidden rounded-2xl bg-navy p-6 text-white transition-transform duration-500 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-royal/45 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-cyan/30 blur-2xl"
                />
                <span className="relative block">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cyan">
                    {item.feature.eyebrow}
                  </span>
                  <span className="mt-3 block font-display text-lg font-semibold leading-snug">
                    {item.feature.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-white/60">
                    {item.feature.description}
                  </span>
                  <span className="link-underline mt-5 inline-flex text-sm text-cyan">
                    Get in touch
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                       */
/* ------------------------------------------------------------------ */

function MobileMenu({
  open,
  active,
  onClose,
}: {
  open: boolean;
  active: string;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 overflow-y-auto bg-navy lg:hidden"
        >
          {/* Decorative backdrop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid-lines-dark opacity-60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-royal/35 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-24 h-72 w-72 rounded-full bg-violet/25 blur-3xl"
          />

          <div className="relative flex min-h-full flex-col px-5 pb-10 pt-24 sm:px-8">
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navigation.map((item, i) => {
                  const isActive = active === item.href.replace("#", "");
                  const hasChildren = Boolean(item.children?.length);

                  return (
                    <motion.li
                      key={item.label}
                      initial={reduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-white/8"
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            aria-expanded={expanded === item.label}
                            onClick={() =>
                              setExpanded(expanded === item.label ? null : item.label)
                            }
                            className="flex w-full items-center justify-between py-4 text-left"
                          >
                            <span
                              className={cn(
                                "font-display text-2xl font-semibold tracking-tight transition-colors",
                                isActive ? "text-cyan" : "text-white",
                              )}
                            >
                              {item.label}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-5 w-5 text-white/50 transition-transform duration-300",
                                expanded === item.label && "rotate-180 text-cyan",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {expanded === item.label && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden pb-3"
                              >
                                {item.children!.map((child) => (
                                  <li key={child.label}>
                                    <a
                                      href={child.href}
                                      onClick={onClose}
                                      className="block rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/6 hover:text-white"
                                    >
                                      {child.label}
                                      {child.description && (
                                        <span className="mt-0.5 block text-[0.78rem] text-white/40">
                                          {child.description}
                                        </span>
                                      )}
                                    </a>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <a
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "block py-4 font-display text-2xl font-semibold tracking-tight transition-colors",
                            isActive ? "text-cyan" : "text-white hover:text-white/80",
                          )}
                        >
                          {item.label}
                        </a>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5 }}
              className="mt-8 space-y-4"
            >
              <a href="#contact" onClick={onClose} className="btn btn-primary w-full">
                Let&apos;s Discuss Your Project
              </a>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/40">
                Solution &amp; Innovation for Systems
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
