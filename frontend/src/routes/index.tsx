import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Circle,
  GitBranch,
  KanbanSquare,
  LayoutDashboard,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Zap,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/stores/theme";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DevFlow — Project management built for modern teams" },
      {
        name: "description",
        content:
          "Plan projects, run sprints, and ship faster. DevFlow is the project management platform for high-velocity software teams.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <LogoCloud />
      <Features />
      <BoardPreview />
      <SprintSection />
      <CollabSection />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 glass">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {["Features", "Projects", "Sprints", "Tasks", "Pricing", "About"].map((i) => (
              <a key={i} href={`#${i.toLowerCase()}`} className="transition-colors hover:text-foreground">
                {i}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface/60 text-foreground transition-colors hover:bg-accent"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/login"
            className="inline-flex items-center rounded-md border border-border bg-surface/60 px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Sign up
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-20 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground animate-fade-in">
          <Sparkles className="h-3 w-3" />
          Now in public beta · v1.0
        </div>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-7xl animate-fade-in">
          Project management
          <br />
          <span className="text-muted-foreground">built for modern teams.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg animate-fade-in">
          DevFlow is a streamlined platform for planning projects, running sprints, and shipping
          faster. Built for the speed and clarity engineering teams need.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in">
          <Link to="/signup">
            <Button size="lg" className="h-11 px-5">
              Start free <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
          <a href="#features">
            <Button size="lg" variant="outline" className="h-11 px-5">
              Book demo
            </Button>
          </a>
        </div>

        <div className="mt-16 animate-fade-in">
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="absolute -inset-x-12 -inset-y-6 -z-10 rounded-3xl bg-gradient-to-b from-foreground/[0.04] to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          </div>
          <div className="text-xs text-muted-foreground">devflow.app / projects / mobile-app</div>
          <div className="w-12" />
        </div>
        <div className="grid grid-cols-[200px_1fr] min-h-[420px]">
          <aside className="border-r border-border bg-sidebar p-3 text-sm">
            <div className="mb-3 flex items-center gap-2 px-2">
              <LogoMark className="h-4 w-4" />
              <span className="text-xs font-semibold">Acme Co</span>
            </div>
            {[
              { icon: LayoutDashboard, label: "Dashboard" },
              { icon: Boxes, label: "Projects", active: true },
              { icon: GitBranch, label: "Sprints" },
              { icon: KanbanSquare, label: "Board" },
              { icon: Users, label: "Team" },
            ].map((i) => (
              <div
                key={i.label}
                className={`mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                  i.active
                    ? "bg-sidebar-accent text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <i.icon className="h-3.5 w-3.5" />
                {i.label}
              </div>
            ))}
          </aside>
          <div className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Mobile App · Sprint 14</h3>
              <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                In progress
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {COLUMNS.map((col) => (
                <div key={col.key} className="rounded-lg border border-border bg-surface/40 p-2">
                  <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span>{col.label}</span>
                    <span>{col.tasks.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {col.tasks.map((t) => (
                      <div
                        key={t.key}
                        className="rounded-md border border-border bg-card p-2 text-[11px]"
                      >
                        <div className="text-muted-foreground">{t.key}</div>
                        <div className="mt-0.5 line-clamp-2 text-foreground">{t.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const COLUMNS = [
  {
    key: "TODO",
    label: "Todo",
    tasks: [
      { key: "DEV-201", title: "Add dark mode toggle" },
      { key: "DEV-204", title: "Refactor auth flow" },
    ],
  },
  {
    key: "IN_PROGRESS",
    label: "In Progress",
    tasks: [
      { key: "DEV-188", title: "Implement Kanban DnD" },
      { key: "DEV-191", title: "Sprint velocity chart" },
    ],
  },
  {
    key: "CODE_REVIEW",
    label: "Review",
    tasks: [{ key: "DEV-182", title: "Notification settings page" }],
  },
  {
    key: "TESTING",
    label: "Testing",
    tasks: [{ key: "DEV-177", title: "Comments thread API" }],
  },
  {
    key: "DONE",
    label: "Done",
    tasks: [
      { key: "DEV-170", title: "Role based access control" },
      { key: "DEV-171", title: "Org member invites" },
    ],
  },
];

function LogoCloud() {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by fast-moving engineering teams
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-muted-foreground/60">
          {["Vercel", "Linear", "Supabase", "Stripe", "GitHub", "Plane"].map((n) => (
            <span key={n} className="text-base font-semibold tracking-tight">
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: Boxes, title: "Organizations", desc: "Workspaces with members, roles, and billing." },
    { icon: LayoutDashboard, title: "Projects", desc: "Plan, prioritize, and ship with clarity." },
    { icon: GitBranch, title: "Sprint Planning", desc: "Time-boxed iterations and velocity tracking." },
    { icon: KanbanSquare, title: "Kanban Boards", desc: "Visualize work across customizable columns." },
    { icon: CheckCircle2, title: "Task Management", desc: "Priorities, points, assignees, and status." },
    { icon: MessageSquare, title: "Comments", desc: "Discuss work in context with @mentions." },
    { icon: Users, title: "Team Collaboration", desc: "Real-time activity, presence, and updates." },
    { icon: ShieldCheck, title: "Role Based Access", desc: "Granular permissions for every workspace." },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Everything your team needs to ship.
        </h2>
        <p className="mt-3 text-muted-foreground">
          DevFlow brings planning, tracking, and collaboration into a single, focused workspace.
        </p>
      </div>
      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="group bg-card p-6 transition-colors hover:bg-accent/50">
            <it.icon className="h-5 w-5 text-foreground/80" />
            <h3 className="mt-4 text-sm font-semibold">{it.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BoardPreview() {
  return (
    <section id="projects" className="border-t border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Kanban
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              A board that keeps up with your team.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Drag, drop, and route work through your engineering workflow. Customize columns,
              swim-lanes, and statuses to match how you actually ship.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {["WIP limits", "Quick filters", "Keyboard shortcuts", "Bulk actions"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-foreground/70" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 shadow-xl shadow-black/30">
            <div className="grid grid-cols-3 gap-2">
              {COLUMNS.slice(0, 3).map((col) => (
                <div key={col.key} className="rounded-lg bg-surface/60 p-2">
                  <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {col.label}
                  </div>
                  {col.tasks.map((t) => (
                    <div key={t.key} className="mb-1.5 rounded-md border border-border bg-card p-2 text-xs">
                      <div className="text-[10px] text-muted-foreground">{t.key}</div>
                      <div className="text-foreground">{t.title}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SprintSection() {
  return (
    <section id="sprints" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="order-2 lg:order-1 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Sprint 14 · Mobile App</span>
            <span className="text-muted-foreground">Mar 12 – Mar 26</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
            <div className="h-full w-[64%] rounded-full bg-foreground/80" />
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>32 of 50 points</span>
            <span>64%</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
            {[
              { l: "Completed", v: "18" },
              { l: "In progress", v: "9" },
              { l: "Remaining", v: "7" },
            ].map((s) => (
              <div key={s.l} className="rounded-md border border-border bg-surface/40 p-3">
                <div className="text-lg font-semibold text-foreground">{s.v}</div>
                <div className="text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Sprints
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Plan iterations with confidence.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Define sprint goals, track velocity, and forecast capacity. Roll work over with a click
            and learn what your team can actually deliver.
          </p>
        </div>
      </div>
    </section>
  );
}

function CollabSection() {
  return (
    <section className="border-t border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Collaboration
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Conversations that move work forward.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Threaded comments, @mentions, and rich activity feeds keep context with the work — not
              scattered across chat apps and inboxes.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            {[
              { who: "Alex Kim", t: "added a comment", time: "2h", body: "Looks great — can we ship after QA passes the regression suite?" },
              { who: "Jordan Lee", t: "moved DEV-188 to Review", time: "4h" },
              { who: "Priya Shah", t: "added a comment", time: "1d", body: "Nice work on the drag handles, feels much snappier." },
            ].map((a, i) => (
              <div key={i} className="flex gap-3 border-b border-border py-3 last:border-0">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-xs font-medium">
                  {a.who.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 text-sm">
                  <div className="text-muted-foreground">
                    <span className="font-medium text-foreground">{a.who}</span> {a.t}
                    <span className="ml-2 text-xs">{a.time}</span>
                  </div>
                  {a.body && <div className="mt-1 text-foreground">{a.body}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      desc: "For small teams getting started.",
      features: ["Up to 10 members", "3 projects", "Basic Kanban", "Community support"],
      cta: "Get started",
    },
    {
      name: "Professional",
      price: "$12",
      desc: "Per user / month. For growing teams.",
      features: ["Unlimited projects", "Sprint planning", "Roles & permissions", "Priority support"],
      cta: "Start free trial",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "Advanced security and controls.",
      features: ["SSO & SAML", "Audit logs", "Dedicated CSM", "Custom SLAs"],
      cta: "Contact sales",
    },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Simple, fair pricing.</h2>
        <p className="mt-3 text-muted-foreground">Start free. Upgrade when you're ready.</p>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-xl border bg-card p-6 ${
              p.featured ? "border-foreground/40 shadow-lg shadow-black/30" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{p.name}</h3>
              {p.featured && (
                <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-medium text-background">
                  Popular
                </span>
              )}
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-semibold">{p.price}</span>
              {p.price !== "Custom" && <span className="text-sm text-muted-foreground">/mo</span>}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-foreground/70" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/signup" className="mt-6 block">
              <Button className="w-full" variant={p.featured ? "default" : "outline"}>
                {p.cta}
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      q: "DevFlow replaced three different tools for us. It's faster, calmer, and our PMs actually enjoy planning now.",
      n: "Sara Chen",
      r: "Head of Engineering, Northwind",
    },
    {
      q: "The keyboard-first workflow is incredible. It's the first PM tool that doesn't slow our team down.",
      n: "Marcus Reed",
      r: "Staff Engineer, Helios",
    },
    {
      q: "Sprint planning takes us 20 minutes now instead of two hours. Velocity tracking is spot on.",
      n: "Anaya Patel",
      r: "Engineering Manager, Cobalt",
    },
  ];
  return (
    <section className="border-t border-border/60 bg-surface/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Loved by engineering teams.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <figure key={i} className="rounded-xl border border-border bg-card p-6">
              <blockquote className="text-sm text-foreground">"{t.q}"</blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{t.n}</span> — {t.r}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-12 text-center">
        <div className="absolute inset-0 grid-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Build better products with DevFlow.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Start free. No credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/signup">
              <Button size="lg" className="h-11 px-5">
                Get started <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-11 px-5">
              Book demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
    { h: "Company", links: ["About", "Customers", "Careers", "Contact"] },
    { h: "Resources", links: ["Docs", "Guides", "API", "Community"] },
    { h: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
  ];
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-3 text-xs text-muted-foreground">
              Project management built for modern teams.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {c.h}
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l}>
                    <a className="text-foreground/80 hover:text-foreground" href="#">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} DevFlow Inc. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Circle className="h-3 w-3 text-success" />
            <span>All systems normal</span>
            <Zap className="h-3 w-3" />
            <span>v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
