import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your AURA password" },
      {
        name: "description",
        content:
          "Request a password reset link for your AURA account and set a new password in a few seconds.",
      },
      { property: "og:title", content: "Reset your AURA password" },
      {
        property: "og:description",
        content: "Request a secure password reset link for AURA.",
      },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setSent(true);
    toast.success("Reset link sent. Check your inbox.");
  }

  return (
    <main className="grid-backdrop flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="glass panel-shadow w-full max-w-md rounded-3xl p-8">
        <span className="aura-gradient glow flex size-12 items-center justify-center rounded-2xl">
          <KeyRound className="size-6 text-background" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Forgot your password?</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Enter the email on your account and we'll send a link to set a new password.
        </p>

        {sent ? (
          <div className="mt-8 space-y-4">
            <p className="rounded-2xl border border-success/40 bg-success/10 p-4 text-sm text-foreground/90">
              If an account exists for {email}, a reset link is on its way.
            </p>
            <Button asChild className="w-full">
              <Link to="/auth">Back to sign in</Link>
            </Button>
          </div>
        ) : (
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <Button type="submit" className="w-full glow" disabled={loading}>
              {loading ? "Sending…" : "Send reset link"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              <Link to="/auth" className="text-primary hover:underline">
                Back to sign in
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
