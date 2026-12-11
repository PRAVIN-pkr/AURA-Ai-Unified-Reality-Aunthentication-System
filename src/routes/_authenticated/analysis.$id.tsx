import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Download, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { deleteAnalysis, getAnalysis } from "@/lib/aura/api";
import { downloadReport } from "@/lib/aura/report";
import { MODULES } from "@/lib/aura/modules";
import type { AnalysisRecord, Verdict } from "@/lib/aura/types";

export const Route = createFileRoute("/_authenticated/analysis/$id")({
  head: () => ({
    meta: [
      { title: "Report Details — AURA" },
      {
        name: "description",
        content:
          "Full authenticity report: score, verdict, findings, technical indicators, and recommended next steps.",
      },
      { property: "og:title", content: "AURA Report Details" },
      { property: "og:description", content: "A saved AURA authenticity report." },
    ],
  }),
  errorComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">This report could not be loaded</h1>
      <Button asChild className="mt-6">
        <Link to="/history">Back to history</Link>
      </Button>
    </main>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Report not found</h1>
      <Button asChild className="mt-6">
        <Link to="/history">Back to history</Link>
      </Button>
    </main>
  ),
  component: AnalysisDetailsPage,
});

const VERDICT_TONE: Record<Verdict, string> = {
  "Likely Authentic": "text-emerald-400",
  Suspicious: "text-amber-400",
  "Potentially Manipulated": "text-rose-400",
};

function AnalysisDetailsPage() {
  const { id } = useParams({ from: "/_authenticated/analysis/$id" });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["analyses", "detail", id],
    queryFn: () => getAnalysis(id),
  });

  const remove = useMutation({
    mutationFn: async (record: AnalysisRecord) => deleteAnalysis(record),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["analyses"] });
      toast.success("Report deleted");
      void navigate({ to: "/history" });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-6 h-48 w-full" />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold">Report not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          It may have been deleted from your history.
        </p>
        <Button asChild className="mt-6">
          <Link to="/history">Back to history</Link>
        </Button>
      </main>
    );
  }

  const record = data;
  const meta = MODULES[record.module_type];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/history">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to history
        </Link>
      </Button>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
            {meta?.name ?? record.module_type}
          </p>
          <h1 className="mt-2 break-all text-2xl font-bold sm:text-3xl">{record.file_name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Analyzed {new Date(record.created_at).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => downloadReport(record)}>
            <Download className="size-4" aria-hidden="true" />
            Download report
          </Button>
          <Button
            variant="destructive"
            disabled={remove.isPending}
            onClick={() => remove.mutate(record)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>

      <section className="glass panel-shadow mt-8 grid gap-6 rounded-2xl p-8 sm:grid-cols-3">
        <div>
          <p className="text-sm text-muted-foreground">Authenticity score</p>
          <p className="mt-1 font-display text-4xl font-bold">{record.authenticity_score}%</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Verdict</p>
          <p className={`mt-1 text-xl font-semibold ${VERDICT_TONE[record.verdict] ?? ""}`}>
            {record.verdict}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Confidence</p>
          <p className="mt-1 text-xl font-semibold">{record.confidence_score}%</p>
        </div>
      </section>

      <section className="glass mt-6 rounded-2xl p-8">
        <h2 className="text-lg font-bold">Findings</h2>
        <ul className="mt-5 space-y-5">
          {(record.findings ?? []).map((finding) => (
            <li key={finding.label}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium">{finding.label}</span>
                <Badge variant="secondary" className="font-mono text-[0.65rem] uppercase">
                  {finding.status} · {finding.score}%
                </Badge>
              </div>
              <Progress value={finding.score} className="mt-2" />
              <p className="mt-2 text-sm text-muted-foreground">{finding.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="glass mt-6 rounded-2xl p-8">
        <h2 className="text-lg font-bold">Technical indicators</h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {Object.entries(record.technical_indicators ?? {}).map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-border/50 pb-2">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-mono text-xs">{String(value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="glass mt-6 rounded-2xl p-8">
        <h2 className="text-lg font-bold">What this means</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{record.summary}</p>
        <h3 className="mt-6 text-base font-semibold">Recommended next step</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {record.recommendation}
        </p>
      </section>

      <DisclaimerNotice className="mt-12" />
    </main>
  );
}
