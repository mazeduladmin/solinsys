import Link from "next/link";
import { ArrowUpRight, LifeBuoy, Mail, MapPin, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/logo";
import { site, contact, socials, legal, buildYear } from "@/lib/data/site";
import { services } from "@/lib/data/services";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Portfolio", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  const year = buildYear;

  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      {/* Ambient decoration */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-royal/20 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet/15 blur-[110px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-40"
      />

      <div className="container-x relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              {site.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/4 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan"
                  >
                    <SocialIcon label={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-cyan">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services" className="lg:col-span-3">
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-cyan">
              Our Services
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-cyan">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" aria-hidden="true" />
                <span>{contact.email}</span>
              </li>
              {contact.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" aria-hidden="true" />
                <span>{contact.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <LifeBuoy className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" aria-hidden="true" />
                <span>Support: {contact.support}</span>
              </li>
            </ul>

            <a
              href="#contact"
              className="btn btn-ghost-dark mt-6 w-full justify-center text-sm"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="text-[0.82rem] text-white/45">
              © {year} {site.name}. All rights reserved.
            </p>

            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {legal.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.82rem] text-white/45 transition-colors hover:text-cyan"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <span className="text-[0.82rem] text-white/45">{site.tagline}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ label }: { label: string }) {
  const paths: Record<string, string> = {
    "LinkedIn":
      "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9V21h-4V9Z",
    "X (Twitter)":
      "M17.53 3H20.5l-6.49 7.41L21.75 21h-5.97l-4.68-6.12L5.7 21H2.73l6.94-7.93L2.25 3h6.12l4.23 5.6L17.53 3Zm-1.05 16.2h1.65L7.6 4.72H5.83L16.48 19.2Z",
    Facebook:
      "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.54-1.5h1.66V3.6c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.04 1.46-4.04 4.15v2.28H7.5V13h2.74v8h3.26Z",
    Instagram:
      "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.07 1.07 0 1 1-2.15 0 1.07 1.07 0 0 1 2.15 0ZM16.3 3.5H7.7A4.2 4.2 0 0 0 3.5 7.7v8.6a4.2 4.2 0 0 0 4.2 4.2h8.6a4.2 4.2 0 0 0 4.2-4.2V7.7a4.2 4.2 0 0 0-4.2-4.2Zm2.6 12.8a2.6 2.6 0 0 1-2.6 2.6H7.7a2.6 2.6 0 0 1-2.6-2.6V7.7a2.6 2.6 0 0 1 2.6-2.6h8.6a2.6 2.6 0 0 1 2.6 2.6v8.6Z",
    GitHub:
      "M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.05-1.4-1.05-1.4-.86-.58.07-.57.07-.57.95.07 1.45.98 1.45.98.84 1.45 2.21 1.03 2.75.79.09-.62.33-1.04.6-1.28-2.11-.24-4.33-1.06-4.33-4.7 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.2.09-2.5 0 0 .8-.26 2.6.97a9.05 9.05 0 0 1 4.76 0c1.8-1.23 2.6-.97 2.6-.97.51 1.3.19 2.26.09 2.5.61.66.98 1.51.98 2.55 0 3.65-2.22 4.46-4.34 4.7.34.29.65.87.65 1.76v2.6c0 .25.17.55.66.45A9.5 9.5 0 0 0 12 2.5Z",
  };

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={paths[label] ?? paths.GitHub} />
    </svg>
  );
}
