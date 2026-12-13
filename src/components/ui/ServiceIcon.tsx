import {
  BriefcaseBusiness,
  Camera,
  ChartLine,
  Cloud,
  Code,
  Cpu,
  Globe,
  Headset,
  Layers,
  Megaphone,
  Palette,
  Play,
  Presentation,
  Search,
  Share2,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/content-schema";

const icons = {
  cloud: Cloud,
  code: Code,
  presentation: Presentation,
  shield: ShieldCheck,
  cpu: Cpu,
  headset: Headset,
  layers: Layers,
  chart: ChartLine,
  globe: Globe,
  megaphone: Megaphone,
  palette: Palette,
  search: Search,
  share: Share2,
  camera: Camera,
  briefcase: BriefcaseBusiness,
  target: Target,
  play: Play,
} satisfies Record<ServiceIconName, unknown>;

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} />;
}
