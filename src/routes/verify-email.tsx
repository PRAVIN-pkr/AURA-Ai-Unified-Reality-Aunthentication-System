import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/verify-email")({
  validateSearch: z.object({ email: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Verify your email — AURA" },
      {
        name: "description",
        content:
          "Confirm your email address to activate your AURA account and start running authenticity checks.",
      },
      { property: "og:title", content: "Verify your email — AURA" },
      {
        property: "og:description",
        content: "Confirm your address to activate your AURA account.",
      },
    ],
  }),
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const { email } = Route.useSearch();
  const [countdown, setCountdown] = useState(0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  async function resend() {
    if (!email) {
      toast.error("We don't know which address to resend to. Please sign up again.");
      return;
    }
    setSending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    setSending(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Confirmation email sent again.");
    setCountdown(60);
  }

  return (
    <main className="grid-backdrop flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="glass panel-shadow w-full max-w-md rounded-3xl p-8 text-center">
        <span className="aura-gradient glow mx-auto flex size-12 items-center justify-center rounded-2xl">
          <MailCheck className="size-6 text-background" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Confirm your email</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We sent a confirmation link{email ? " to " : ""}
          {email ? <span className="font-medium text-foreground">{email}</span> : ""}. Open it
          to activate your AURA account, then sign in.
        </p>

        <div className="mt-8 space-y-3">
          <Button
            variant="outline"
            className="w-full"
            onClick={resend}
            disabled={sending || countdown > 0}
          >
            {countdown > 0 ? `Resend in ${countdown}s` : sending ? "Sending…" : "Resend email"}
          </Button>
          <Button asChild className="w-full">
            <Link to="/auth">Back to sign in</Link>
          </Button>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Nothing in your inbox? Check spam, or wait a moment before resending.
        </p>
      </div>
    </main>
  );
}
