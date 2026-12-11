import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "Your Profile — AURA" },
      {
        name: "description",
        content:
          "Manage your AURA account: display name, email, password, and notification preferences.",
      },
      { property: "og:title", content: "Your AURA Profile" },
      { property: "og:description", content: "Manage your AURA account settings." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [fullName, setFullName] = useState("");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name ?? "");
    setNotifyEmail(profile.notify_email);
  }, [profile]);

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName.trim() || null, notify_email: notifyEmail })
      .eq("id", user.id);
    setSavingProfile(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    await refreshProfile();
    toast.success("Profile updated.");
  }

  async function changePassword(event: React.FormEvent) {
    event.preventDefault();
    setSavingPassword(true);
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
      // Lovable Cloud may require the current password for signed-in changes.
      ...({ current_password: currentPassword } as Record<string, string>),
    });
    setSavingPassword(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    toast.success("Password changed.");
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold sm:text-4xl">Your profile</h1>

      <form className="glass mt-8 space-y-5 rounded-2xl p-6" onSubmit={saveProfile}>
        <h2 className="text-lg font-semibold">Account details</h2>
        <div className="space-y-2">
          <Label htmlFor="full-name">Display name</Label>
          <Input
            id="full-name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="account-email">Email</Label>
          <Input id="account-email" value={user?.email ?? ""} readOnly disabled />
          <p className="text-xs text-muted-foreground">
            Status: {user?.email_confirmed_at ? "Verified" : "Awaiting email confirmation"}
          </p>
        </div>
        <div className="flex items-center justify-between rounded-xl border p-4">
          <div>
            <p className="text-sm font-medium">Email notifications</p>
            <p className="text-xs text-muted-foreground">
              Get a message when an analysis finishes.
            </p>
          </div>
          <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
        </div>
        <Button type="submit" disabled={savingProfile}>
          {savingProfile ? "Saving…" : "Save changes"}
        </Button>
      </form>

      <form className="glass mt-6 space-y-5 rounded-2xl p-6" onSubmit={changePassword}>
        <h2 className="text-lg font-semibold">Change password</h2>
        <div className="space-y-2">
          <Label htmlFor="current-password">Current password</Label>
          <Input
            id="current-password"
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="next-password">New password</Label>
          <Input
            id="next-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
          />
        </div>
        <Button type="submit" variant="secondary" disabled={savingPassword}>
          {savingPassword ? "Updating…" : "Update password"}
        </Button>
      </form>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Your uploads and reports are private to your account. Deleting history and retention
        controls arrive with the analysis workspaces.
      </p>
    </main>
  );
}
