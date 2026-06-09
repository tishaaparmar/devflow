import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { PROJECTS, SPRINTS, TASKS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GitBranch, KanbanSquare, Activity, Users } from "lucide-react";

export const Route = createFileRoute("/projects/$id")({
  head: ({ params }) => ({ meta: [{ title: `${PROJECTS.find((p) => p.id === params.id)?.name ?? "Project"} — DevFlow` }] }),
  component: () => (
    <AppShell>
      <ProjectDetails />
    </AppShell>
  ),
});

function ProjectDetails() {
  const { id } = useParams({ from: "/projects/$id" });
  const project = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];
  const sprint = SPRINTS.find((s) => s.status === "Active");
  const recent = TASKS.slice(0, 6);

  return (
    <>
      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <>
            <Link to="/projects/$id/sprints" params={{ id: project.id }}>
              <Button variant="outline">
                <GitBranch className="mr-1 h-4 w-4" /> Sprints
              </Button>
            </Link>
            <Link to="/projects/$id/board" params={{ id: project.id }}>
              <Button>
                <KanbanSquare className="mr-1 h-4 w-4" /> Board
              </Button>
            </Link>
          </>
        }
      />
      <div className="px-8 pb-4 pt-4">
        <Link to="/projects" className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-3 w-3" /> All projects
        </Link>
      </div>
      <div className="grid gap-6 px-8 pb-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-semibold">Overview</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {project.description} The team is currently working through {sprint?.name ?? "the active sprint"}.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
              <Stat label="Progress" value={`${project.progress}%`} />
              <Stat label="Status" value={project.status} />
              <Stat label="Lead" value={project.lead} />
            </div>
          </section>

          {sprint && (
            <section className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Current sprint</h2>
                <span className="text-xs text-muted-foreground">
                  {sprint.start} → {sprint.end}
                </span>
              </div>
              <div className="mt-1 text-sm">{sprint.name} — <span className="text-muted-foreground">{sprint.goal}</span></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
                <div className="h-full rounded-full bg-foreground/80" style={{ width: `${sprint.progress}%` }} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>{sprint.points.done} / {sprint.points.total} points</span>
                <span>{sprint.progress}%</span>
              </div>
            </section>
          )}

          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-semibold flex items-center gap-2"><Activity className="h-4 w-4" /> Recent activity</h2>
            <div className="mt-3 divide-y divide-border">
              {recent.map((t) => (
                <div key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                  <span className="text-xs text-muted-foreground w-16">{t.key}</span>
                  <span className="flex-1 truncate">{t.title}</span>
                  <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                    {t.status.replace("_", " ").toLowerCase()}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Properties</h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <Prop k="Key" v={project.key} />
              <Prop k="Status" v={project.status} />
              <Prop k="Progress" v={`${project.progress}%`} />
              <Prop k="Lead" v={project.lead} />
              <Prop k="Created" v={project.createdAt} />
            </dl>
          </section>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Users className="h-3.5 w-3.5" /> Team
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {["AK", "PS", "JL", "SC", "MR"].map((i) => (
                <div key={i} className="grid h-8 w-8 place-items-center rounded-full bg-surface text-xs">{i}</div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border border-border bg-surface/40 p-3">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  );
}

function Prop({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium text-right">{v}</dd>
    </div>
  );
}
