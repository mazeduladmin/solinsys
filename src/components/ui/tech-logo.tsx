import {
  siReact,
  siNextdotjs,
  siVuedotjs,
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siNodedotjs,
  siPython,
  siPhp,
  siLaravel,
  siDjango,
  siFlutter,
  siKotlin,
  siSwift,
  siPostgresql,
  siMysql,
  siMongodb,
  siFirebase,
  siDocker,
  siGit,
  siFigma,
} from "simple-icons";
import { FaAws, FaMicrosoft } from "react-icons/fa";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type TechLogoProps = {
  slug: string | null;
  name: string;
  fallbackIcon?: string;
  className?: string;
};

/** simple-icons marks keyed by the slug used in our data files. */
const logos: Record<string, { svg: string }> = {
  react: siReact,
  nextdotjs: siNextdotjs,
  vuedotjs: siVuedotjs,
  html5: siHtml5,
  css: siCss,
  css3: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  nodedotjs: siNodedotjs,
  python: siPython,
  php: siPhp,
  laravel: siLaravel,
  django: siDjango,
  flutter: siFlutter,
  kotlin: siKotlin,
  swift: siSwift,
  postgresql: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  firebase: siFirebase,
  docker: siDocker,
  git: siGit,
  figma: siFigma,
};

/** "Adobe Creative Cloud" → "CC" (last two words for long names). */
function monogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const source = words.length > 2 ? words.slice(-2) : words;
  return source.map((w) => w[0]!.toUpperCase()).join("").slice(0, 2);
}

/**
 * Visual mark for a technology. The name is rendered by the caller, so the
 * mark itself is always hidden from assistive technology.
 */
export function TechLogo({ slug, name, fallbackIcon, className }: TechLogoProps) {
  const svg = slug ? logos[slug]?.svg : undefined;

  if (svg) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center text-navy [&_svg]:h-full [&_svg]:w-full",
          className,
        )}
        dangerouslySetInnerHTML={{ __html: svg.replace("<svg ", '<svg fill="currentColor" ') }}
      />
    );
  }

  if (slug === "amazonaws") {
    return (
      <span aria-hidden="true" className={cn("inline-flex items-center justify-center", className)}>
        <FaAws className="h-full w-full text-[#ff9900]" />
      </span>
    );
  }

  if (slug === "microsoftazure") {
    return (
      <span aria-hidden="true" className={cn("inline-flex items-center justify-center", className)}>
        <FaMicrosoft className="h-full w-full text-[#0078d4]" />
      </span>
    );
  }

  if (fallbackIcon) {
    return (
      <span
        aria-hidden="true"
        className={cn("inline-flex items-center justify-center text-royal", className)}
      >
        <Icon name={fallbackIcon} className="h-full w-full" strokeWidth={2} />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-gradient-to-br from-royal to-cyan font-mono font-semibold text-white",
        className,
      )}
    >
      <span className="text-[0.55rem] leading-none">{monogram(name)}</span>
    </span>
  );
}
