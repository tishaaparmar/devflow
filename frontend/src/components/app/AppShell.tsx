import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/stores/auth";
import { useTheme } from "@/stores/theme";
import { Logo } from "@/components/brand/Logo";
import { getSidebarItems } from "@/lib/rbac";
import type { Role } from "@/lib/types";
import {
  BarChart3,
  Bell,
  Boxes,
  Building2,
  ChevronDown,
  GitBranch,
  KanbanSquare,
  LayoutDashboard,
  LogOut,
  Moon,
  Search,
  Settings,
  Sun,
  UserCog,
  Users,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// ── Icon resolver ──
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Building2,
  Users,
  Boxes,
  GitBranch,
  KanbanSquare,
  UserCog,
  Settings,
  BarChart3,
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const user = useAuth((s) => s.user);
  const onboardingComplete = useAuth((s) => s.onboardingComplete);

  useEffect(() => {
    if (!user) navigate({ to: "/login" });
    else if (!onboardingComplete) navigate({ to: "/onboarding/role" });
  }, [user, onboardingComplete, navigate]);

  if (!user || !onboardingComplete) return null;

  return (
    <div className="grid min-h-screen grid-cols-[240px_1fr] bg-background text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-col">
        <Topbar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const role = useAuth((s) => s.role) as Role;
  const org = useAuth((s) => s.currentOrganization);
  const items = getSidebarItems(role);

  return (
    <aside className="flex flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-14 items-center gap-2 px-4">
        <Logo />
      </div>
      {/* Workspace switcher */}
      <div className="px-3 pb-2">
        <div className="flex w-full items-center justify-between rounded-md border border-sidebar-border bg-sidebar-accent/40 px-2.5 py-1.5 text-sm">
          <div className="flex items-center gap-2 min-w-0">
            <div className="grid h-6 w-6 shrink-0 place-items-center rounded bg-foreground text-[10px] font-bold text-background">
              {org?.name?.[0]?.toUpperCase() ?? "W"}
            </div>
            <span className="truncate">{org?.name ?? "Workspace"}</span>
          </div>
          <span className="ml-1 rounded-full border border-border px-1.5 py-0.5 text-[9px] text-muted-foreground uppercase tracking-wider">
            {role}
          </span>
        </div>
      </div>
      {/* Nav */}
      <nav className="flex-1 px-2 py-1">
        {items.map((n) => {
          const active = path === n.to || path.startsWith(n.to + "/");
          const Icon = ICONS[n.icon] ?? LayoutDashboard;
          return (
            <Link
              key={n.to}
              to={n.to}
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {n.label}
            </Link>
          );
        })}
      </nav>
      <UserCard />
    </aside>
  );
}

function UserCard() {
  const user = useAuth((s) => s.user);
  const role = useAuth((s) => s.role);
  const logout = useAuth((s) => s.logout);
  const navigate = useNavigate();
  if (!user) return null;
  return (
    <div className="border-t border-sidebar-border p-2">
      <DropdownMenu>
        <DropdownMenuTrigger className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-sidebar-accent">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface text-xs font-medium">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0 flex-1 text-xs">
            <div className="truncate font-medium text-foreground">{user.name}</div>
            <div className="truncate text-muted-foreground">{user.email}</div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <div className="px-2 py-1.5 text-xs text-muted-foreground">
            Role: <span className="font-medium text-foreground">{role}</span>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate({ to: "/settings" })}>
            <Settings className="mr-2 h-4 w-4" /> Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              logout();
              navigate({ to: "/login" });
            }}
          >
            <LogOut className="mr-2 h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function Topbar() {
  const { theme, toggle } = useTheme();
  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-background/80 px-5 glass">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tasks, projects, people…"
          className="h-8 pl-8 bg-surface/40 text-sm"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </div>
      <button
        onClick={toggle}
        className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
      <button className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
        <Bell className="h-4 w-4" />
      </button>
    </header>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-8 py-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="flex items-center gap-2">{actions}</div>
    </div>
  );
}
