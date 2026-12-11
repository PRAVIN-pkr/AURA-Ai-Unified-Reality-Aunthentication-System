import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { passwordStrength } from "@/lib/auth";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Set a new AURA password" },
      {
        name: "description",
        content: "Choose a new password for your AURA account and return to your workspace.",
      },
      { property: "og:title", content: "Set a new AURA password" },
      { property: "og:description", content: "Choose a new password for your AURA account." },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isRecovery = window.location.hash.includes("type=recovery");
    void supabase.auth.getSession().then(({ data }) => {
      setReady(Boolean(data.session) || isRecovery);
    });
  }, []);

  const strength = passwordStrength(password);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (password !== confirm) {
      toast.error("The two passwords don't match.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password updated. You're signed in.");
    void navigate({ to: "/dashboard" });
  }

  return (
    <main className="grid-backdrop flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="glass panel-shadow w-full max-w-md rounded-3xl p-8">
        <span className="aura-gradient glow flex size-12 items-center justify-center rounded-2xl">
          <ShieldCheck className="size-6 text-background" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Set a new password</h1>

        {ready ? (
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Progress value={(strength.score / 5) * 100} className="h-1.5" />
              <p className="text-xs text-muted-foreground">Strength: {strength.label}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm password</Label>
              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
              />
            </div>
            <Button type="submit" className="w-full glow" disabled={loading}>
              {loading ? "Updating…" : "Update password"}
            </Button>
          </form>
        ) : (
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            This page needs a valid reset link. Request a new one from the “Forgot password”
            screen and open the link from your email.
          </p>
        )}
      </div>
    </main>
  );
}
