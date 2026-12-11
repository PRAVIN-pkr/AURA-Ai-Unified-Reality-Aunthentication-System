import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { Loader2, ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { uploadAndAnalyze } from "@/lib/aura/api";
import { MODULES, isModuleKey } from "@/lib/aura/modules";
import type { ModuleKey } from "@/lib/aura/types";

export const Route = createFileRoute("/_authenticated/analyze/$module")({
  head: () => ({
    meta: [
      { title: "Run Analysis — AURA" },
      {
        name: "description",
        content:
          "Upload a file and run AURA's forensic screening to get an authenticity score, verdict, and saved report.",
      },
      { property: "og:title", content: "Run an AURA Analysis" },
      { property: "og:description", content: "Screen a file and save the report to your history." },
    ],
  }),
  component: AnalyzePage,
});

function AnalyzePage() {
  const { module } = useParams({ from: "/_authenticated/analyze/$module" });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("");

  const key = (isModuleKey(module) ? module : "image") as ModuleKey;
  const meta = MODULES[key];

  const run = useMutation({
    mutationFn: async (selected: File) =>
      uploadAndAnalyze({
        module: key,
        file: selected,
        onProgress: (percent, label) => {
          setProgress(percent);
          setStage(label);
        },
      }),
    onSuccess: async (record) => {
      await queryClient.invalidateQueries({ queryKey: ["analyses"] });
      toast.success("Analysis saved to your history");
      void navigate({ to: "/analysis/$id", params: { id: record.id } });
    },
    onError: (error: Error) => {
      setProgress(0);
      setStage("");
      toast.error(error.message);
    },
  });

  if (!isModuleKey(module)) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold">Unknown module</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Pick one of AURA&apos;s four detection modules to continue.
        </p>
        <Button asChild className="mt-6">
          <Link to="/tools">Back to tools</Link>
        </Button>
      </main>
    );
  }

  const busy = run.isPending;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">Analysis workspace</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{meta.name}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {meta.explanation}
      </p>

      <div className="glass panel-shadow mt-10 rounded-2xl p-8">
        <input
          ref={inputRef}
          type="file"
          accept={meta.accept}
          className="sr-only"
          aria-label={`Choose a file for ${meta.name}`}
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            setProgress(0);
            setStage("");
          }}
        />

        <div className="flex flex-col items-center rounded-xl border border-dashed border-border/70 px-6 py-12 text-center">
          <Upload className="size-8 text-cyan" aria-hidden="true" />
          <p className="mt-4 text-sm font-medium">
            {file ? file.name : "Select a file to screen"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {meta.formats.join(" · ")} — up to {meta.maxSizeMB} MB
          </p>
          <Button
            type="button"
            variant="secondary"
            className="mt-5"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {file ? "Choose a different file" : "Choose file"}
          </Button>
        </div>

        {busy ? (
          <div className="mt-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>{stage || "Analyzing"}</span>
            </div>
            <Progress value={progress} className="mt-3" />
          </div>
        ) : null}

        <Button
          size="lg"
          className="glow mt-8 w-full"
          disabled={!file || busy}
          onClick={() => file && run.mutate(file)}
        >
          {busy ? "Analyzing…" : "Run Analysis"}
        </Button>

        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Your file is stored privately and the report is saved to your history automatically.
        </p>
      </div>

      <DisclaimerNotice className="mt-12" />
    </main>
  );
}
