export type Solution = {
  id: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
  /** Visual treatment for the built-in interface mockup. */
  mockup: "table" | "chart" | "grid" | "flow" | "map" | "cards" | "kanban" | "api";
};

export const solutions: Solution[] = [
  {
    id: "enterprise-management",
    icon: "building",
    title: "Enterprise Management Systems",
    description:
      "Unified platforms that give leadership a live view of operations, finance, inventory and people.",
    points: ["Role-based access", "Live operational reporting", "Modular rollout"],
    mockup: "table",
  },
  {
    id: "government-institutional",
    icon: "landmark",
    title: "Government & Institutional Digital Services",
    description:
      "Accessible, transparent service portals for public bodies, associations and institutions.",
    points: ["Multilingual by design", "Audit trails", "Accessibility focused"],
    mockup: "cards",
  },
  {
    id: "business-automation",
    icon: "zap",
    title: "Business Automation Systems",
    description:
      "Workflow engines that remove repetitive handling and keep approvals moving automatically.",
    points: ["Approval routing", "Event triggers", "Exception alerts"],
    mockup: "flow",
  },
  {
    id: "cloud-applications",
    icon: "cloud",
    title: "Cloud-Based Applications",
    description:
      "Secure multi-tenant applications that scale with demand and stay available wherever your teams work.",
    points: ["Elastic scaling", "Backup & recovery", "Usage-based capacity"],
    mockup: "chart",
  },
  {
    id: "data-management",
    icon: "database",
    title: "Data Management Platforms",
    description:
      "One trusted source of truth — clean, governed data shared across every system you run.",
    points: ["Data validation", "Master records", "Governance rules"],
    mockup: "grid",
  },
  {
    id: "digital-service-platforms",
    icon: "network",
    title: "Integrated Digital Service Platforms",
    description:
      "Customer and citizen facing portals that connect front-office experience to back-office systems.",
    points: ["Single sign-on", "Self-service journeys", "Notification engine"],
    mockup: "map",
  },
  {
    id: "management-dashboards",
    icon: "layout-dashboard",
    title: "Custom Management Dashboards",
    description:
      "Decision-first dashboards that surface the metrics each role actually needs to act on.",
    points: ["Drill-down analytics", "Scheduled exports", "Real-time KPIs"],
    mockup: "kanban",
  },
  {
    id: "api-integration",
    icon: "plug",
    title: "API & System Integration",
    description:
      "Reliable connections between legacy software, third-party services and new products.",
    points: ["REST & webhook APIs", "Error monitoring", "Documented contracts"],
    mockup: "api",
  },
];
