import { createFileRoute } from "@tanstack/react-router";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { HowItWorks } from "@/components/site/HowItWorks";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How AURA Works — Upload, Analyze, Understand" },
      {
        name: "description",
        content:
          "Three steps: upload a file, let AURA screen it for manipulation indicators, then read the score, verdict, findings, and recommendation.",
      },
      { property: "og:title", content: "How AURA Works" },
      {
        property: "og:description",
        content: "Upload, analyze, and understand media authenticity in three steps.",
      },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">Process</p>
      <h1 className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl">
        How AURA reaches a verdict
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        AURA combines several independent indicators per file type, weighs them, and reports
        the result with its confidence level — never a bare yes or no.
      </p>

      <HowItWorks className="mt-14" />

      <DisclaimerNotice className="mt-14" />
    </main>
  );
}
