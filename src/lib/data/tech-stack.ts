export type TechItem = {
  name: string;
  /** simple-icons slug, or null when no official mark is available. */
  slug: string | null;
  /** Fallback lucide icon name for items without a brand mark. */
  fallbackIcon?: string;
};

export type TechCategory = {
  id: string;
  label: string;
  description: string;
  items: TechItem[];
};

/**
 * Technology we build with. Displayed for reference only —
 * this list does not imply partnerships, certifications or endorsements.
 */
export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces that stay fast and accessible at every breakpoint.",
    items: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Vue.js", slug: "vuedotjs" },
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css" },
      { name: "JavaScript", slug: "javascript" },
      { name: "TypeScript", slug: "typescript" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Services and APIs built for reliability and clean data flow.",
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Python", slug: "python" },
      { name: "PHP", slug: "php" },
      { name: "Laravel", slug: "laravel" },
      { name: "Django", slug: "django" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "One codebase where it helps, native where it matters.",
    items: [
      { name: "Flutter", slug: "flutter" },
      { name: "React Native", slug: "react" },
      { name: "Kotlin", slug: "kotlin" },
      { name: "Swift", slug: "swift" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Structured storage, search and real-time data layers.",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MySQL", slug: "mysql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Firebase", slug: "firebase" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    description: "Automated delivery pipelines and observable infrastructure.",
    items: [
      { name: "AWS", slug: "amazonaws" },
      { name: "Microsoft Azure", slug: "microsoftazure" },
      { name: "Docker", slug: "docker" },
      { name: "Git", slug: "git" },
      { name: "CI/CD", slug: null, fallbackIcon: "git-branch" },
    ],
  },
  {
    id: "design",
    label: "Design",
    description: "Design systems that keep product teams aligned.",
    items: [
      { name: "Figma", slug: "figma" },
      { name: "Adobe Creative Cloud", slug: "adobecreativecloud" },
    ],
  },
];
