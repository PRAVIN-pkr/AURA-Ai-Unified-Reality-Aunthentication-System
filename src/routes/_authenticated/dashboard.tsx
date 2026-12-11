import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, FileText, Image as ImageIcon, Music4, ShieldCheck, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MODULES, MODULE_ORDER } from "@/lib/aura/modules";
import type { ModuleKey } from "@/lib/aura/types";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — AURA" },
      {
        name: "description",
        content:
          "Your AURA workspace: analysis totals, verdict breakdown, recent reports, and quick access to every detection module.",
      },
      { property: "og:title", content: "AURA Dashboard" },
      { property: "og:description", content: "Your media authentication workspace." },
    ],
  }),
  component: DashboardPage,
});

const ICONS: Record<ModuleKey, LucideIcon> = {
  image: ImageIcon,
  video: Video,
  audio: Music4,
  document: FileText,
};

function DashboardPage() {
  const { displayName } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["analyses", "summary"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("analyses")
        .select("id, file_name, module_type, verdict, authenticity_score, created_at")
        .order("created_at", { ascending: false })
        .limit(5);
      if (error) throw new Error(error.message);
      return data;
    },
  });

  const total = data?.length ?? 0;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Welcome back, {displayName}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your screening workspace and recent authenticity reports.
          </p>
        </div>
        <Button asChild size="lg" className="glow">
          <Link to="/tools">Start New Analysis</Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Recent analyses", value: total },
          { label: "Likely authentic", value: data?.filter((row) => row.verdict === "Likely Authentic").length ?? 0 },
          { label: "Suspicious", value: data?.filter((row) => row.verdict === "Suspicious").length ?? 0 },
          {
            label: "Potentially manipulated",
            value: data?.filter((row) => row.verdict === "Potentially Manipulated").length ?? 0,
          },
        ].map((card) => (
          <div key={card.label} className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            {isLoading ? (
              <Skeleton className="mt-3 h-8 w-12" />
            ) : (
              <p className="mt-2 font-display text-3xl font-bold">{card.value}</p>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold">Quick access</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODULE_ORDER.map((key) => {
          const Icon = ICONS[key];
          return (
            <Link
              key={key}
              to="/tools"
              className="glass group flex items-center justify-between rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <Icon className="size-5 text-cyan" aria-hidden="true" />
                <span className="text-sm font-medium">{MODULES[key].shortName}</span>
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          );
        })}
      </div>

      <h2 className="mt-12 text-xl font-bold">Recent analyses</h2>
      <div className="glass mt-5 rounded-2xl p-6">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-4/5" />
          </div>
        ) : total === 0 ? (
          <div className="py-8 text-center">
            <ShieldCheck className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-4 text-sm text-muted-foreground">
              No analyses yet. Your first report will appear here.
            </p>
          </div>
        ) : (
          <ul className="divide-y">
            {data?.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="text-sm font-medium">{row.file_name}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {row.module_type} · {row.verdict} · {row.authenticity_score}%
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <DisclaimerNotice className="mt-12" />
    </main>
  );
}
