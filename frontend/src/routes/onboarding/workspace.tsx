import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/stores/auth";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { canCreateOrganization } from "@/lib/rbac";
import { organizationsService } from "@/lib/api/organizations.service";
import { toast } from "sonner";
import { ArrowRight, Building2, Loader2, LogIn, Plus, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EntityId, Organization } from "@/lib/types";
import { isAxiosError } from "axios";

export const Route = createFileRoute("/onboarding/workspace")({
  head: () => ({
    meta: [{ title: "Set up workspace — DevFlow" }],
  }),
  component: WorkspaceSetupPage,
});

// ── Create org form schema ──
const createSchema = z.object({
  name: z.string().min(2, "Organization name is required"),
  description: z.string().optional(),
});

// ── Join org form schema ──
const joinSchema = z.object({
  code: z.string().min(1, "Enter an invite code or organization slug"),
});

function WorkspaceSetupPage() {
  const navigate = useNavigate();
  const user = useAuth((s) => s.user);
  const role = useAuth((s) => s.role);
  const setOrganization = useAuth((s) => s.setOrganization);
  const completeOnboarding = useAuth((s) => s.completeOnboarding);

  const canCreate = role ? canCreateOrganization(role) : false;
  const [mode, setMode] = useState<"choose" | "create" | "join">(canCreate ? "choose" : "join");

  if (!user || !role) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">Please complete the previous step.</p>
          <Link to="/onboarding/role" className="mt-2 text-sm text-foreground hover:underline">
            Go back
          </Link>
        </div>
      </div>
    );
  }

  const handleOrgSelected = (org: Organization) => {
    setOrganization(org);
    completeOnboarding();
    toast.success(`Welcome to ${org.name}!`);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="flex h-14 items-center border-b border-border px-6">
        <Logo />
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <StepDot completed label="Role" />
            <div className="h-px w-6 bg-border" />
            <StepDot active label="Workspace" />
            <div className="h-px w-6 bg-border" />
            <StepDot label="Dashboard" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-xl px-6 pt-16 pb-24">
        {mode === "choose" && canCreate && (
          <ChooseMode
            onCreateClick={() => setMode("create")}
            onJoinClick={() => setMode("join")}
          />
        )}
        {mode === "create" && canCreate && (
          <CreateOrganization
            onBack={() => setMode("choose")}
            onCreated={handleOrgSelected}
            userId={user.id}
          />
        )}
        {mode === "join" && (
          <JoinOrganization
            onBack={canCreate ? () => setMode("choose") : undefined}
            onJoined={handleOrgSelected}
            userId={user.id}
          />
        )}
      </div>
    </div>
  );
}

// ── Choose mode screen (Admin / Manager only) ──
function ChooseMode({
  onCreateClick,
  onJoinClick,
}: {
  onCreateClick: () => void;
  onJoinClick: () => void;
}) {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Set up your workspace</h1>
      <p className="mt-2 text-muted-foreground">
        Create a new organization or join an existing one.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <button
          onClick={onCreateClick}
          className="group rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-muted-foreground/30 hover:bg-accent/30"
        >
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-surface">
            <Plus className="h-5 w-5 text-foreground" />
          </div>
          <h3 className="mt-4 text-sm font-semibold">Create organization</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Start fresh with a new workspace for your team.
          </p>
        </button>
        <button
          onClick={onJoinClick}
          className="group rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-muted-foreground/30 hover:bg-accent/30"
        >
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-surface">
            <LogIn className="h-5 w-5 text-foreground" />
          </div>
          <h3 className="mt-4 text-sm font-semibold">Join organization</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter an invite code or organization slug to join an existing workspace.
          </p>
        </button>
      </div>
    </div>
  );
}

// ── Create organization form ──
function CreateOrganization({
  onBack,
  onCreated,
  userId,
}: {
  onBack: () => void;
  onCreated: (org: Organization) => void;
  userId: EntityId;
}) {
  const form = useForm<z.infer<typeof createSchema>>({
    resolver: zodResolver(createSchema),
  });

  const onSubmit = async (values: z.infer<typeof createSchema>) => {
    try {
      const org = await organizationsService.create({
        name: values.name,
        description: values.description,
      });
      await organizationsService.assignUser(userId, org.id);
      onCreated(org);
    } catch (error: unknown) {
      const msg = isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(msg ?? "Failed to create organization");
    }
  };

  return (
    <>
      <button onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground">
        ← Back
      </button>
      <div className="mt-4 text-center">
        <Building2 className="mx-auto h-8 w-8 text-muted-foreground" />
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">Create your organization</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          This will be your team's workspace in DevFlow.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="org-name">Organization name</Label>
          <Input id="org-name" placeholder="Acme Inc." {...form.register("name")} />
          {form.formState.errors.name && (
            <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="org-desc">Description (optional)</Label>
          <Textarea
            id="org-desc"
            placeholder="What does your team work on?"
            {...form.register("description")}
            className="min-h-[80px]"
          />
        </div>
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? (
            <Loader2 className="mr-1 h-4 w-4 animate-spin" />
          ) : null}
          Create organization <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </form>
    </>
  );
}

// ── Join organization form ──
function JoinOrganization({
  onBack,
  onJoined,
  userId,
}: {
  onBack?: () => void;
  onJoined: (org: Organization) => void;
  userId: EntityId;
}) {
  const [searching, setSearching] = useState(false);
  const [found, setFound] = useState<Organization | null>(null);
  const [joining, setJoining] = useState(false);

  const form = useForm<z.infer<typeof joinSchema>>({
    resolver: zodResolver(joinSchema),
  });

  const onSearch = async (values: z.infer<typeof joinSchema>) => {
    setSearching(true);
    setFound(null);
    try {
      const orgs = await organizationsService.list();
      // Search by slug or name (case-insensitive)
      const match = orgs.find(
        (o) =>
          o.slug?.toLowerCase() === values.code.toLowerCase() ||
          o.name.toLowerCase() === values.code.toLowerCase() ||
          o.name.toLowerCase().includes(values.code.toLowerCase()),
      );
      if (match) {
        setFound(match);
      } else {
        toast.error("No organization found with that code or name");
      }
    } catch {
      toast.error("Could not search organizations");
    } finally {
      setSearching(false);
    }
  };

  const handleJoin = async () => {
    if (!found) return;
    setJoining(true);
    try {
      await organizationsService.assignUser(userId, found.id);
      onJoined(found);
    } catch (error: unknown) {
      const msg = isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(msg ?? "Failed to join");
    } finally {
      setJoining(false);
    }
  };

  return (
    <>
      {onBack && (
        <button onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground">
          ← Back
        </button>
      )}
      <div className="mt-4 text-center">
        <Users className="mx-auto h-8 w-8 text-muted-foreground" />
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">Join an organization</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter an invite code or organization name to find your team.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSearch)} className="mt-8 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="join-code">Invite code or organization name</Label>
          <Input
            id="join-code"
            placeholder="e.g. DEVFLOW-ABC123 or tech-flow"
            {...form.register("code")}
          />
          {form.formState.errors.code && (
            <p className="text-xs text-destructive">{form.formState.errors.code.message}</p>
          )}
        </div>
        <Button type="submit" variant="outline" className="w-full" disabled={searching}>
          {searching ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : null}
          Search organization
        </Button>
      </form>

      {found && (
        <div className="mt-6 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-foreground text-lg font-bold text-background">
              {found.name[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">{found.name}</div>
              {found.description && (
                <div className="text-xs text-muted-foreground mt-0.5">{found.description}</div>
              )}
            </div>
          </div>
          {found.memberCount !== undefined && (
            <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="h-3 w-3" />
              {found.memberCount} member{found.memberCount !== 1 ? "s" : ""}
            </div>
          )}
          <Button
            className="mt-4 w-full"
            onClick={handleJoin}
            disabled={joining}
          >
            {joining ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : null}
            Join {found.name} <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      )}
    </>
  );
}

function StepDot({
  active,
  completed,
  label,
}: {
  active?: boolean;
  completed?: boolean;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        className={cn(
          "h-2 w-2 rounded-full",
          active
            ? "bg-foreground"
            : completed
              ? "bg-success"
              : "bg-muted-foreground/30",
        )}
      />
      <span className={active ? "text-foreground font-medium" : ""}>{label}</span>
    </div>
  );
}
