import {
  Camera,
  ChartColumn,
  Code,
  Globe,
  Play,
  Search,
  Target,
  Cloud,
  Container,
  CreditCard,
  Database,
  GitBranch,
  HardDrive,
  Lock,
  Mail,
  MessageSquare,
  Puzzle,
  Users,
  Workflow,
} from "lucide-react";

const icons = {
  cloud: Cloud,
  database: Database,
  container: Container,
  git: GitBranch,
  chart: ChartColumn,
  message: MessageSquare,
  card: CreditCard,
  lock: Lock,
  users: Users,
  mail: Mail,
  workflow: Workflow,
  "hard-drive": HardDrive,
  camera: Camera,
  code: Code,
  globe: Globe,
  play: Play,
  search: Search,
  target: Target,
} as const;

export function IntegrationIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Puzzle;
  return <Icon aria-hidden className={className} />;
}
