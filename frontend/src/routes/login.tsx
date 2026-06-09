import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/stores/auth";
import { authService } from "@/lib/api/auth.service";
import { organizationsService } from "@/lib/api/organizations.service";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
  remember: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Log in — DevFlow" }, { name: "description", content: "Log in to DevFlow." }],
  }),
  component: LoginPage,
});

function getErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (typeof data?.message === "string") return data.message;
  }
  return fallback;
}

function LoginPage() {
  const navigate = useNavigate();
  const hydrated = useAuth((s) => s.hydrated);
  const user = useAuth((s) => s.user);
  const onboardingComplete = useAuth((s) => s.onboardingComplete);
  const setAuthFromResponse = useAuth((s) => s.setAuthFromResponse);
  const setOrganization = useAuth((s) => s.setOrganization);
  const completeOnboarding = useAuth((s) => s.completeOnboarding);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (hydrated && user && onboardingComplete) {
      navigate({ to: "/dashboard" });
    }
  }, [hydrated, user, onboardingComplete, navigate]);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      setIsRedirecting(true);
      const res = await authService.login({
        email: values.email,
        password: values.password,
      });

      setAuthFromResponse(res);

      if (res.organizationId) {
        try {
          const org = await organizationsService.getById(res.organizationId);
          setOrganization(org);
          completeOnboarding();
          toast.success("Welcome back");
          navigate({ to: "/dashboard" });
          return;
        } catch {
          // If org fetch fails, proceed to onboarding
        }
      }

      toast.success("Logged in! Let's set up your workspace.");
      navigate({ to: "/onboarding/role" });
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Invalid credentials"));
    } finally {
      setIsRedirecting(false);
    }
  };

  const isSubmitting = form.formState.isSubmitting || isRedirecting;

  return (
    <AuthShell side={<SideContent />}>
      <div className="mx-auto w-full max-w-sm">
        <div className="lg:hidden mb-8">
          <Logo />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Log in to continue to DevFlow.</p>

        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground">
                Forgot password?
              </a>
            </div>
            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox defaultChecked onCheckedChange={(v) => form.setValue("remember", !!v)} />
            Remember me for 30 days
          </label>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : null}
            Sign in <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-foreground hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export function AuthShell({
  children,
  side,
}: {
  children: React.ReactNode;
  side: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between border-r border-border bg-sidebar p-10 lg:flex">
        <Link to="/">
          <Logo />
        </Link>
        {side}
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} DevFlow Inc.</p>
      </div>
      <div className="flex items-center justify-center px-6 py-12">{children}</div>
    </div>
  );
}

function SideContent() {
  return (
    <div className="max-w-md">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1 text-xs text-muted-foreground">
        <LogoMark className="h-3 w-3" /> The fastest way to ship
      </div>
      <h2 className="text-3xl font-semibold tracking-tight">
        Plan projects. Track progress. Ship faster.
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Join thousands of engineering teams using DevFlow to organize their work and move with
        confidence.
      </p>
      <div className="mt-8 space-y-3">
        {[
          "Sprint planning that actually scales",
          "Kanban boards with keyboard shortcuts",
          "Granular roles and permissions",
        ].map((t) => (
          <div key={t} className="flex items-center gap-2 text-sm text-foreground/90">
            <div className="h-1.5 w-1.5 rounded-full bg-success" />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
