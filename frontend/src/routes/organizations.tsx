import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { ORGANIZATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search } from "lucide-react";

export const Route = createFileRoute("/organizations")({
  head: () => ({ meta: [{ title: "Organizations — DevFlow" }] }),
  component: () => (
    <AppShell>
      <OrganizationsPage />
    </AppShell>
  ),
});

function OrganizationsPage() {
  const [q, setQ] = useState("");
  const list = ORGANIZATIONS.filter((o) => o.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader
        title="Organizations"
        description="Workspaces you belong to."
        actions={
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-1 h-4 w-4" /> New organization
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create organization</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Name</Label>
                  <Input placeholder="Acme Inc." />
                </div>
                <div className="space-y-1.5">
                  <Label>Plan</Label>
                  <Input placeholder="Starter" />
                </div>
              </div>
              <DialogFooter>
                <Button>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="p-8 space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search organizations…"
            className="pl-8 h-9 bg-surface/40"
          />
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-surface/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-left font-medium">Organization</th>
                <th className="px-4 py-2.5 text-left font-medium">Plan</th>
                <th className="px-4 py-2.5 text-left font-medium">Members</th>
                <th className="px-4 py-2.5 text-left font-medium">Projects</th>
                <th className="px-4 py-2.5 text-left font-medium">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((o) => (
                <tr key={o.id} className="hover:bg-accent/40">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="grid h-7 w-7 place-items-center rounded bg-foreground text-[10px] font-bold text-background">
                        {o.name[0]}
                      </div>
                      <span className="font-medium">{o.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                      {o.plan}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">{o.members}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{o.projects}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{o.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{list.length} results</span>
          <div className="flex gap-1">
            <Button size="sm" variant="outline" disabled>
              Previous
            </Button>
            <Button size="sm" variant="outline" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
