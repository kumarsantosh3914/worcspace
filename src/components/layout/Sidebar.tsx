import { useLocation, Link } from "react-router-dom";
import {
  Bot,
  Brain,
  LayoutGrid,
  Rocket,
  Monitor,
  ListOrdered,
  Zap,
  Briefcase,
  Play,
  Shield,
  BookOpen,
  Key,
  Building2,
  Puzzle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}

const myProjects: NavItem[] = [
  { label: "Agents", icon: Bot, path: "/agents" },
  { label: "AI Models", icon: Brain, path: "/ai-models" },
  { label: "Library", icon: LayoutGrid, path: "/library" },
];

const orchestrator: NavItem[] = [
  { label: "Published", icon: Rocket, path: "/published" },
  { label: "Machines", icon: Monitor, path: "/machines" },
  { label: "Queues", icon: ListOrdered, path: "/queues" },
  { label: "Triggers", icon: Zap, path: "/triggers" },
  { label: "Jobs", icon: Briefcase, path: "/jobs" },
  { label: "Executions", icon: Play, path: "/executions" },
  { label: "Vault", icon: Shield, path: "/vault" },
  { label: "Knowledge Base", icon: BookOpen, path: "/" },
  { label: "Key Store", icon: Key, path: "/key-store" },
];

const admin: NavItem[] = [
  { label: "Tenant", icon: Building2, path: "/tenant" },
  { label: "Integrations", icon: Puzzle, path: "/integrations" },
];

const SidebarSection = ({
  title,
  items,
}: {
  title: string;
  items: NavItem[];
}) => {
  const location = useLocation();

  return (
    <div className="mb-4">
      <p className="mb-1.5 px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-sidebar-section">{title}</p>
      <nav className="flex flex-col gap-0.5">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "relative flex items-center gap-3 py-2.5 pl-4 pr-3 text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent font-medium text-primary before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:rounded-r before:bg-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/70",
              )}
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

const Sidebar = () => {
  return (
    <aside className="flex w-60 shrink-0 flex-col overflow-y-auto border-r border-border bg-sidebar">
      <div className="py-5">
        <SidebarSection title="My Projects" items={myProjects} />
        <SidebarSection title="Orchestrator" items={orchestrator} />
        <SidebarSection title="Admin" items={admin} />
      </div>
    </aside>
  );
};

export default Sidebar;
