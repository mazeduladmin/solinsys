export type ProjectCategory =
  | "Websites"
  | "Web Applications"
  | "Mobile Apps"
  | "Software Solutions";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  /** Internal marker — concept work is never labelled in the UI. */
  demo: boolean;
  /** Card screenshot(s); PUMS carries a gallery of real captures. */
  images: ProjectImage[];
  /** Notes revealed by "View Project". */
  highlights: string[];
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
    id: "pums-uddokta-management",
    title: "PUMS — Post Office Uddokta Management System",
    category: "Web Applications",
    description:
      "A unified platform for managing post office Uddoktas and the six services they deliver — Computer Training, Postal Life Insurance, Franchise Post Office, Agent Banking, Customer Care and Digital Services — with role-based access, live monitoring, complaint handling and operational reporting in one system.",
    technologies: ["Laravel", "MySQL", "Blade", "Tailwind CSS", "Vite", "QR Codes"],
    demo: false,
    highlights: [
      "Twelve distinct user roles gate every route through role middleware, from system maintainers to regional managers, examiners and Uddoktas in the field.",
      "Every record change is written to an audit log through a shared Auditable trait, and operational reports export to CSV/Excel.",
      "Public portal with a digital service catalogue, requirements per service, admit-card and result-sheet lookup with QR verification codes.",
      "A scheduled artisan command emails daily exam-schedule reminders to offices that have not yet confirmed.",
    ],
    images: [
      {
        src: "/images/work/pums-portal.webp",
        alt: "PUMS public portal homepage with platform services and quick public access links",
        caption: "Public portal",
      },
      {
        src: "/images/work/pums-dashboard.webp",
        alt: "PUMS administrator dashboard showing live KPIs, revenue and activity tiles",
        caption: "Operations dashboard",
      },
      {
        src: "/images/work/pums-services.webp",
        alt: "PUMS digital services catalogue listing services with their requirements",
        caption: "Services catalogue",
      },
      {
        src: "/images/work/pums-monitoring.webp",
        alt: "PUMS monitoring and tracking screen covering franchise, agent banking and customer care activity",
        caption: "Monitoring & tracking",
      },
      {
        src: "/images/work/pums-revenue.webp",
        alt: "PUMS revenue information report with filter controls and export options",
        caption: "Revenue reporting",
      },
    ],
  },
  {
    id: "operations-command-dashboard",
    title: "Operations Command Dashboard",
    category: "Web Applications",
    description:
      "A real-time operations console that unifies live metrics, alerts and drill-down reporting for distributed teams.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    demo: true,
    images: [
      {
        src: "/images/work/operations-command-dashboard.webp",
        alt: "Operations command dashboard with KPI tiles, throughput chart and a live alerts feed",
      },
    ],
    highlights: [
      "Live tiles share one data contract so every panel stays consistent as numbers update.",
      "Alerts are grouped and de-duplicated before they reach the operator's queue.",
      "Drill-downs are deep-linkable, so a view can be shared as a URL rather than a screenshot.",
    ],
  },
  {
    id: "retail-commerce-platform",
    title: "Retail Commerce Platform",
    category: "Websites",
    description:
      "A multi-store commerce experience with merchandising tools, inventory sync and a streamlined checkout flow.",
    technologies: ["React", "Node.js", "Stripe", "Redis"],
    demo: true,
    images: [
      {
        src: "/images/work/retail-commerce-platform.webp",
        alt: "Commerce admin showing product catalogue, stock status and a checkout funnel",
      },
    ],
    highlights: [
      "Catalogue, cart and checkout are separated so a promotion engine can change without touching payments.",
      "Inventory is reserved at checkout start and reconciled on failure, avoiding oversells.",
      "Admin merchandising tools reuse the same component library as the storefront.",
    ],
  },
  {
    id: "field-service-mobile-app",
    title: "Field Service Mobile App",
    category: "Mobile Apps",
    description:
      "An offline-first mobile app that keeps technicians assigned, scheduled and reporting from the field.",
    technologies: ["Flutter", "Firebase", "Google Maps"],
    demo: true,
    images: [
      {
        src: "/images/work/field-service-mobile-app.webp",
        alt: "Field service mobile app showing a daily job list and a route map screen on two phones",
      },
    ],
    highlights: [
      "Writes queue locally first, then sync when connectivity returns — jobs keep working offline.",
      "Maps and schedules load from a pre-cached subset of data to stay responsive in the field.",
      "Photo attachments are compressed on-device before upload to protect data usage.",
    ],
  },
  {
    id: "institutional-services-portal",
    title: "Institutional Services Portal",
    category: "Web Applications",
    description:
      "A self-service portal where members submit requests, track status and manage documents in one place.",
    technologies: ["Next.js", "Laravel", "MySQL"],
    demo: true,
    images: [
      {
        src: "/images/work/institutional-services-portal.webp",
        alt: "Self-service portal showing a request progress stepper, request details and a document list",
      },
    ],
    highlights: [
      "Requests move through explicit status states, so members always see where a submission stands.",
      "Document uploads are validated and virus-checked before they attach to a record.",
      "Role-based access keeps staff, members and administrators on separate permission paths.",
    ],
  },
  {
    id: "workflow-automation-suite",
    title: "Workflow Automation Suite",
    category: "Software Solutions",
    description:
      "A configurable automation engine that routes approvals, escalates exceptions and logs every action.",
    technologies: ["Python", "Django", "Docker", "RabbitMQ"],
    demo: true,
    images: [
      {
        src: "/images/work/workflow-automation-suite.webp",
        alt: "Workflow builder canvas with trigger, condition and approval nodes plus run history and audit trail",
      },
    ],
    highlights: [
      "Each step is a logged, idempotent action — retries never duplicate an outcome.",
      "Escalation timers are configurable per branch rather than hard-coded into the flow.",
      "Every run keeps an audit trail of who approved what, and when.",
    ],
  },
  {
    id: "unified-data-console",
    title: "Unified Data Management Console",
    category: "Software Solutions",
    description:
      "A governed data workspace that cleanses master records and shares them across connected systems.",
    technologies: ["TypeScript", "PostgreSQL", "GraphQL", "AWS"],
    demo: true,
    images: [
      {
        src: "/images/work/unified-data-console.webp",
        alt: "Data governance console with a validation queue, data health ring and connected systems list",
      },
    ],
    highlights: [
      "Import, validation and publishing are staged so bad records never reach downstream systems.",
      "Schema changes are versioned to keep connected systems compatible during rollout.",
      "Conflicts surface for manual review instead of silently overwriting the newer record.",
    ],
  },
];
