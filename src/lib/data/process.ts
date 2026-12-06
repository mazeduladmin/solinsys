export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    icon: "search",
    description: "Understanding business needs and project requirements.",
    details: ["Stakeholder interviews", "Process mapping", "Requirements backlog"],
  },
  {
    number: "02",
    title: "Strategize",
    icon: "route",
    description: "Planning the architecture, technology, and development roadmap.",
    details: ["Solution architecture", "Technology selection", "Delivery roadmap"],
  },
  {
    number: "03",
    title: "Design",
    icon: "palette",
    description: "Creating intuitive user experiences and modern interfaces.",
    details: ["Wireframes & flows", "Interface design", "Clickable prototypes"],
  },
  {
    number: "04",
    title: "Develop",
    icon: "code",
    description: "Engineering secure, scalable, and high-performance solutions.",
    details: ["Iterative sprints", "Automated testing", "Code review discipline"],
  },
  {
    number: "05",
    title: "Deploy & Support",
    icon: "rocket",
    description: "Launching, maintaining, and continuously improving the solution.",
    details: ["Controlled release", "Monitoring & alerts", "Continuous improvement"],
  },
];
