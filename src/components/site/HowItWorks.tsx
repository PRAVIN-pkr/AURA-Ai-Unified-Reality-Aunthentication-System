import { FileSearch, ScanLine, UploadCloud } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: UploadCloud,
    title: "Upload your file",
    body: "Drag and drop or browse for an image, video clip, audio recording, or document. AURA checks the format and size before anything runs.",
  },
  {
    icon: ScanLine,
    title: "AURA screens it",
    body: "The matching module inspects metadata, compression traces, facial and temporal consistency, spectral behaviour, or document structure.",
  },
  {
    icon: FileSearch,
    title: "Read the result",
    body: "You get an authenticity score, a verdict, per-check findings, technical indicators, and a plain-language recommendation you can save or download.",
  },
];

export function HowItWorks({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-5 md:grid-cols-3", className)}>
      {STEPS.map((step, index) => (
        <li key={step.title} className="glass panel-shadow relative rounded-2xl p-6">
          <span className="font-mono text-4xl font-bold text-primary/25">
            0{index + 1}
          </span>
          <step.icon className="mt-3 size-6 text-cyan" aria-hidden="true" />
          <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
