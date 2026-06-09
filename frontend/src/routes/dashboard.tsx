import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { ORGANIZATIONS, PROJECTS, SPRINTS, TASKS } from "@/lib/mock-data";
import { ArrowUpRight, Boxes, CheckCircle2, GitBranch, KanbanSquare, Users } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — DevFlow" }] }),
  component: () => (
    <AppShell>
      <Dashboard />
    </AppShell>
  ),
});

function Dashboard() {
  const stats = [
    { icon: Users, label: "Organizations", value: ORGANIZATIONS.length },
    { icon: Boxes, label: "Projects", value: PROJECTS.length },
    { icon: GitBranch, label: "Active sprints", value: SPRINTS.filter((s) => s.status === "Active").length },
    { icon: KanbanSquare, label: "Open tasks", value: TASKS.filter((t) => t.status !== "DONE").length },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="An overview of your team's work." />
      <div className="p-8 space-y-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{s.label}</span>
                <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <div className="mt-3 text-2xl font-semibold tracking-tight">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Section title="Project progress" className="lg:col-span-2">
            <div className="divide-y divide-border">
              {PROJECTS.slice(0, 5).map((p) => (
                <Link
                  to="/projects/$id"
                  params={{ id: p.id }}
                  key={p.id}
                  className="flex items-center gap-4 py-3 hover:bg-accent/40 -mx-4 px-4 rounded-md"
                >
                  <div className="grid h-7 w-7 place-items-center rounded bg-surface text-[10px] font-bold text-muted-foreground">
                    {p.key}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.status}</div>
                  </div>
                  <div className="w-40">
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface">
                      <div className="h-full rounded-full bg-foreground/80" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                  <span className="w-10 text-right text-xs text-muted-foreground">{p.progress}%</span>
                </Link>
              ))}
            </div>
          </Section>

          <Section title="Active sprint">
            {SPRINTS.filter((s) => s.status === "Active").map((s) => (
              <div key={s.id}>
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.goal}</div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-foreground/80" style={{ width: `${s.progress}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>
                    {s.points.done} / {s.points.total} pts
                  </span>
                  <span>{s.progress}%</span>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  {s.start} → {s.end}
                </div>
              </div>
            ))}
          </Section>
        </div>

        <Section title="Recent tasks">
          <div className="divide-y divide-border">
            {TASKS.slice(0, 6).map((t) => (
              <div key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground w-16">{t.key}</span>
                <span className="flex-1 truncate">{t.title}</span>
                <span className="text-xs text-muted-foreground hidden sm:inline">{t.assignee.name}</span>
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                  {t.status.replace("_", " ").toLowerCase()}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}

function Section({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`rounded-lg border border-border bg-card p-5 ${className ?? ""}`}>
      <h2 className="text-sm font-semibold mb-3">{title}</h2>
      {children}
    </section>
  );
}
