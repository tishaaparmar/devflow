import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/stores/auth";
import { useTheme } from "@/stores/theme";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — DevFlow" }] }),
  component: () => (
    <AppShell>
      <Settings />
    </AppShell>
  ),
});

function Settings() {
  const user = useAuth((s) => s.user);
  const { theme, toggle } = useTheme();
  return (
    <>
      <PageHeader title="Settings" description="Manage your account and preferences." />
      <div className="p-8 max-w-2xl space-y-6">
        <section className="rounded-lg border border-border bg-card p-5">
          <h2 className="text-sm font-semibold">Profile</h2>
          <div className="mt-4 space-y-3">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input defaultValue={user?.name} />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input defaultValue={user?.email} />
            </div>
            <Button>Save changes</Button>
          </div>
        </section>

        <section className="rounded-lg border border-border bg-card p-5">
          <h2 className="text-sm font-semibold">Appearance</h2>
          <div className="mt-3 flex items-center justify-between text-sm">
            <div>
              <div>Theme</div>
              <div className="text-muted-foreground text-xs">Currently using {theme} mode</div>
            </div>
            <Button variant="outline" onClick={toggle}>
              Switch to {theme === "dark" ? "light" : "dark"}
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
