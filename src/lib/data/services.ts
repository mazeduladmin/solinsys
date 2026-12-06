export type Service = {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
  gradient: string;
};

export const services: Service[] = [
  {
    id: "web-development",
    number: "01",
    icon: "code",
    title: "Web Development",
    description:
      "Fast, accessible and scalable web products engineered for performance — from marketing sites to complex application platforms.",
    deliverables: [
      "Corporate Websites",
      "Custom Web Applications",
      "E-commerce Platforms",
      "SaaS Applications",
      "Enterprise Portals",
    ],
    gradient: "from-blue-600 to-cyan-400",
  },
  {
    id: "mobile-app-development",
    number: "02",
    icon: "smartphone",
    title: "Mobile App Development",
    description:
      "Native-quality mobile experiences for Android and iOS, built on cross-platform foundations that keep budgets predictable.",
    deliverables: [
      "Android Applications",
      "iOS Applications",
      "Cross-Platform Applications",
      "Business Applications",
      "Custom Mobile Solutions",
    ],
    gradient: "from-violet-600 to-blue-500",
  },
  {
    id: "custom-software",
    number: "03",
    icon: "layers",
    title: "Custom Software Development",
    description:
      "Purpose-built software that mirrors the way your organisation actually works, replacing spreadsheets and disconnected tools.",
    deliverables: [
      "Business Management Systems",
      "ERP Solutions",
      "CRM Systems",
      "Workflow Automation",
      "Custom Enterprise Software",
    ],
    gradient: "from-cyan-500 to-emerald-400",
  },
  {
    id: "ui-ux-design",
    number: "04",
    icon: "pen-tool",
    title: "UI/UX Design",
    description:
      "Research-led interface design that makes complex systems feel simple — validated through prototypes before a line of code is written.",
    deliverables: [
      "User Interface Design",
      "User Experience Design",
      "Interactive Prototypes",
      "Design Systems",
      "Responsive Interfaces",
    ],
    gradient: "from-fuchsia-500 to-violet-500",
  },
  {
    id: "it-services",
    number: "05",
    icon: "server",
    title: "IT Services & Consulting",
    description:
      "Practical technical guidance and hands-on delivery for infrastructure, integrations and long-term platform health.",
    deliverables: [
      "IT Infrastructure Solutions",
      "Technical Consulting",
      "System Integration",
      "Digital Strategy",
      "Technology Support",
    ],
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: "digital-transformation",
    number: "06",
    icon: "workflow",
    title: "Digital Transformation",
    description:
      "End-to-end modernisation — digitising processes, connecting teams and turning operational data into decisions.",
    deliverables: [
      "Process Digitization",
      "Business Automation",
      "Digital Service Platforms",
      "Smart Management Systems",
      "Data-Driven Solutions",
    ],
    gradient: "from-amber-500 to-rose-500",
  },
];
