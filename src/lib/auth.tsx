import type { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { supabase } from "@/integrations/supabase/client";

export interface AuraProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  notify_email: boolean;
  notify_analysis_complete: boolean;
  retention_days: number;
}

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: AuraProfile | null;
  loading: boolean;
  displayName: string;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** Profiles are created on first sign-in (auth-schema triggers are off limits). */
async function ensureProfile(user: User): Promise<AuraProfile | null> {
  const metaName = (user.user_metadata?.["full_name"] as string | undefined)?.trim() || null;

  const existing = await supabase
    .from("profiles")
    .select("id, full_name, email, notify_email, notify_analysis_complete, retention_days")
    .eq("id", user.id)
    .maybeSingle();

  if (existing.data) {
    const row = existing.data as AuraProfile;
    // Backfill the name/email captured at sign-up if the row was created without them.
    if ((!row.full_name && metaName) || (!row.email && user.email)) {
      const patched = await supabase
        .from("profiles")
        .update({
          full_name: row.full_name || metaName,
          email: row.email || user.email || null,
        })
        .eq("id", user.id)
        .select("id, full_name, email, notify_email, notify_analysis_complete, retention_days")
        .maybeSingle();
      if (patched.data) return patched.data as AuraProfile;
    }
    return row;
  }

  const created = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      email: user.email ?? null,
      full_name: (user.user_metadata?.["full_name"] as string | undefined) ?? null,
    })
    .select("id, full_name, email, notify_email, notify_analysis_complete, retention_days")
    .maybeSingle();

  return (created.data as AuraProfile | null) ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<AuraProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      if (!nextSession) setProfile(null);
      setLoading(false);
    });

    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const user = session?.user;
    if (!user) return;
    let active = true;
    void ensureProfile(user).then((result) => {
      if (active) setProfile(result);
    });
    return () => {
      active = false;
    };
  }, [session?.user?.id]);

  const value = useMemo<AuthContextValue>(() => {
    const user = session?.user ?? null;
    const metaName = (user?.user_metadata?.["full_name"] as string | undefined) ?? null;
    return {
      session,
      user,
      profile,
      loading,
      displayName:
        profile?.full_name?.trim() || metaName?.trim() || user?.email?.split("@")[0] || "there",
      refreshProfile: async () => {
        if (!user) return;
        setProfile(await ensureProfile(user));
      },
    };
  }, [session, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}

export function passwordStrength(password: string): { score: number; label: string } {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong", "Very strong"];
  return { score, label: labels[score] ?? "Weak" };
}
