import {
  BadgeCheck,
  Blocks,
  Briefcase,
  Building2,
  CalendarClock,
  Cloud,
  Code2,
  Compass,
  Database,
  Expand,
  GitBranch,
  Handshake,
  Layers,
  LayoutDashboard,
  Landmark,
  Lightbulb,
  LifeBuoy,
  MonitorSmartphone,
  Network,
  Palette,
  PenTool,
  Plug,
  RefreshCw,
  Rocket,
  Route,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  terminal: Terminal,
  devices: MonitorSmartphone,
  refresh: RefreshCw,
  briefcase: Briefcase,
  compass: Compass,
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  "pen-tool": PenTool,
  server: Server,
  workflow: Workflow,
  search: Search,
  route: Route,
  palette: Palette,
  rocket: Rocket,
  handshake: Handshake,
  lightbulb: Lightbulb,
  blocks: Blocks,
  expand: Expand,
  "badge-check": BadgeCheck,
  "life-buoy": LifeBuoy,
  "shield-check": ShieldCheck,
  link: Handshake,
  building: Building2,
  landmark: Landmark,
  zap: Zap,
  cloud: Cloud,
  database: Database,
  network: Network,
  "layout-dashboard": LayoutDashboard,
  plug: Plug,
  "git-branch": GitBranch,
  calendar: CalendarClock,
};

type IconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
} & Omit<React.SVGProps<SVGSVGElement>, "name">;

export function Icon({ name, className, strokeWidth = 1.7, ...rest }: IconProps) {
  const Component = icons[name] ?? Compass;
  return <Component className={className} strokeWidth={strokeWidth} {...rest} />;
}
