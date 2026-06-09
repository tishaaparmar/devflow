import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { SPRINTS, PROJECTS } from "@/lib/mock-data";

export const Route = createFileRoute("/sprints")({
  head: () => ({ meta: [{ title: "Sprints — DevFlow" }] }),
  component: () => (
    <AppShell>
      <PageHeader title="Sprints" description="All sprints across your workspace." />
      <div className="p-8">
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-left font-medium">Sprint</th>
                <th className="px-4 py-2.5 text-left font-medium">Project</th>
                <th className="px-4 py-2.5 text-left font-medium">Status</th>
                <th className="px-4 py-2.5 text-left font-medium">Dates</th>
                <th className="px-4 py-2.5 text-left font-medium">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SPRINTS.map((s, i) => (
                <tr key={s.id} className="hover:bg-accent/40">
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{PROJECTS[i % PROJECTS.length].name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.status}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.start} → {s.end}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-32 overflow-hidden rounded-full bg-surface">
                        <div className="h-full rounded-full bg-foreground/80" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{s.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  ),
});
