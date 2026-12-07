export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  designation: string;
  /** Monogram shown in place of a client photograph. */
  monogram: string;
  accent: string;
};

/**
 * Placeholder testimonials. Names are realistic stand-ins and the quotes are
 * representative — replace with verified client feedback before launch.
 * Deliberately shows name + designation only; no organisation is recorded.
 */
export const testimonials: Testimonial[] = [
  {
    id: "demo-1",
    quote:
      "The team translated a vague internal idea into a clear scope, then delivered a system our staff adopted without formal training. Communication stayed direct throughout the build.",
    name: "Farhana Rahman",
    designation: "Head of Operations",
    monogram: "FR",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    id: "demo-2",
    quote:
      "What stood out was the attention to our existing workflows. Instead of forcing new habits, the software fitted around how we already work — and removed hours of manual handling.",
    name: "Tanvir Ahmed",
    designation: "Managing Director",
    monogram: "TA",
    accent: "from-violet-600 to-blue-500",
  },
  {
    id: "demo-3",
    quote:
      "Design and engineering clearly talked to each other. Prototypes were validated before development, so the final release matched what we had approved — no surprises.",
    name: "Nabila Hasan",
    designation: "Product Lead",
    monogram: "NH",
    accent: "from-cyan-500 to-emerald-400",
  },
  {
    id: "demo-4",
    quote:
      "Post-launch support has been as dependable as the build itself. Issues are explained in plain language and resolved with a clear plan rather than a quick patch.",
    name: "Mahmudul Islam",
    designation: "IT Manager",
    monogram: "MI",
    accent: "from-fuchsia-500 to-violet-500",
  },
];
