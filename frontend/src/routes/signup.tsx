import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/stores/auth";
import { authService } from "@/lib/api/auth.service";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { isAxiosError } from "axios";
import { AuthShell } from "./login";

const schema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "At least 6 characters"),
    confirm: z.string().min(6),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords don't match",
  });

type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — DevFlow" },
      { name: "description", content: "Create your DevFlow account." },
    ],
  }),
  component: SignupPage,
});

function getErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (typeof data?.message === "string") return data.message;
  }
  return fallback;
}

function SignupPage() {
  const navigate = useNavigate();
  const setAuthFromResponse = useAuth((s) => s.setAuthFromResponse);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      setIsRedirecting(true);
      const res = await authService.register({
        name: values.name,
        email: values.email,
        password: values.password,
      });

      setAuthFromResponse(res);
      toast.success("Account created! Let's set up your workspace.");
      navigate({ to: "/onboarding/role" });
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Could not create account"));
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
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Get started with DevFlow in seconds.</p>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="signup-name">Full name</Label>
            <Input id="signup-name" autoComplete="name" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="signup-email">Work email</Label>
            <Input
              id="signup-email"
              type="email"
              autoComplete="email"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                {...form.register("password")}
              />
              {form.formState.errors.password && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="signup-confirm">Confirm</Label>
              <Input
                id="signup-confirm"
                type="password"
                autoComplete="new-password"
                {...form.register("confirm")}
              />
              {form.formState.errors.confirm && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.confirm.message}
                </p>
              )}
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : null}
            Create account <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-foreground hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

function SideContent() {
  return (
    <div className="max-w-md">
      <h2 className="text-3xl font-semibold tracking-tight">Start shipping in minutes.</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Create a workspace, invite your team, and turn your roadmap into delivered work.
      </p>
      <ul className="mt-8 space-y-3 text-sm text-foreground/90">
        {["Free for up to 10 members", "No credit card required", "Cancel anytime"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-success" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
