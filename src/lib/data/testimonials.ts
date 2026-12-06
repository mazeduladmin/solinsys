export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  designation: string;
  organisation: string;
  /** Monogram shown in place of a client photograph. */
  monogram: string;
  accent: string;
};

/**
 * Demo content only. Replace with verified client feedback before launch —
 * every entry is flagged in the UI so placeholder quotes are never mistaken
 * for real endorsements.
 */
export const testimonials: Testimonial[] = [
  {
    id: "demo-1",
    quote:
      "The team translated a vague internal idea into a clear scope, then delivered a system our staff adopted without formal training. Communication stayed direct throughout the build.",
    name: "Client Name",
    designation: "Head of Operations",
    organisation: "Organisation Name",
    monogram: "CN",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    id: "demo-2",
    quote:
      "What stood out was the attention to our existing workflows. Instead of forcing new habits, the software fitted around how we already work — and removed hours of manual handling.",
    name: "Client Name",
    designation: "Managing Director",
    organisation: "Organisation Name",
    monogram: "CN",
    accent: "from-violet-600 to-blue-500",
  },
  {
    id: "demo-3",
    quote:
      "Design and engineering clearly talked to each other. Prototypes were validated before development, so the final release matched what we had approved — no surprises.",
    name: "Client Name",
    designation: "Product Lead",
    organisation: "Organisation Name",
    monogram: "CN",
    accent: "from-cyan-500 to-emerald-400",
  },
  {
    id: "demo-4",
    quote:
      "Post-launch support has been as dependable as the build itself. Issues are explained in plain language and resolved with a clear plan rather than a quick patch.",
    name: "Client Name",
    designation: "IT Manager",
    organisation: "Organisation Name",
    monogram: "CN",
    accent: "from-fuchsia-500 to-violet-500",
  },
];
