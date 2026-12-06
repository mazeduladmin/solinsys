export type ProjectCategory =
  | "Websites"
  | "Web Applications"
  | "Mobile Apps"
  | "Software Solutions";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  /** Visual treatment used by the generated preview (no stock imagery). */
  visual: "dashboard" | "commerce" | "mobile" | "portal" | "automation" | "data";
  accent: string;
  /** Demo concept — never presented as delivered client work. */
  demo: boolean;
};

export const projectFilters: Array<"All" | ProjectCategory> = [
  "All",
  "Websites",
  "Web Applications",
  "Mobile Apps",
  "Software Solutions",
];

export const projects: Project[] = [
  {
    id: "operations-command-dashboard",
    title: "Operations Command Dashboard",
    category: "Web Applications",
    description:
      "Demo concept: a real-time operations console that unifies live metrics, alerts and drill-down reporting for distributed teams.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    visual: "dashboard",
    accent: "from-blue-600 via-cyan-500 to-teal-400",
    demo: true,
  },
  {
    id: "retail-commerce-platform",
    title: "Retail Commerce Platform",
    category: "Websites",
    description:
      "Demo concept: a multi-store commerce experience with merchandising tools, inventory sync and a streamlined checkout flow.",
    technologies: ["React", "Node.js", "Stripe", "Redis"],
    visual: "commerce",
    accent: "from-violet-600 via-fuchsia-500 to-pink-400",
    demo: true,
  },
  {
    id: "field-service-mobile-app",
    title: "Field Service Mobile App",
    category: "Mobile Apps",
    description:
      "Demo concept: an offline-first mobile app that keeps technicians assigned, scheduled and reporting from the field.",
    technologies: ["Flutter", "Firebase", "Google Maps"],
    visual: "mobile",
    accent: "from-emerald-500 via-cyan-500 to-blue-500",
    demo: true,
  },
  {
    id: "institutional-services-portal",
    title: "Institutional Services Portal",
    category: "Web Applications",
    description:
      "Demo concept: a self-service portal where members submit requests, track status and manage documents in one place.",
    technologies: ["Next.js", "Laravel", "MySQL"],
    visual: "portal",
    accent: "from-indigo-600 via-blue-500 to-cyan-400",
    demo: true,
  },
  {
    id: "workflow-automation-suite",
    title: "Workflow Automation Suite",
    category: "Software Solutions",
    description:
      "Demo concept: a configurable automation engine that routes approvals, escalates exceptions and logs every action.",
    technologies: ["Python", "Django", "Docker", "RabbitMQ"],
    visual: "automation",
    accent: "from-amber-500 via-orange-500 to-rose-500",
    demo: true,
  },
  {
    id: "unified-data-console",
    title: "Unified Data Management Console",
    category: "Software Solutions",
    description:
      "Demo concept: a governed data workspace that cleanses master records and shares them across connected systems.",
    technologies: ["TypeScript", "PostgreSQL", "GraphQL", "AWS"],
    visual: "data",
    accent: "from-sky-500 via-indigo-500 to-violet-500",
    demo: true,
  },
];
