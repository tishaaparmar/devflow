import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/stores/auth";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/types";
import { ArrowRight, Crown, Briefcase, Code2, Eye, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding/role")({
  head: () => ({
    meta: [{ title: "Choose your role — DevFlow" }],
  }),
  component: RoleSelectionPage,
});

const ROLES: {
  value: Role;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    value: "ADMIN",
    label: "Admin",
    description: "Owns and manages the entire workspace. Full access to all settings, teams, and projects.",
    icon: Crown,
  },
  {
    value: "MANAGER",
    label: "Manager",
    description: "Manages projects, sprints, and delivery. Creates and assigns work across the team.",
    icon: Briefcase,
  },
  {
    value: "DEVELOPER",
    label: "Developer",
    description: "Works on assigned tasks. Updates task status and adds comments.",
    icon: Code2,
  },
  {
    value: "VIEWER",
    label: "Viewer",
    description: "Read-only stakeholder. Views project progress, sprint status, and organization metrics.",
    icon: Eye,
  },
];

function RoleSelectionPage() {
  const navigate = useNavigate();
  const user = useAuth((s) => s.user);
  const setRole = useAuth((s) => s.setRole);
  const [selected, setSelected] = useState<Role | null>(null);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">Please log in first.</p>
          <Link to="/login" className="mt-2 text-sm text-foreground hover:underline">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  const handleContinue = () => {
    if (!selected) return;
    setRole(selected);
    navigate({ to: "/onboarding/workspace" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="flex h-14 items-center border-b border-border px-6">
        <Logo />
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <StepDot active label="Role" />
            <div className="h-px w-6 bg-border" />
            <StepDot label="Workspace" />
            <div className="h-px w-6 bg-border" />
            <StepDot label="Dashboard" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-6 pt-16 pb-24">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">Choose your role</h1>
          <p className="mt-2 text-muted-foreground">
            This determines what you can access in DevFlow. Choose the role that best describes
            you.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {ROLES.map((role) => {
            const isSelected = selected === role.value;
            return (
              <button
                key={role.value}
                onClick={() => setSelected(role.value)}
                className={cn(
                  "group relative rounded-xl border p-5 text-left transition-all",
                  isSelected
                    ? "border-foreground/40 bg-accent/50 shadow-lg shadow-black/10"
                    : "border-border bg-card hover:border-muted-foreground/30 hover:bg-accent/30",
                )}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 grid h-5 w-5 place-items-center rounded-full bg-foreground">
                    <Check className="h-3 w-3 text-background" />
                  </div>
                )}
                <role.icon
                  className={cn(
                    "h-5 w-5",
                    isSelected ? "text-foreground" : "text-muted-foreground",
                  )}
                />
                <h3 className="mt-3 text-sm font-semibold">{role.label}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            className="h-11 px-8"
            disabled={!selected}
            onClick={handleContinue}
          >
            Continue <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function StepDot({ active, label }: { active?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        className={cn(
          "h-2 w-2 rounded-full",
          active ? "bg-foreground" : "bg-muted-foreground/30",
        )}
      />
      <span className={active ? "text-foreground font-medium" : ""}>{label}</span>
    </div>
  );
}
