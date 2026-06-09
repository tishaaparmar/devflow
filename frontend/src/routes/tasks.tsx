import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { TASKS } from "@/lib/mock-data";

const priorityDot: Record<string, string> = {
  Low: "bg-muted-foreground/40",
  Medium: "bg-warning",
  High: "bg-destructive",
  Urgent: "bg-destructive",
};

export const Route = createFileRoute("/tasks")({
  head: () => ({ meta: [{ title: "Tasks — DevFlow" }] }),
  component: () => (
    <AppShell>
      <PageHeader title="Tasks" description="Every task assigned to your team." />
      <div className="p-8">
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-left font-medium">Key</th>
                <th className="px-4 py-2.5 text-left font-medium">Title</th>
                <th className="px-4 py-2.5 text-left font-medium">Status</th>
                <th className="px-4 py-2.5 text-left font-medium">Priority</th>
                <th className="px-4 py-2.5 text-left font-medium">Points</th>
                <th className="px-4 py-2.5 text-left font-medium">Assignee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TASKS.map((t) => (
                <tr key={t.id} className="hover:bg-accent/40">
                  <td className="px-4 py-2.5 text-muted-foreground">{t.key}</td>
                  <td className="px-4 py-2.5">{t.title}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{t.status.replace("_", " ").toLowerCase()}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <span className={`h-1.5 w-1.5 rounded-full ${priorityDot[t.priority]}`} />
                      {t.priority}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">{t.points}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{t.assignee.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  ),
});
