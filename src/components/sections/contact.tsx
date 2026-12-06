"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/data/services";
import { contact, socials } from "@/lib/data/site";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  website: string; // honeypot
};

const empty: Fields = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

const budgets = [
  "Not decided yet",
  "Under 5,000 USD",
  "5,000 – 15,000 USD",
  "15,000 – 50,000 USD",
  "Above 50,000 USD",
  "Retainer / ongoing support",
];

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-all duration-300 focus:border-royal focus:ring-4 focus:ring-royal/12 disabled:opacity-60";

export function Contact() {
  const reduced = useReducedMotion();
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [banner, setBanner] = useState<string | null>(null);
  const mountedAt = useRef<number>(0);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();

    /* The "Learn More" action on a service card preselects it here. */
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (!detail) return;
      setValues((prev) => ({ ...prev, service: detail }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("solinsys:select-service", onSelect);
    return () => window.removeEventListener("solinsys:select-service", onSelect);
  }, []);

  const update = (key: keyof Fields) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setValues((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status !== "idle") {
      setStatus("idle");
      setBanner(null);
    }
  };

  function validate(local: Fields): Partial<Record<keyof Fields, string>> {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (local.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(local.email.trim()))
      next.email = "Please enter a valid email address.";
    const digits = local.phone.replace(/[^\d]/g, "");
    if (digits.length < 7 || digits.length > 15)
      next.phone = "Please enter a valid phone number.";
    if (!local.service) next.service = "Please choose a service.";
    if (local.message.trim().length < 20)
      next.message = "Tell us a little more — at least 20 characters.";
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setBanner("Please correct the highlighted fields and try again.");
      const firstKey = Object.keys(found)[0] as keyof Fields;
      document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }

    setStatus("submitting");
    setBanner(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, mountedAt: mountedAt.current }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message: string;
        errors?: Partial<Record<keyof Fields, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setBanner(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setBanner(data.message);
      setValues({ ...empty });
      setErrors({});
    } catch {
      setStatus("error");
      setBanner("We could not reach the server. Please check your connection and try again.");
    }
  }

  const channels = [
    { icon: Mail, label: "Email", value: contact.email, href: contact.email.includes("@") ? `mailto:${contact.email}` : undefined },
    { icon: Phone, label: "Phone", value: contact.phone, href: contact.phone.replace(/[^\d+]/g, "").length > 6 ? `tel:${contact.phone}` : undefined },
    { icon: MapPin, label: "Office", value: contact.address, href: contact.mapsLinkUrl || undefined },
    { icon: Clock, label: "Hours", value: contact.hours },
  ];

  return (
    <Section id="contact" tone="soft" labelledBy="contact-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <span id="contact-title">
              Let&apos;s Talk About Your <span className="text-grad-dark">Next Project</span>.
            </span>
          }
          description="Share a few details and our team will come back with thoughtful questions, a realistic scope and clear next steps."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* ---------------------------------------------------------- */}
          {/* Information column                                          */}
          {/* ---------------------------------------------------------- */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-navy p-7 text-white sm:p-8">
              <span aria-hidden="true" className="absolute inset-0 grid-lines-dark opacity-70" />
              <span
                aria-hidden="true"
                className="anim-drift absolute -right-16 -top-16 h-56 w-56 rounded-full bg-royal/40 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="anim-drift absolute -bottom-20 -left-14 h-56 w-56 rounded-full bg-cyan/25 blur-3xl"
                style={{ animationDelay: "-8s" }}
              />

              <div className="relative">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan">
                  Direct channels
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight">
                  Prefer to reach us directly?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  Use whichever channel suits you. Contact details below are placeholders
                  pending confirmation of the company&apos;s official information.
                </p>

                <ul className="mt-7 space-y-4">
                  {channels.map((channel) => {
                    const inner = (
                      <>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/6 text-cyan transition-colors duration-300 group-hover:border-cyan/50 group-hover:bg-cyan/10">
                          <channel.icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-white/40">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block break-words text-[0.94rem] text-white/85">
                            {channel.value}
                          </span>
                        </span>
                      </>
                    );

                    return (
                      <li key={channel.label}>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="group flex items-center gap-4 rounded-xl border border-transparent p-2 transition-all duration-300 hover:border-white/10 hover:bg-white/5"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 rounded-xl p-2">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Social links */}
                <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Social media">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-2 text-[0.78rem] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Map */}
                <div className="mt-7">
                  {contact.mapsEmbedUrl ? (
                    <iframe
                      title="Office location map"
                      src={contact.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-44 w-full rounded-xl border border-white/10 grayscale-[0.3] contrast-[1.05]"
                    />
                  ) : (
                    <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/18 bg-white/4 text-center">
                      <MapPin className="h-5 w-5 text-cyan/80" aria-hidden="true" />
                      <p className="px-6 text-[0.8rem] leading-relaxed text-white/50">
                        Google Maps integration placeholder — set
                        <span className="font-mono text-cyan/90"> NEXT_PUBLIC_MAPS_EMBED_URL</span>{" "}
                        to display the office location.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---------------------------------------------------------- */}
          {/* Form column                                                 */}
          {/* ---------------------------------------------------------- */}
          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-soft sm:p-8">
              <form onSubmit={onSubmit} noValidate className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-royal">
                      Project enquiry
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-navy">
                      Tell us about your project
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-royal/12 to-cyan/18 text-royal sm:flex"
                  >
                    <Send className="h-5 w-5" />
                  </span>
                </div>

                {/* Status banners */}
                <AnimatePresence mode="wait">
                  {banner && (
                    <motion.p
                      key={banner}
                      role={status === "success" ? "status" : "alert"}
                      initial={reduced ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "mt-5 flex items-start gap-2.5 rounded-xl px-4 py-3 text-[0.85rem] leading-snug",
                        status === "success"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700",
                      )}
                    >
                      {status === "success" ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {banner}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field
                    id="contact-name"
                    label="Full Name"
                    required
                    error={errors.name}
                    className="sm:col-span-1"
                  >
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={update("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={cn(inputBase, errors.name ? "border-rose-400" : "border-line")}
                      disabled={status === "submitting"}
                    />
                  </Field>

                  <Field
                    id="contact-email"
                    label="Email Address"
                    required
                    error={errors.email}
                  >
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={update("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={cn(inputBase, errors.email ? "border-rose-400" : "border-line")}
                      disabled={status === "submitting"}
                    />
                  </Field>

                  <Field id="contact-phone" label="Phone Number" required error={errors.phone}>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 234 567 890"
                      value={values.phone}
                      onChange={update("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className={cn(inputBase, errors.phone ? "border-rose-400" : "border-line")}
                      disabled={status === "submitting"}
                    />
                  </Field>

                  <Field id="contact-company" label="Company Name">
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Organisation (optional)"
                      value={values.company}
                      onChange={update("company")}
                      className={cn(inputBase, "border-line")}
                      disabled={status === "submitting"}
                    />
                  </Field>

                  <Field
                    id="contact-service"
                    label="Service Interested In"
                    required
                    error={errors.service}
                  >
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={update("service")}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? "contact-service-error" : undefined}
                      className={cn(
                        inputBase,
                        "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23667085%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px_18px] bg-[right_1rem_center] bg-no-repeat pr-10",
                        errors.service ? "border-rose-400" : "border-line",
                      )}
                      disabled={status === "submitting"}
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other / Not sure yet">Other / Not sure yet</option>
                    </select>
                  </Field>

                  <Field id="contact-budget" label="Project Budget (optional)">
                    <select
                      id="contact-budget"
                      name="budget"
                      value={values.budget}
                      onChange={update("budget")}
                      className={cn(
                        inputBase,
                        "border-line appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23667085%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px_18px] bg-[right_1rem_center] bg-no-repeat pr-10",
                      )}
                      disabled={status === "submitting"}
                    >
                      <option value="">Select a range (optional)</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    id="contact-message"
                    label="Project Description"
                    required
                    error={errors.message}
                    className="sm:col-span-2"
                    hint="A few sentences about the problem you are trying to solve."
                  >
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="What would you like to build, and what should it achieve?"
                      value={values.message}
                      onChange={update("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={cn(
                        inputBase,
                        "resize-y",
                        errors.message ? "border-rose-400" : "border-line",
                      )}
                      disabled={status === "submitting"}
                    />
                  </Field>
                </div>

                {/* Honeypot — hidden from real users, tempting for bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={update("website")}
                  />
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[0.74rem] leading-relaxed text-muted">
                    Submissions are validated server-side and protected by honeypot and
                    timing checks.
                  </p>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn btn-primary group w-full sm:w-auto"
                  >
                    {status === "submitting" ? "Sending…" : "Send Message"}
                    {status === "submitting" ? (
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      />
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Field wrapper                                                       */
/* ------------------------------------------------------------------ */

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 flex items-center gap-1.5 text-[0.82rem] font-semibold text-navy"
      >
        {label}
        {required && (
          <span className="text-royal" aria-hidden="true">
            *
          </span>
        )}
        {required && <span className="sr-only">(required)</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1.5 text-[0.74rem] text-muted">{hint}</p>
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 overflow-hidden text-[0.76rem] text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
