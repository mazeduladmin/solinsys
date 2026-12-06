export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  /** Top-level dropdown (mega menu) children. */
  children?: NavChild[];
  /** Optional featured card inside a mega menu. */
  feature?: { eyebrow: string; title: string; description: string; href: string };
};

export const navigation: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Web Development", href: "#services", description: "Corporate sites, web apps, e-commerce & SaaS" },
      { label: "Mobile App Development", href: "#services", description: "Android, iOS and cross-platform apps" },
      { label: "Custom Software", href: "#services", description: "ERP, CRM and business management systems" },
      { label: "UI/UX Design", href: "#services", description: "Interfaces, prototypes and design systems" },
      { label: "IT Services & Consulting", href: "#services", description: "Infrastructure, integration and strategy" },
      { label: "Digital Transformation", href: "#services", description: "Automation, digitisation and data" },
    ],
    feature: {
      eyebrow: "Not sure where to start?",
      title: "Tell us the problem, we will map the solution.",
      description: "A short discovery conversation is enough to outline scope, architecture and a realistic roadmap.",
      href: "#contact",
    },
  },
  {
    label: "Solutions",
    href: "#solutions",
    children: [
      { label: "Enterprise Management Systems", href: "#solutions", description: "Connect departments, data and decisions" },
      { label: "Government & Institutional Solutions", href: "#solutions", description: "Citizen and member service platforms" },
      { label: "Business Automation Systems", href: "#solutions", description: "Remove repetitive manual work" },
      { label: "Cloud-Based Applications", href: "#solutions", description: "Secure, scalable, always available" },
      { label: "Data Management Platforms", href: "#solutions", description: "One trusted source of information" },
      { label: "API & System Integration", href: "#solutions", description: "Make existing tools work together" },
    ],
    feature: {
      eyebrow: "Delivery model",
      title: "Built around your operations, not a template.",
      description: "Every solution is scoped to your processes, users and compliance requirements.",
      href: "#solutions",
    },
  },
  { label: "Our Work", href: "#work" },
  { label: "Technology", href: "#technology" },
  { label: "Contact", href: "#contact" },
];
