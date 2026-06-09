import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { PROJECTS, SPRINTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus, Play, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/projects/$id/sprints")({
  head: () => ({ meta: [{ title: "Sprints — DevFlow" }] }),
  component: () => (
    <AppShell>
      <SprintsPage />
    </AppShell>
  ),
});

const statusColor: Record<string, string> = {
  Active: "text-success",
  Planned: "text-muted-foreground",
  Completed: "text-muted-foreground",
};

function SprintsPage() {
  const { id } = useParams({ from: "/projects/$id/sprints" });
  const project = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];
  return (
    <>
      <PageHeader
        title={`${project.name} · Sprints`}
        description="Plan, run, and complete iterations."
        actions={
          <Button>
            <Plus className="mr-1 h-4 w-4" /> Create sprint
          </Button>
        }
      />
      <div className="p-8 space-y-3">
        <Link to="/projects/$id" params={{ id: project.id }} className="text-xs text-muted-foreground hover:text-foreground">
          ← Back to project
        </Link>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {SPRINTS.map((s) => (
            <div key={s.id} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">{s.name}</h3>
                <span className={`inline-flex items-center gap-1.5 text-xs ${statusColor[s.status]}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" /> {s.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{s.goal}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface">
                <div className="h-full rounded-full bg-foreground/80" style={{ width: `${s.progress}%` }} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>{s.points.done}/{s.points.total} pts</span>
                <span>{s.start} → {s.end}</span>
              </div>
              <div className="mt-4 flex gap-2">
                {s.status === "Planned" && (
                  <Button size="sm" variant="outline"><Play className="mr-1 h-3.5 w-3.5" /> Start</Button>
                )}
                {s.status === "Active" && (
                  <Button size="sm" variant="outline"><CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Complete</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
