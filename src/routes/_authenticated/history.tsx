import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, History as HistoryIcon, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { deleteAnalysis, listAnalyses } from "@/lib/aura/api";
import { downloadReport } from "@/lib/aura/report";
import { MODULES } from "@/lib/aura/modules";
import type { AnalysisRecord } from "@/lib/aura/types";

export const Route = createFileRoute("/_authenticated/history")({
  head: () => ({
    meta: [
      { title: "Analysis History — AURA" },
      {
        name: "description",
        content: "Every authenticity report you have run, saved privately to your AURA account.",
      },
      { property: "og:title", content: "AURA Analysis History" },
      { property: "og:description", content: "Your saved authenticity reports." },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["analyses", "all"],
    queryFn: listAnalyses,
  });

  const remove = useMutation({
    mutationFn: async (record: AnalysisRecord) => deleteAnalysis(record),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["analyses"] });
      toast.success("Report deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold sm:text-4xl">Analysis history</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Open any report for full findings, download it, or remove it from your account.
      </p>

      <div className="glass mt-8 rounded-2xl p-6">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-3/4" />
          </div>
        ) : !data || data.length === 0 ? (
          <div className="py-12 text-center">
            <HistoryIcon className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
            <h2 className="mt-4 text-base font-semibold">No analyses yet</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Once you screen a file, its report is saved here so you can revisit it any time.
            </p>
            <Button asChild className="mt-6">
              <Link to="/tools">Start New Analysis</Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y">
            {data.map((row) => (
              <li
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{row.file_name}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {new Date(row.created_at).toLocaleDateString()} ·{" "}
                    {MODULES[row.module_type]?.shortName ?? row.module_type} · {row.verdict} ·{" "}
                    {row.authenticity_score}%
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="secondary">
                    <Link to="/analysis/$id" params={{ id: row.id }}>
                      View Details
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Download report for ${row.file_name}`}
                    onClick={() => downloadReport(row)}
                  >
                    <Download className="size-4" aria-hidden="true" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Delete report for ${row.file_name}`}
                    disabled={remove.isPending}
                    onClick={() => remove.mutate(row)}
                  >
                    <Trash2 className="size-4 text-rose-400" aria-hidden="true" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
