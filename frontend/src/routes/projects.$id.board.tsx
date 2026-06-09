import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { PROJECTS, TASKS, type Task, type TaskStatus, COMMENTS } from "@/lib/mock-data";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Filter, Plus } from "lucide-react";

const COLS: { key: TaskStatus; label: string }[] = [
  { key: "TODO", label: "Todo" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "CODE_REVIEW", label: "Code Review" },
  { key: "TESTING", label: "Testing" },
  { key: "DONE", label: "Done" },
];

const priorityDot: Record<string, string> = {
  Low: "bg-muted-foreground/40",
  Medium: "bg-warning",
  High: "bg-destructive",
  Urgent: "bg-destructive",
};

export const Route = createFileRoute("/projects/$id/board")({
  head: () => ({ meta: [{ title: "Board — DevFlow" }] }),
  component: () => (
    <AppShell>
      <BoardPage />
    </AppShell>
  ),
});

function BoardPage() {
  const { id } = useParams({ from: "/projects/$id/board" });
  const project = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];
  const [selected, setSelected] = useState<Task | null>(null);

  return (
    <>
      <PageHeader
        title={`${project.name} · Board`}
        description="Drag work through your team's workflow."
        actions={
          <>
            <Button variant="outline" size="sm"><Filter className="mr-1 h-3.5 w-3.5" /> Filter</Button>
            <Button size="sm"><Plus className="mr-1 h-3.5 w-3.5" /> New task</Button>
          </>
        }
      />
      <div className="px-8 py-3">
        <Link to="/projects/$id" params={{ id: project.id }} className="text-xs text-muted-foreground hover:text-foreground">
          ← Back to project
        </Link>
      </div>
      <div className="px-8 pb-8 overflow-x-auto">
        <div className="grid min-w-[1100px] grid-cols-5 gap-3">
          {COLS.map((c) => {
            const items = TASKS.filter((t) => t.status === c.key);
            return (
              <div key={c.key} className="rounded-lg border border-border bg-surface/30 p-2">
                <div className="mb-2 flex items-center justify-between px-1 text-xs">
                  <span className="font-medium uppercase tracking-wider text-muted-foreground">{c.label}</span>
                  <span className="text-muted-foreground">{items.length}</span>
                </div>
                <div className="space-y-2">
                  {items.map((t) => (
                    <motion.button
                      key={t.id}
                      layout
                      whileHover={{ y: -1 }}
                      onClick={() => setSelected(t)}
                      className="block w-full rounded-md border border-border bg-card p-3 text-left text-sm transition-colors hover:border-muted-foreground/50"
                    >
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{t.key}</span>
                        <span className="flex items-center gap-1">
                          <span className={`h-1.5 w-1.5 rounded-full ${priorityDot[t.priority]}`} />
                          {t.priority}
                        </span>
                      </div>
                      <div className="mt-1.5 text-foreground">{t.title}</div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{t.points} pts</span>
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-surface text-[10px]">
                          {t.assignee.initials}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                  <button className="flex w-full items-center justify-center rounded-md border border-dashed border-border py-1.5 text-xs text-muted-foreground hover:bg-accent/40">
                    <Plus className="mr-1 h-3 w-3" /> Add task
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TaskDrawer task={selected} onClose={() => setSelected(null)} />
    </>
  );
}

function TaskDrawer({ task, onClose }: { task: Task | null; onClose: () => void }) {
  return (
    <Sheet open={!!task} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <AnimatePresence mode="wait">
          {task && (
            <motion.div key={task.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <SheetHeader>
                <div className="text-xs text-muted-foreground">{task.key}</div>
                <SheetTitle className="text-lg">{task.title}</SheetTitle>
              </SheetHeader>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-md border border-border bg-card p-4 text-sm">
                <Prop k="Status" v={task.status.replace("_", " ").toLowerCase()} />
                <Prop k="Priority" v={task.priority} />
                <Prop k="Assignee" v={task.assignee.name} />
                <Prop k="Story points" v={String(task.points)} />
                <Prop k="Created" v={task.createdAt} />
              </div>

              <section className="mt-6">
                <h3 className="text-sm font-semibold">Description</h3>
                <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>
              </section>

              <section className="mt-6">
                <h3 className="text-sm font-semibold">Activity</h3>
                <div className="mt-3 space-y-4">
                  {COMMENTS.map((c) => (
                    <div key={c.id} className="flex gap-3">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-xs">
                        {c.initials}
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="text-muted-foreground">
                          <span className="font-medium text-foreground">{c.author}</span> · {c.time} ago
                        </div>
                        <div className="mt-1 rounded-md border border-border bg-card p-3">{c.body}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-md border border-border bg-card p-3">
                  <Textarea placeholder="Write a comment…" className="border-0 bg-transparent shadow-none focus-visible:ring-0 resize-none min-h-[60px]" />
                  <div className="flex justify-end">
                    <Button size="sm">Comment</Button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}

function Prop({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className="mt-0.5 text-foreground">{v}</div>
    </div>
  );
}
